import { Request, Response, Router } from 'express';
import { DSA_TOPICS } from '../config/env';
import { DailyPlan } from '../models/DailyPlan';
import { Question } from '../models/Question';
import { generatePlanForDate, refreshStreak } from '../services/plannerService';
import { addDays, endOfDay, toDateKey } from '../utils/dates';

const router = Router();

// GET /api/dashboard/stats
router.get('/stats', async (_req: Request, res: Response) => {
  try {
    const [questions, settings, todayPlan] = await Promise.all([
      Question.find().select(
        'title topic pattern difficulty status source nextRevisionAt totalTimeSpentSec lastPracticedAt solvedAt isCustom'
      ),
      refreshStreak(),
      generatePlanForDate(new Date()),
    ]);

    const todayEnd = endOfDay(new Date());
    const total = questions.length;
    const solved = questions.filter((q) => q.status === 'Solved').length;
    const attempted = questions.filter((q) => q.status === 'Attempted').length;
    const needsRevision = questions.filter((q) => q.status === 'Needs Revision').length;
    const unsolved = questions.filter((q) => q.status === 'Unsolved').length;
    const pending = total - solved;
    const customCount = questions.filter((q) => q.isCustom).length;

    const easyTotal = questions.filter((q) => q.difficulty === 'Easy').length;
    const easySolved = questions.filter((q) => q.difficulty === 'Easy' && q.status === 'Solved').length;
    const mediumTotal = questions.filter((q) => q.difficulty === 'Medium').length;
    const mediumSolved = questions.filter(
      (q) => q.difficulty === 'Medium' && q.status === 'Solved'
    ).length;

    const dueRevisions = questions.filter(
      (q) =>
        q.status === 'Needs Revision' ||
        (q.status === 'Solved' && q.nextRevisionAt && q.nextRevisionAt <= todayEnd)
    ).length;

    const totalPracticeTimeSec = questions.reduce((sum, q) => sum + (q.totalTimeSpentSec || 0), 0);

    // Topic-wise breakdown across all 16 topics
    const topicProgress = DSA_TOPICS.map((topic) => {
      const list = questions.filter((q) => q.topic === topic);
      const tSolved = list.filter((q) => q.status === 'Solved').length;
      const tAttempted = list.filter((q) => q.status === 'Attempted').length;
      const tRevision = list.filter((q) => q.status === 'Needs Revision').length;
      const tEasy = list.filter((q) => q.difficulty === 'Easy').length;
      const tMedium = list.filter((q) => q.difficulty === 'Medium').length;
      const tTotal = list.length;
      return {
        topic,
        total: tTotal,
        solved: tSolved,
        attempted: tAttempted,
        needsRevision: tRevision,
        pending: tTotal - tSolved,
        easy: tEasy,
        medium: tMedium,
        completionPct: tTotal > 0 ? Math.round((tSolved / tTotal) * 100) : 0,
      };
    });

    // Last 7 days practice activity
    const last7Keys: string[] = [];
    for (let i = 6; i >= 0; i--) {
      last7Keys.push(toDateKey(addDays(new Date(), -i)));
    }
    const plans = await DailyPlan.find({ date: { $in: last7Keys } }).select(
      'date targetCount items totalPracticeTimeSec dailyGoalMet'
    );
    const planMap = new Map(plans.map((p) => [p.date, p]));

    const weeklyActivity = last7Keys.map((key) => {
      const plan = planMap.get(key);
      const d = new Date(`${key}T00:00:00`);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      return {
        date: key,
        day: label,
        completed: plan ? plan.items.filter((i) => i.completed).length : 0,
        target: plan ? plan.targetCount : settings.dailyTarget,
        practiceMinutes: plan ? Math.round((plan.totalPracticeTimeSec || 0) / 60) : 0,
        goalMet: plan ? plan.dailyGoalMet : false,
      };
    });

    // Recently practiced
    const recentActivity = questions
      .filter((q) => q.lastPracticedAt)
      .sort((a, b) => (b.lastPracticedAt?.getTime() ?? 0) - (a.lastPracticedAt?.getTime() ?? 0))
      .slice(0, 6)
      .map((q) => ({
        _id: q._id,
        title: q.title,
        topic: q.topic,
        difficulty: q.difficulty,
        status: q.status,
        lastPracticedAt: q.lastPracticedAt,
      }));

    res.json({
      summary: {
        total,
        solved,
        attempted,
        needsRevision,
        unsolved,
        pending,
        customCount,
        completionPct: total > 0 ? Math.round((solved / total) * 100) : 0,
        easy: { total: easyTotal, solved: easySolved },
        medium: { total: mediumTotal, solved: mediumSolved },
        dueRevisions,
        totalPracticeTimeSec,
        currentStreak: settings.currentStreak,
        longestStreak: settings.longestStreak,
      },
      today: {
        date: todayPlan.date,
        targetCount: todayPlan.targetCount,
        completedCount: todayPlan.items.filter((i) => i.completed).length,
        remainingCount: todayPlan.items.filter((i) => !i.completed).length,
        totalPracticeTimeSec: todayPlan.totalPracticeTimeSec,
        dailyGoalMet: todayPlan.dailyGoalMet,
      },
      topicProgress,
      weeklyActivity,
      recentActivity,
    });
  } catch (err) {
    console.error('GET /api/dashboard/stats error:', err);
    res.status(500).json({ message: 'Failed to load dashboard stats' });
  }
});

export default router;
