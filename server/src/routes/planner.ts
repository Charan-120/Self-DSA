import { Request, Response, Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { DSA_TOPICS } from '../config/env';
import { DailyPlan } from '../models/DailyPlan';
import { Question } from '../models/Question';
import {
  addPracticeTimeToTodayPlan,
  generatePlanForDate,
  getNextRevisionDate,
  getOrCreateSettings,
  recordDailyGoalCompletion,
  refreshStreak,
} from '../services/plannerService';
import { addDays, endOfDay, toDateKey } from '../utils/dates';

const router = Router();

const populatePlan = async (dateKey: string) => {
  return DailyPlan.findOne({ date: dateKey }).populate({
    path: 'items.questionId',
    select:
      'title slug topic pattern difficulty source status nextRevisionAt totalTimeSpentSec optimized.timeComplexity optimized.spaceComplexity',
  });
};

// GET /api/planner/today
router.get('/today', async (_req: Request, res: Response) => {
  try {
    const now = new Date();
    const dateKey = toDateKey(now);
    const settings = await refreshStreak();
    await generatePlanForDate(now);
    const plan = await populatePlan(dateKey);

    const todaySchedule = settings.weeklySchedule.find((s) => s.dayOfWeek === now.getDay()) ?? null;

    // Revision reminders due today or overdue
    const todayEnd = endOfDay(now);
    const dueRevisions = await Question.find({
      $or: [
        { status: 'Needs Revision' },
        { status: 'Solved', nextRevisionAt: { $lte: todayEnd } },
      ],
    })
      .select('title topic difficulty status nextRevisionAt lastPracticedAt')
      .sort({ nextRevisionAt: 1 })
      .limit(8);

    const items = (plan?.items ?? []).filter((i) => i.questionId != null);
    const completedCount = items.filter((i) => i.completed).length;

    res.json({
      plan: {
        date: plan?.date ?? dateKey,
        targetCount: plan?.targetCount ?? settings.dailyTarget,
        completedCount,
        remainingCount: Math.max(0, items.length - completedCount),
        totalPracticeTimeSec: plan?.totalPracticeTimeSec ?? 0,
        dailyGoalMet: plan?.dailyGoalMet ?? false,
        items,
      },
      streak: {
        currentStreak: settings.currentStreak,
        longestStreak: settings.longestStreak,
        lastCompletedDate: settings.lastCompletedDate,
      },
      todaySchedule,
      dueRevisions,
    });
  } catch (err) {
    console.error('GET /api/planner/today error:', err);
    res.status(500).json({ message: 'Failed to load daily plan' });
  }
});

// POST /api/planner/regenerate
router.post('/regenerate', async (req: Request, res: Response) => {
  try {
    const schema = z.object({ targetCount: z.number().int().min(3).max(5).optional() });
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ message: 'targetCount must be between 3 and 5' });
      return;
    }

    if (parsed.data.targetCount) {
      const settings = await getOrCreateSettings();
      settings.dailyTarget = parsed.data.targetCount;
      await settings.save();
    }

    const now = new Date();
    await generatePlanForDate(now, {
      targetCount: parsed.data.targetCount,
      forceRegenerate: true,
    });

    const plan = await populatePlan(toDateKey(now));
    const items = (plan?.items ?? []).filter((i) => i.questionId != null);
    const completedCount = items.filter((i) => i.completed).length;

    res.json({
      plan: {
        date: plan?.date ?? toDateKey(now),
        targetCount: plan?.targetCount ?? parsed.data.targetCount ?? 4,
        completedCount,
        remainingCount: Math.max(0, items.length - completedCount),
        totalPracticeTimeSec: plan?.totalPracticeTimeSec ?? 0,
        dailyGoalMet: plan?.dailyGoalMet ?? false,
        items,
      },
    });
  } catch (err) {
    console.error('POST /api/planner/regenerate error:', err);
    res.status(500).json({ message: 'Failed to regenerate daily plan' });
  }
});

