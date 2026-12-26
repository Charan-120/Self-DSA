import { DsaTopic } from '../config/env';
import { Difficulty, IExample, ISolutionApproach, QuestionSource } from '../models/Question';

export interface SeedQuestion {
  title: string;
  slug: string;
  topic: DsaTopic;
  pattern: string;
  difficulty: Difficulty;
  source: QuestionSource;
  sourceUrl: string;
  problemStatement: string;
  constraints: string[];
  examples: IExample[];
  bruteForce: ISolutionApproach;
  optimized: ISolutionApproach;
}
