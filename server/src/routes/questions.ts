import { Request, Response, Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { DSA_TOPICS } from '../config/env';
import { Question } from '../models/Question';
import {
  addPracticeTimeToTodayPlan,
  getNextRevisionDate,
  syncQuestionCompletionToTodayPlan,
} from '../services/plannerService';
import { slugify } from '../utils/dates';

const router = Router();

const codeSchema = z.object({
  cpp: z.string().default(''),
  java: z.string().default(''),
  python: z.string().default(''),
});

const approachSchema = z.object({
  approach: z.string().min(1),
  explanation: z.string().min(1),
  timeComplexity: z.string().min(1),
  spaceComplexity: z.string().min(1),
  code: codeSchema.default({ cpp: '', java: '', python: '' }),
});

const createQuestionSchema = z.object({
  title: z.string().min(2).max(160),
  topic: z.enum(DSA_TOPICS),
  pattern: z.string().min(1).max(100),
  difficulty: z.enum(['Easy', 'Medium']),
  source: z.enum(['LeetCode', 'GeeksforGeeks', 'Custom']).default('Custom'),
  sourceUrl: z.string().optional().default(''),
  problemStatement: z.string().min(10),
  constraints: z.array(z.string()).default([]),
  examples: z
    .array(
      z.object({
        input: z.string(),
        output: z.string(),
        explanation: z.string().optional().default(''),
      })
    )
    .default([]),
  bruteForce: approachSchema,
  optimized: approachSchema,
  personalNotes: z.string().optional().default(''),
  userCode: codeSchema.optional(),
  preferredLanguage: z.enum(['cpp', 'java', 'python']).optional().default('cpp'),
});

const progressSchema = z.object({
  status: z.enum(['Unsolved', 'Attempted', 'Solved', 'Needs Revision']).optional(),
  personalNotes: z.string().optional(),
  userCode: z
    .object({
      cpp: z.string().optional(),
      java: z.string().optional(),
      python: z.string().optional(),
    })
    .optional(),
  preferredLanguage: z.enum(['cpp', 'java', 'python']).optional(),
  addTimeSpentSec: z.number().min(0).max(86400).optional(),
  nextRevisionAt: z.string().nullable().optional(),
});

// GET /api/questions - list with filtering & search
router.get('/', async (req: Request, res: Response) => {
  try {
    const { topic, difficulty, status, source, search, isCustom } = req.query;
    const filter: Record<string, unknown> = {};

    if (topic && typeof topic === 'string' && topic !== 'All') {
      filter.topic = topic;
    }
    if (difficulty && typeof difficulty === 'string' && difficulty !== 'All') {
      filter.difficulty = difficulty;
    }
    if (status && typeof status === 'string' && status !== 'All') {
      filter.status = status;
    }
    if (source && typeof source === 'string' && source !== 'All') {
      filter.source = source;
    }
    if (isCustom === 'true') {
      filter.isCustom = true;
    }
    if (search && typeof search === 'string' && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { pattern: regex }, { topic: regex }, { problemStatement: regex }];
    }

    const questions = await Question.find(filter)
      .select(
        'title slug topic pattern difficulty source sourceUrl status isCustom attemptsCount solvedAt lastPracticedAt nextRevisionAt totalTimeSpentSec preferredLanguage personalNotes optimized.timeComplexity optimized.spaceComplexity bruteForce.timeComplexity updatedAt createdAt'
      )
      .sort({ topic: 1, difficulty: 1, title: 1 });

    res.json({ questions, total: questions.length });
  } catch (err) {
    console.error('GET /api/questions error:', err);
    res.status(500).json({ message: 'Failed to fetch questions' });
  }
});

// GET /api/questions/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const question = mongoose.isValidObjectId(id)
      ? await Question.findById(id)
      : await Question.findOne({ slug: id });

    if (!question) {
      res.status(404).json({ message: 'Question not found' });
      return;
    }
    res.json({ question });
  } catch (err) {
    console.error('GET /api/questions/:id error:', err);
    res.status(500).json({ message: 'Failed to fetch question' });
  }
});

