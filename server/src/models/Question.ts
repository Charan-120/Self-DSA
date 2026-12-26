import mongoose, { Document, Schema } from 'mongoose';
import { DSA_TOPICS, DsaTopic } from '../config/env';

export type Difficulty = 'Easy' | 'Medium';
export type QuestionSource = 'LeetCode' | 'GeeksforGeeks' | 'Custom';
export type QuestionStatus = 'Unsolved' | 'Attempted' | 'Solved' | 'Needs Revision';
export type CodeLanguage = 'cpp' | 'java' | 'python';

export interface IExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface ISolutionCode {
  cpp: string;
  java: string;
  python: string;
}

export interface ISolutionApproach {
  approach: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  code: ISolutionCode;
}

export interface IQuestion extends Document {
  title: string;
  slug: string;
  topic: DsaTopic;
  pattern: string;
  difficulty: Difficulty;
  source: QuestionSource;
  sourceUrl?: string;
  problemStatement: string;
  constraints: string[];
  examples: IExample[];
  bruteForce: ISolutionApproach;
  optimized: ISolutionApproach;
  status: QuestionStatus;
  userCode: ISolutionCode;
  personalNotes: string;
  preferredLanguage: CodeLanguage;
  isCustom: boolean;
  attemptsCount: number;
  solvedAt?: Date | null;
  lastPracticedAt?: Date | null;
  nextRevisionAt?: Date | null;
  revisionStage: number;
  totalTimeSpentSec: number;
  createdAt: Date;
  updatedAt: Date;
}

const ExampleSchema = new Schema<IExample>(
  {
    input: { type: String, required: true },
    output: { type: String, required: true },
    explanation: { type: String, default: '' },
  },
  { _id: false }
);

const CodeSchema = new Schema<ISolutionCode>(
  {
    cpp: { type: String, default: '' },
    java: { type: String, default: '' },
    python: { type: String, default: '' },
  },
  { _id: false }
);

const ApproachSchema = new Schema<ISolutionApproach>(
  {
    approach: { type: String, required: true },
    explanation: { type: String, required: true },
    timeComplexity: { type: String, required: true },
    spaceComplexity: { type: String, required: true },
    code: { type: CodeSchema, default: () => ({ cpp: '', java: '', python: '' }) },
  },
  { _id: false }
);

const QuestionSchema = new Schema<IQuestion>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    topic: { type: String, enum: DSA_TOPICS, required: true, index: true },
    pattern: { type: String, required: true, trim: true },
    difficulty: { type: String, enum: ['Easy', 'Medium'], required: true, index: true },
    source: {
      type: String,
      enum: ['LeetCode', 'GeeksforGeeks', 'Custom'],
      default: 'LeetCode',
      index: true,
    },
    sourceUrl: { type: String, default: '' },
    problemStatement: { type: String, required: true },
    constraints: { type: [String], default: [] },
    examples: { type: [ExampleSchema], default: [] },
    bruteForce: { type: ApproachSchema, required: true },
    optimized: { type: ApproachSchema, required: true },
    status: {
      type: String,
      enum: ['Unsolved', 'Attempted', 'Solved', 'Needs Revision'],
      default: 'Unsolved',
      index: true,
    },
    userCode: { type: CodeSchema, default: () => ({ cpp: '', java: '', python: '' }) },
    personalNotes: { type: String, default: '' },
    preferredLanguage: {
      type: String,
      enum: ['cpp', 'java', 'python'],
      default: 'cpp',
    },
    isCustom: { type: Boolean, default: false, index: true },
    attemptsCount: { type: Number, default: 0 },
    solvedAt: { type: Date, default: null },
    lastPracticedAt: { type: Date, default: null },
    nextRevisionAt: { type: Date, default: null, index: true },
    revisionStage: { type: Number, default: 0 },
    totalTimeSpentSec: { type: Number, default: 0 },
  },
  { timestamps: true }
);

QuestionSchema.index({ title: 'text', pattern: 'text', topic: 'text', problemStatement: 'text' });

export const Question = mongoose.model<IQuestion>('Question', QuestionSchema);
