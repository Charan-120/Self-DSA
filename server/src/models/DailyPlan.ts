import mongoose, { Document, Schema, Types } from 'mongoose';

export type PlanReason = 'new' | 'revision' | 'retry';

export interface IDailyPlanItem {
  questionId: Types.ObjectId;
  reason: PlanReason;
  completed: boolean;
  completedAt?: Date | null;
  timeSpentSec: number;
}

export interface IDailyPlan extends Document {
  date: string; // YYYY-MM-DD
  targetCount: number;
  items: IDailyPlanItem[];
  totalPracticeTimeSec: number;
  dailyGoalMet: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DailyPlanItemSchema = new Schema<IDailyPlanItem>(
  {
    questionId: { type: Schema.Types.ObjectId, ref: 'Question', required: true },
    reason: { type: String, enum: ['new', 'revision', 'retry'], default: 'new' },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
    timeSpentSec: { type: Number, default: 0 },
  },
  { _id: false }
);

const DailyPlanSchema = new Schema<IDailyPlan>(
  {
    date: { type: String, required: true, unique: true, index: true },
    targetCount: { type: Number, required: true, min: 3, max: 5, default: 4 },
    items: { type: [DailyPlanItemSchema], default: [] },
    totalPracticeTimeSec: { type: Number, default: 0 },
    dailyGoalMet: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const DailyPlan = mongoose.model<IDailyPlan>('DailyPlan', DailyPlanSchema);