// PATCH /api/planner/today/item - toggle completion or log time for an item
router.patch('/today/item', async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      questionId: z.string(),
      completed: z.boolean().optional(),
      addTimeSpentSec: z.number().min(0).max(86400).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success || !mongoose.isValidObjectId(parsed.data.questionId)) {
      res.status(400).json({ message: 'Invalid request payload' });
      return;
    }

    const dateKey = toDateKey();
    const plan = (await DailyPlan.findOne({ date: dateKey })) ?? (await generatePlanForDate(new Date()));

    const item = plan.items.find((i) => String(i.questionId) === parsed.data.questionId);
    if (!item) {
      res.status(404).json({ message: 'Question not found in today plan' });
      return;
    }

    const now = new Date();
    if (parsed.data.completed !== undefined) {
      item.completed = parsed.data.completed;
      item.completedAt = parsed.data.completed ? now : null;

      // Keep Question status synchronized
      const question = await Question.findById(parsed.data.questionId);
      if (question) {
        if (parsed.data.completed) {
          const prevStatus = question.status;
          question.status = 'Solved';
          question.lastPracticedAt = now;
          question.solvedAt = question.solvedAt ?? now;
          question.attemptsCount += 1;
          const nextStage = prevStatus === 'Needs Revision' ? question.revisionStage + 1 : 0;
          question.revisionStage = nextStage;
          question.nextRevisionAt = getNextRevisionDate(nextStage, now);
          await question.save();
        } else if (question.status === 'Solved') {
          question.status = 'Attempted';
          question.lastPracticedAt = now;
          await question.save();
        }
      }
    }

    if (parsed.data.addTimeSpentSec && parsed.data.addTimeSpentSec > 0) {
      const added = Math.round(parsed.data.addTimeSpentSec);
      item.timeSpentSec += added;
      plan.totalPracticeTimeSec += added;
      await Question.findByIdAndUpdate(parsed.data.questionId, {
        $inc: { totalTimeSpentSec: added },
        $set: { lastPracticedAt: now },
      });
    }

    plan.dailyGoalMet = plan.items.length > 0 && plan.items.every((i) => i.completed);
    await plan.save();

    if (plan.dailyGoalMet) {
      await recordDailyGoalCompletion(dateKey);
    }

    const updated = await populatePlan(dateKey);
    const settings = await refreshStreak();
    const items = (updated?.items ?? []).filter((i) => i.questionId != null);
    const completedCount = items.filter((i) => i.completed).length;

    res.json({
      plan: {
        date: updated?.date ?? dateKey,
        targetCount: updated?.targetCount ?? settings.dailyTarget,
        completedCount,
        remainingCount: Math.max(0, items.length - completedCount),
        totalPracticeTimeSec: updated?.totalPracticeTimeSec ?? 0,
        dailyGoalMet: updated?.dailyGoalMet ?? false,
        items,
      },
      streak: {
        currentStreak: settings.currentStreak,
        longestStreak: settings.longestStreak,
        lastCompletedDate: settings.lastCompletedDate,
      },
    });
  } catch (err) {
    console.error('PATCH /api/planner/today/item error:', err);
    res.status(500).json({ message: 'Failed to update plan item' });
  }
});

// POST /api/planner/today/time - add general practice time to today
router.post('/today/time', async (req: Request, res: Response) => {
  try {
    const schema = z.object({ seconds: z.number().min(1).max(86400) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'seconds must be between 1 and 86400' });
      return;
    }

    await addPracticeTimeToTodayPlan(parsed.data.seconds);
    const plan = await DailyPlan.findOne({ date: toDateKey() });
    res.json({ totalPracticeTimeSec: plan?.totalPracticeTimeSec ?? 0 });
  } catch (err) {
    console.error('POST /api/planner/today/time error:', err);
    res.status(500).json({ message: 'Failed to log practice time' });
  }
});

// GET /api/planner/weekly - weekly schedule + recent 7 days completion history
router.get('/weekly', async (_req: Request, res: Response) => {
  try {
    const settings = await getOrCreateSettings();
    const historyKeys: string[] = [];
    for (let i = 6; i >= 0; i--) {
      historyKeys.push(toDateKey(addDays(new Date(), -i)));
    }
    const plans = await DailyPlan.find({ date: { $in: historyKeys } }).select(
      'date targetCount items totalPracticeTimeSec dailyGoalMet'
    );
    const planMap = new Map(plans.map((p) => [p.date, p]));

    const history = historyKeys.map((key) => {
      const plan = planMap.get(key);
      const d = new Date(`${key}T00:00:00`);
      return {
        date: key,
        dayName: d.toLocaleDateString('en-US', { weekday: 'long' }),
        shortDay: d.toLocaleDateString('en-US', { weekday: 'short' }),
        completedCount: plan ? plan.items.filter((i) => i.completed).length : 0,
        targetCount: plan ? plan.targetCount : settings.dailyTarget,
        totalPracticeTimeSec: plan?.totalPracticeTimeSec ?? 0,
        dailyGoalMet: plan?.dailyGoalMet ?? false,
      };
    });

    // Order Monday -> Sunday for clean reading
    const dayOrder = [1, 2, 3, 4, 5, 6, 0];
    const weeklySchedule = [...settings.weeklySchedule].sort(
      (a, b) => dayOrder.indexOf(a.dayOfWeek) - dayOrder.indexOf(b.dayOfWeek)
    );

    res.json({ weeklySchedule, history, dailyTarget: settings.dailyTarget });
  } catch (err) {
    console.error('GET /api/planner/weekly error:', err);
    res.status(500).json({ message: 'Failed to load weekly schedule' });
  }
});

// PATCH /api/planner/schedule - update weekly topic schedule
router.patch('/schedule', async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      weeklySchedule: z.array(
        z.object({
          dayOfWeek: z.number().int().min(0).max(6),
          dayName: z.string().min(1),
          topics: z.array(z.enum(DSA_TOPICS)),
          focusLabel: z.string().default(''),
        })
      ),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Invalid weekly schedule', errors: parsed.error.flatten() });
      return;
    }

    const settings = await getOrCreateSettings();
    settings.weeklySchedule = parsed.data.weeklySchedule;
    await settings.save();
    res.json({ weeklySchedule: settings.weeklySchedule });
  } catch (err) {
    console.error('PATCH /api/planner/schedule error:', err);
    res.status(500).json({ message: 'Failed to update weekly schedule' });
  }
});

export default router;