// POST /api/questions - create custom question
router.post('/', async (req: Request, res: Response) => {
  try {
    const parsed = createQuestionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Validation failed', errors: parsed.error.flatten() });
      return;
    }

    const data = parsed.data;
    const baseSlug = slugify(data.title) || `question-${Date.now()}`;
    let slug = baseSlug;
    let suffix = 1;
    while (await Question.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const question = await Question.create({
      ...data,
      slug,
      isCustom: true,
      userCode: data.userCode ?? { cpp: '', java: '', python: '' },
      status: 'Unsolved',
    });

    res.status(201).json({ question });
  } catch (err) {
    console.error('POST /api/questions error:', err);
    res.status(500).json({ message: 'Failed to create question' });
  }
});

// PUT /api/questions/:id - edit question details
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ message: 'Invalid question ID' });
      return;
    }
    const parsed = createQuestionSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Validation failed', errors: parsed.error.flatten() });
      return;
    }

    const question = await Question.findByIdAndUpdate(id, { $set: parsed.data }, { new: true });
    if (!question) {
      res.status(404).json({ message: 'Question not found' });
      return;
    }
    res.json({ question });
  } catch (err) {
    console.error('PUT /api/questions/:id error:', err);
    res.status(500).json({ message: 'Failed to update question' });
  }
});

// PATCH /api/questions/:id/progress - save status, user code, notes, time spent, revision date
router.patch('/:id/progress', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ message: 'Invalid question ID' });
      return;
    }
    const parsed = progressSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Validation failed', errors: parsed.error.flatten() });
      return;
    }

    const question = await Question.findById(id);
    if (!question) {
      res.status(404).json({ message: 'Question not found' });
      return;
    }

    const data = parsed.data;
    const now = new Date();
    const prevStatus = question.status;

    if (data.status !== undefined) {
      question.status = data.status;
      question.lastPracticedAt = now;

      if (data.status === 'Attempted') {
        question.attemptsCount += 1;
      }

      if (data.status === 'Solved') {
        if (prevStatus !== 'Solved') {
          question.attemptsCount += 1;
          question.solvedAt = question.solvedAt ?? now;
          const nextStage = prevStatus === 'Needs Revision' ? question.revisionStage + 1 : 0;
          question.revisionStage = nextStage;
          if (data.nextRevisionAt === undefined) {
            question.nextRevisionAt = getNextRevisionDate(nextStage, now);
          }
        }
        await syncQuestionCompletionToTodayPlan(String(question._id), true);
      } else if (data.status === 'Needs Revision') {
        if (data.nextRevisionAt === undefined) {
          question.nextRevisionAt = now;
        }
        await syncQuestionCompletionToTodayPlan(String(question._id), false);
      } else if (data.status === 'Unsolved') {
        question.nextRevisionAt = null;
        await syncQuestionCompletionToTodayPlan(String(question._id), false);
      } else if (data.status === 'Attempted') {
        await syncQuestionCompletionToTodayPlan(String(question._id), false);
      }
    }

    if (data.nextRevisionAt !== undefined) {
      question.nextRevisionAt = data.nextRevisionAt ? new Date(data.nextRevisionAt) : null;
    }

    if (data.personalNotes !== undefined) {
      question.personalNotes = data.personalNotes;
    }

    if (data.preferredLanguage !== undefined) {
      question.preferredLanguage = data.preferredLanguage;
    }

    if (data.userCode) {
      if (data.userCode.cpp !== undefined) question.userCode.cpp = data.userCode.cpp;
      if (data.userCode.java !== undefined) question.userCode.java = data.userCode.java;
      if (data.userCode.python !== undefined) question.userCode.python = data.userCode.python;
    }

    if (data.addTimeSpentSec && data.addTimeSpentSec > 0) {
      const added = Math.round(data.addTimeSpentSec);
      question.totalTimeSpentSec += added;
      question.lastPracticedAt = now;
      await addPracticeTimeToTodayPlan(added, String(question._id));
    }

    await question.save();
    res.json({ question });
  } catch (err) {
    console.error('PATCH /api/questions/:id/progress error:', err);
    res.status(500).json({ message: 'Failed to save progress' });
  }
});

// DELETE /api/questions/:id - delete a question (intended for custom questions)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({ message: 'Invalid question ID' });
      return;
    }
    const deleted = await Question.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: 'Question not found' });
      return;
    }
    res.json({ deleted: true, id });
  } catch (err) {
    console.error('DELETE /api/questions/:id error:', err);
    res.status(500).json({ message: 'Failed to delete question' });
  }
});

export default router;
