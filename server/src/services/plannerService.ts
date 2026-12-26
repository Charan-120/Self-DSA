import { HydratedDocument } from 'mongoose';
import { DailyPlan, IDailyPlan, PlanReason } from '../models/DailyPlan';
import { Question } from '../models/Question';
import { ISettings, Settings } from '../models/Settings';
import { DEFAULT_WEEKLY_SCHEDULE } from '../config/env';
import { addDays, diffDaysFromKey, endOfDay, toDateKey } from '../utils/dates';

export async function getOrCreateSettings(): Promise<ISettings> {
  let settings = await Settings.findOne({ key: 'default' });
  if (!settings) {
    settings = await Settings.create({
      key: 'default',
      dailyTarget: 4,
      preferredLanguage: 'cpp',
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      weeklySchedule: DEFAULT_WEEKLY_SCHEDULE,
    });
  }
  return settings;
}

export function getNextRevisionDate(stage: number, from: Date = new Date()): Date {
  // Spaced repetition intervals: 3 days -> 7 days -> 14 days -> 30 days
  const intervals = [3, 7, 14, 30];
  const days = intervals[Math.min(stage, intervals.length - 1)];
  return addDays(from, days);
}

export async function refreshStreak(settings?: ISettings): Promise<ISettings> {
  const doc = settings ?? (await getOrCreateSettings());
  const todayKey = toDateKey();

  // Check if streak has broken because more than 1 day passed without completing a goal
  if (doc.lastCompletedDate) {
    const gap = diffDaysFromKey(doc.lastCompletedDate, todayKey);
    if (gap > 1 && doc.currentStreak !== 0) {
      doc.currentStreak = 0;
      await doc.save();
    }
  }
  return doc;
}

export async function recordDailyGoalCompletion(dateKey: string): Promise<ISettings> {
  const settings = await getOrCreateSettings();

  if (settings.lastCompletedDate === dateKey) {
    return settings;
  }

  if (settings.lastCompletedDate) {
    const gap = diffDaysFromKey(settings.lastCompletedDate, dateKey);
    if (gap === 1) {
      settings.currentStreak += 1;
    } else if (gap > 1) {
      settings.currentStreak = 1;
    } else if (gap < 0) {
      // Backdated completion doesn't disturb newer streak
      return settings;
    }
  } else {
    settings.currentStreak = 1;
  }

  settings.lastCompletedDate = dateKey;
  if (settings.currentStreak > settings.longestStreak) {
    settings.longestStreak = settings.currentStreak;
  }
  await settings.save();
  return settings;
}

