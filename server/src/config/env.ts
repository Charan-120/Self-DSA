import dotenv from 'dotenv';

dotenv.config();

export const DSA_TOPICS = [
  'Arrays',
  'Strings',
  'HashMap',
  'HashSet',
  'Two Pointers',
  'Sliding Window',
  'Linked List',
  'Stack',
  'Queue',
  'Binary Search',
  'Sorting',
  'Recursion',
  'Trees',
  'Graphs',
  'Greedy',
  'Dynamic Programming',
] as const;

export type DsaTopic = (typeof DSA_TOPICS)[number];

export const DEFAULT_WEEKLY_SCHEDULE: Array<{
  dayOfWeek: number;
  dayName: string;
  topics: DsaTopic[];
  focusLabel: string;
}> = [
  { dayOfWeek: 1, dayName: 'Monday', topics: ['Arrays', 'Strings'], focusLabel: 'Foundations' },
  { dayOfWeek: 2, dayName: 'Tuesday', topics: ['HashMap', 'HashSet'], focusLabel: 'Hashing Patterns' },
  { dayOfWeek: 3, dayName: 'Wednesday', topics: ['Two Pointers', 'Sliding Window'], focusLabel: 'Linear Window' },
  { dayOfWeek: 4, dayName: 'Thursday', topics: ['Linked List', 'Stack', 'Queue'], focusLabel: 'Linear Structures' },
  { dayOfWeek: 5, dayName: 'Friday', topics: ['Binary Search', 'Sorting', 'Recursion'], focusLabel: 'Search & Recursion' },
  { dayOfWeek: 6, dayName: 'Saturday', topics: ['Trees', 'Graphs'], focusLabel: 'Non-Linear DS' },
  { dayOfWeek: 0, dayName: 'Sunday', topics: ['Greedy', 'Dynamic Programming'], focusLabel: 'Greedy, DP & Revision' },
];

export const ENV = {
  PORT: Number(process.env.PORT) || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/self-dsa',
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  AUTO_SEED: process.env.AUTO_SEED !== 'false',
};
