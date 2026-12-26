import { Question } from '../models/Question';
import { arraysStringsQuestions } from '../seed/arraysStrings';
import { pointersWindowQuestions } from '../seed/pointersWindow';
import { queueSearchSortQuestions } from '../seed/queueSearchSort';
import { treesGraphsDpQuestions } from '../seed/treesGraphsDp';
import { SeedQuestion } from '../seed/types';
import { getOrCreateSettings } from './plannerService';

export const ALL_SEED_QUESTIONS: SeedQuestion[] = [
  ...arraysStringsQuestions,
  ...pointersWindowQuestions,
  ...queueSearchSortQuestions,
  ...treesGraphsDpQuestions,
];

export async function seedQuestionsIfNeeded(
  options: { forceUpdateContent?: boolean } = {}
): Promise<{ inserted: number; updated: number; total: number }> {
  let inserted = 0;
  let updated = 0;

  for (const q of ALL_SEED_QUESTIONS) {
    const existing = await Question.findOne({ slug: q.slug }).select('_id');
    if (!existing) {
      await Question.create({
        ...q,
        isCustom: false,
        status: 'Unsolved',
        userCode: { cpp: '', java: '', python: '' },
        personalNotes: '',
        preferredLanguage: 'cpp',
      });
      inserted += 1;
    } else if (options.forceUpdateContent) {
      // Update only reference content; preserve user's notes, code, status, and revision schedule
      await Question.updateOne(
        { _id: existing._id },
        {
          $set: {
            title: q.title,
            topic: q.topic,
            pattern: q.pattern,
            difficulty: q.difficulty,
            source: q.source,
            sourceUrl: q.sourceUrl,
            problemStatement: q.problemStatement,
            constraints: q.constraints,
            examples: q.examples,
            bruteForce: q.bruteForce,
            optimized: q.optimized,
          },
        }
      );
      updated += 1;
    }
  }

  await getOrCreateSettings();
  const total = await Question.countDocuments();
  return { inserted, updated, total };
}
