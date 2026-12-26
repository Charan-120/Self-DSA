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
export type Difficulty = 'Easy' | 'Medium';
export type QuestionSource = 'LeetCode' | 'GeeksforGeeks' | 'Custom';
export type QuestionStatus = 'Unsolved' | 'Attempted' | 'Solved' | 'Needs Revision';
export type CodeLanguage = 'cpp' | 'java' | 'python';

export const LANGUAGE_LABELS: Record<CodeLanguage, string> = {
  cpp: 'C++',
  java: 'Java',
  python: 'Python',
};

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface SolutionCode {
  cpp: string;
  java: string;
  python: string;
}

export interface SolutionApproach {
  approach: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  code: SolutionCode;
}

export interface QuestionSummary {
  _id: string;
  title: string;
  slug: string;
  topic: DsaTopic;
  pattern: string;
  difficulty: Difficulty;
  source: QuestionSource;
  sourceUrl?: string;
  status: QuestionStatus;
  isCustom: boolean;
  attemptsCount?: number;
  solvedAt?: string | null;
  lastPracticedAt?: string | null;
  nextRevisionAt?: string | null;
  totalTimeSpentSec: number;
  preferredLanguage?: CodeLanguage;
  personalNotes?: string;
  optimized?: { timeComplexity: string; spaceComplexity: string };
  bruteForce?: { timeComplexity: string };
  updatedAt?: string;
}

export interface QuestionDetail extends QuestionSummary {
  problemStatement: string;
  constraints: string[];
  examples: Example[];
  bruteForce: SolutionApproach;
  optimized: SolutionApproach;
  userCode: SolutionCode;
  personalNotes: string;
  preferredLanguage: CodeLanguage;
  revisionStage: number;
}

export interface TopicProgress {
  topic: DsaTopic;
  total: number;
  solved: number;
  attempted: number;
  needsRevision: number;
  pending: number;
  easy: number;
  medium: number;
  completionPct: number;
}

export interface DashboardStats {
  summary: {
    total: number;
    solved: number;
    attempted: number;
    needsRevision: number;
    unsolved: number;
    pending: number;
    customCount: number;
    completionPct: number;
    easy: { total: number; solved: number };
    medium: { total: number; solved: number };
    dueRevisions: number;
    totalPracticeTimeSec: number;
    currentStreak: number;
    longestStreak: number;
  };
  today: {
    date: string;
    targetCount: number;
    completedCount: number;
    remainingCount: number;
    totalPracticeTimeSec: number;
    dailyGoalMet: boolean;
  };
  topicProgress: TopicProgress[];
  weeklyActivity: Array<{
    date: string;
    day: string;
    completed: number;
    target: number;
    practiceMinutes: number;
    goalMet: boolean;
  }>;
  recentActivity: Array<{
    _id: string;
    title: string;
    topic: DsaTopic;
    difficulty: Difficulty;
    status: QuestionStatus;
    lastPracticedAt: string;
  }>;
}

export interface DailyPlanItem {
  questionId: QuestionSummary;
  reason: 'new' | 'revision' | 'retry';
  completed: boolean;
  completedAt?: string | null;
  timeSpentSec: number;
}

export interface WeeklyScheduleEntry {
  dayOfWeek: number;
  dayName: string;
  topics: DsaTopic[];
  focusLabel: string;
}

export interface TodayPlannerResponse {
  plan: {
    date: string;
    targetCount: number;
    completedCount: number;
    remainingCount: number;
    totalPracticeTimeSec: number;
    dailyGoalMet: boolean;
    items: DailyPlanItem[];
  };
  streak: {
    currentStreak: number;
    longestStreak: number;
    lastCompletedDate: string | null;
  };
  todaySchedule: WeeklyScheduleEntry | null;
  dueRevisions: QuestionSummary[];
}

export interface WeeklyPlannerResponse {
  weeklySchedule: WeeklyScheduleEntry[];
  dailyTarget: number;
  history: Array<{
    date: string;
    dayName: string;
    shortDay: string;
    completedCount: number;
    targetCount: number;
    totalPracticeTimeSec: number;
    dailyGoalMet: boolean;
  }>;
}

export interface RevisionsResponse {
  needsRevision: QuestionSummary[];
  dueScheduled: QuestionSummary[];
  upcoming: QuestionSummary[];
  counts: {
    needsRevision: number;
    dueScheduled: number;
    totalDue: number;
    upcoming: number;
  };
}

export interface UserSettings {
  dailyTarget: number;
  preferredLanguage: CodeLanguage;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  weeklySchedule: WeeklyScheduleEntry[];
}
