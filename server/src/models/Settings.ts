import mongoose, { Document, Schema } from 'mongoose';
import { DEFAULT_WEEKLY_SCHEDULE, DSA_TOPICS, DsaTopic } from '../config/env';
import { CodeLanguage } from './Question';

export interface IWeeklyScheduleEntry {
  dayOfWeek: number; // 0 = Sun ... 6 = Sat
  dayName: string;
  topics: DsaTopic[];
  focusLabel: string;
}

export interface ISettings extends Document {
  key: string;
  dailyTarget: number;
  preferredLanguage: CodeLanguage;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  weeklySchedule: IWeeklyScheduleEntry[];
  updatedAt: Date;
}

const WeeklyScheduleEntrySchema = new Schema<IWeeklyScheduleEntry>(
  {
    dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
    dayName: { type: String, required: true },
    topics: { type: [{ type: String, enum: DSA_TOPICS }], default: [] },
    focusLabel: { type: String, default: '' },
  },
  { _id: false }
);

const SettingsSchema = new Schema<ISettings>(
  {
    key: { type: String, required: true, unique: true, default: 'default' },
    dailyTarget: { type: Number, min: 3, max: 5, default: 4 },
    preferredLanguage: { type: String, enum: ['cpp', 'java', 'python'], default: 'cpp' },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastCompletedDate: { type: String, default: null },
    weeklySchedule: {
      type: [WeeklyScheduleEntrySchema],
      default: () => DEFAULT_WEEKLY_SCHEDULE,
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.model<ISettings>('Settings', SettingsSchema);
