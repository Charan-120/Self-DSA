import { Request, Response, Router } from 'express';
import { Question } from '../models/Question';
import { endOfDay } from '../utils/dates';

const router = Router();

// GET /api/revisions - overdue, needs revision, and upcoming spaced-repetition queue
router.get('/', async (_req: Request, res: Response) => {
  try {
    const now = new Date();
    const todayEnd = endOfDay(now);

    const [needsRevision, dueScheduled, upcoming] = await Promise.all([
      Question.find({ status: 'Needs Revision' })
        .select('title topic pattern difficulty source status nextRevisionAt lastPracticedAt revisionStage personalNotes')
        .sort({ lastPracticedAt: 1 }),
      Question.find({
        status: 'Solved',
        nextRevisionAt: { $ne: null, $lte: todayEnd },
      })
        .select('title topic pattern difficulty source status nextRevisionAt lastPracticedAt revisionStage personalNotes')
        .sort({ nextRevisionAt: 1 }),
      Question.find({
        status: 'Solved',
        nextRevisionAt: { $gt: todayEnd },
      })
        .select('title topic pattern difficulty source status nextRevisionAt lastPracticedAt revisionStage personalNotes')
        .sort({ nextRevisionAt: 1 })
        .limit(20),
    ]);

    res.json({
      needsRevision,
      dueScheduled,
      upcoming,
      counts: {
        needsRevision: needsRevision.length,
        dueScheduled: dueScheduled.length,
        totalDue: needsRevision.length + dueScheduled.length,
        upcoming: upcoming.length,
      },
    });
  } catch (err) {
    console.error('GET /api/revisions error:', err);
    res.status(500).json({ message: 'Failed to fetch revisions' });
  }
});

export default router;