export async function generatePlanForDate(
  date: Date = new Date(),
  options: { targetCount?: number; forceRegenerate?: boolean } = {}
): Promise<HydratedDocument<IDailyPlan>> {
  const dateKey = toDateKey(date);
  const settings = await getOrCreateSettings();
  const targetCount = Math.min(5, Math.max(3, options.targetCount ?? settings.dailyTarget));

  const existing = await DailyPlan.findOne({ date: dateKey });
  if (existing && !options.forceRegenerate) {
    return existing;
  }

  const allQuestions = await Question.find().select(
    '_id topic difficulty status nextRevisionAt solvedAt lastPracticedAt'
  );

  if (allQuestions.length === 0) {
    if (existing) {
      existing.items = [];
      existing.targetCount = targetCount;
      existing.dailyGoalMet = false;
      await existing.save();
      return existing;
    }
    return DailyPlan.create({
      date: dateKey,
      targetCount,
      items: [],
      totalPracticeTimeSec: 0,
      dailyGoalMet: false,
    });
  }

  const pickedIds = new Set<string>();
  const selectedItems: Array<{
    questionId: typeof allQuestions[number]['_id'];
    reason: PlanReason;
    completed: boolean;
    completedAt: Date | null;
    timeSpentSec: number;
  }> = [];

  const pushQuestion = (q: (typeof allQuestions)[number], reason: PlanReason) => {
    const id = String(q._id);
    if (pickedIds.has(id) || selectedItems.length >= targetCount) return;
    pickedIds.add(id);
    selectedItems.push({
      questionId: q._id,
      reason,
      completed: false,
      completedAt: null,
      timeSpentSec: 0,
    });
  };

  // Preserve already-completed items if regenerating today's plan
  if (existing && options.forceRegenerate) {
    for (const item of existing.items) {
      if (item.completed && selectedItems.length < targetCount) {
        const id = String(item.questionId);
        pickedIds.add(id);
        selectedItems.push({
          questionId: item.questionId,
          reason: item.reason,
          completed: true,
          completedAt: item.completedAt ?? new Date(),
          timeSpentSec: item.timeSpentSec ?? 0,
        });
      }
    }
  }

  const todayEnd = endOfDay(date);

  // 1) Overdue revision or Needs Revision (at most 2 slots so progress still moves forward)
  const revisionCandidates = allQuestions
    .filter(
      (q) =>
        q.status === 'Needs Revision' ||
        (q.status === 'Solved' && q.nextRevisionAt && q.nextRevisionAt <= todayEnd)
    )
    .sort((a, b) => {
      if (a.status === 'Needs Revision' && b.status !== 'Needs Revision') return -1;
      if (b.status === 'Needs Revision' && a.status !== 'Needs Revision') return 1;
      return (a.nextRevisionAt?.getTime() ?? 0) - (b.nextRevisionAt?.getTime() ?? 0);
    });

  const maxRevisions = Math.min(2, Math.max(1, targetCount - 2));
  for (const q of revisionCandidates.slice(0, maxRevisions)) {
    pushQuestion(q, 'revision');
  }

  // 2) Attempted questions ready for retry (up to 1 slot)
  const retryCandidates = allQuestions
    .filter((q) => q.status === 'Attempted')
    .sort((a, b) => (a.lastPracticedAt?.getTime() ?? 0) - (b.lastPracticedAt?.getTime() ?? 0));

  if (retryCandidates.length > 0 && selectedItems.length < targetCount) {
    pushQuestion(retryCandidates[0], 'retry');
  }

  // 3) Unsolved questions prioritizing today's scheduled topics, then least-progressed topics
  const dayOfWeek = date.getDay();
  const scheduleEntry = settings.weeklySchedule.find((s) => s.dayOfWeek === dayOfWeek);
  const scheduledTopics = new Set<string>(scheduleEntry?.topics ?? []);

  const topicStats = new Map<string, { total: number; solved: number }>();
  for (const q of allQuestions) {
    const stat = topicStats.get(q.topic) ?? { total: 0, solved: 0 };
    stat.total += 1;
    if (q.status === 'Solved') stat.solved += 1;
    topicStats.set(q.topic, stat);
  }

  const unsolved = allQuestions.filter((q) => q.status === 'Unsolved');
  unsolved.sort((a, b) => {
    const aScheduled = scheduledTopics.has(a.topic) ? 0 : 1;
    const bScheduled = scheduledTopics.has(b.topic) ? 0 : 1;
    if (aScheduled !== bScheduled) return aScheduled - bScheduled;

    const aStat = topicStats.get(a.topic) ?? { total: 1, solved: 0 };
    const bStat = topicStats.get(b.topic) ?? { total: 1, solved: 0 };
    const aRatio = aStat.solved / aStat.total;
    const bRatio = bStat.solved / bStat.total;
    if (aRatio !== bRatio) return aRatio - bRatio;

    // Slightly favor Easy before Medium when starting out
    if (a.difficulty !== b.difficulty) return a.difficulty === 'Easy' ? -1 : 1;
    return 0;
  });

  // Ensure a nice Easy + Medium mix when filling remaining slots
  const easyUnsolved = unsolved.filter((q) => q.difficulty === 'Easy');
  const mediumUnsolved = unsolved.filter((q) => q.difficulty === 'Medium');
  let ei = 0;
  let mi = 0;
  let preferEasy = true;

  while (selectedItems.length < targetCount && (ei < easyUnsolved.length || mi < mediumUnsolved.length)) {
    if (preferEasy && ei < easyUnsolved.length) {
      pushQuestion(easyUnsolved[ei++], 'new');
    } else if (mi < mediumUnsolved.length) {
      pushQuestion(mediumUnsolved[mi++], 'new');
    } else if (ei < easyUnsolved.length) {
      pushQuestion(easyUnsolved[ei++], 'new');
    }
    preferEasy = !preferEasy;
  }

  // 4) Fallback if user has solved almost everything: pull remaining revision/solved items
  if (selectedItems.length < targetCount) {
    for (const q of [...revisionCandidates, ...retryCandidates, ...allQuestions]) {
      if (selectedItems.length >= targetCount) break;
      pushQuestion(q, q.status === 'Solved' ? 'revision' : 'retry');
    }
  }

  const completedCount = selectedItems.filter((i) => i.completed).length;
  const dailyGoalMet = selectedItems.length > 0 && completedCount >= selectedItems.length;

  if (existing) {
    existing.targetCount = targetCount;
    existing.items = selectedItems;
    existing.dailyGoalMet = dailyGoalMet;
    await existing.save();
    return existing;
  }

  return DailyPlan.create({
    date: dateKey,
    targetCount,
    items: selectedItems,
    totalPracticeTimeSec: 0,
    dailyGoalMet,
  });
}

export async function syncQuestionCompletionToTodayPlan(
  questionId: string,
  isCompleted: boolean
): Promise<void> {
  const dateKey = toDateKey();
  const plan = await DailyPlan.findOne({ date: dateKey });
  if (!plan) return;

  const item = plan.items.find((i) => String(i.questionId) === String(questionId));
  if (!item) return;

  item.completed = isCompleted;
  item.completedAt = isCompleted ? new Date() : null;
  plan.dailyGoalMet = plan.items.length > 0 && plan.items.every((i) => i.completed);
  await plan.save();

  if (plan.dailyGoalMet) {
    await recordDailyGoalCompletion(dateKey);
  }
}

export async function addPracticeTimeToTodayPlan(
  seconds: number,
  questionId?: string
): Promise<void> {
  if (!Number.isFinite(seconds) || seconds <= 0) return;
  const safeSec = Math.round(seconds);
  const dateKey = toDateKey();
  let plan = (await DailyPlan.findOne({ date: dateKey })) ?? (await generatePlanForDate(new Date()));

  plan.totalPracticeTimeSec += safeSec;
  if (questionId) {
    const item = plan.items.find((i) => String(i.questionId) === String(questionId));
    if (item) {
      item.timeSpentSec += safeSec;
    }
  }
  await plan.save();
}
