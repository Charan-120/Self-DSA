import { Request, Response, Router } from 'express';
import { z } from 'zod';
import { DSA_TOPICS } from '../config/env';
import { getOrCreateSettings } from '../services/plannerService';

const router = Router();

// GET /api/settings
router.get('/', async (_req: Request, res: Response) => {
  try {
    const settings = await getOrCreateSettings();
    res.json({ settings });
  } catch (err) {
    console.error('GET /api/settings error:', err);
    res.status(500).json({ message: 'Failed to fetch settings' });
  }
});

// PATCH /api/settings
router.patch('/', async (req: Request, res: Response) => {
  try {
    const schema = z.object({
      dailyTarget: z.number().int().min(3).max(5).optional(),
      preferredLanguage: z.enum(['cpp', 'java', 'python']).optional(),
      weeklySchedule: z
        .array(
          z.object({
            dayOfWeek: z.number().int().min(0).max(6),
            dayName: z.string(),
            topics: z.array(z.enum(DSA_TOPICS)),
            focusLabel: z.string().default(''),
          })
        )
        .optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Invalid settings payload', errors: parsed.error.flatten() });
      return;
    }

    const settings = await getOrCreateSettings();
    if (parsed.data.dailyTarget !== undefined) settings.dailyTarget = parsed.data.dailyTarget;
    if (parsed.data.preferredLanguage !== undefined) {
      settings.preferredLanguage = parsed.data.preferredLanguage;
    }
    if (parsed.data.weeklySchedule !== undefined) {
      settings.weeklySchedule = parsed.data.weeklySchedule;
    }
    await settings.save();
    res.json({ settings });
  } catch (err) {
    console.error('PATCH /api/settings error:', err);
    res.status(500).json({ message: 'Failed to update settings' });
  }
});

export default router;
