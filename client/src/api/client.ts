import {
  CodeLanguage,
  DashboardStats,
  Difficulty,
  QuestionDetail,
  QuestionSource,
  QuestionStatus,
  QuestionSummary,
  RevisionsResponse,
  TodayPlannerResponse,
  UserSettings,
  WeeklyPlannerResponse,
  WeeklyScheduleEntry,
} from '../types';

const BASE_URL = '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data as T;
}

export interface QuestionFilters {
  topic?: string;
  difficulty?: string;
  status?: string;
  source?: string;
  search?: string;
  isCustom?: boolean;
}

export const api = {
  getDashboardStats: () => request<DashboardStats>('/dashboard/stats'),

  getQuestions: (filters: QuestionFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.topic && filters.topic !== 'All') params.set('topic', filters.topic);
    if (filters.difficulty && filters.difficulty !== 'All') params.set('difficulty', filters.difficulty);
    if (filters.status && filters.status !== 'All') params.set('status', filters.status);
    if (filters.source && filters.source !== 'All') params.set('source', filters.source);
    if (filters.search?.trim()) params.set('search', filters.search.trim());
    if (filters.isCustom) params.set('isCustom', 'true');
    const qs = params.toString();
    return request<{ questions: QuestionSummary[]; total: number }>(`/questions${qs ? `?${qs}` : ''}`);
  },

  getQuestion: (id: string) => request<{ question: QuestionDetail }>(`/questions/${id}`),

  createQuestion: (payload: {
    title: string;
    topic: string;
    pattern: string;
    difficulty: Difficulty;
    source: QuestionSource;
    sourceUrl?: string;
    problemStatement: string;
    constraints: string[];
    examples: Array<{ input: string; output: string; explanation?: string }>;
    bruteForce: QuestionDetail['bruteForce'];
    optimized: QuestionDetail['optimized'];
    personalNotes?: string;
  }) =>
    request<{ question: QuestionDetail }>('/questions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateQuestion: (id: string, payload: Record<string, unknown>) =>
    request<{ question: QuestionDetail }>(`/questions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  updateQuestionProgress: (
    id: string,
    payload: {
      status?: QuestionStatus;
      personalNotes?: string;
      userCode?: Partial<Record<CodeLanguage, string>>;
      preferredLanguage?: CodeLanguage;
      addTimeSpentSec?: number;
      nextRevisionAt?: string | null;
    }
  ) =>
    request<{ question: QuestionDetail }>(`/questions/${id}/progress`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteQuestion: (id: string) =>
    request<{ deleted: boolean; id: string }>(`/questions/${id}`, { method: 'DELETE' }),

  getTodayPlan: () => request<TodayPlannerResponse>('/planner/today'),

  regenerateTodayPlan: (targetCount?: number) =>
    request<{ plan: TodayPlannerResponse['plan'] }>('/planner/regenerate', {
      method: 'POST',
      body: JSON.stringify(targetCount ? { targetCount } : {}),
    }),

  updateTodayPlanItem: (payload: {
    questionId: string;
    completed?: boolean;
    addTimeSpentSec?: number;
  }) =>
    request<{
      plan: TodayPlannerResponse['plan'];
      streak: TodayPlannerResponse['streak'];
    }>('/planner/today/item', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  logTodayPracticeTime: (seconds: number) =>
    request<{ totalPracticeTimeSec: number }>('/planner/today/time', {
      method: 'POST',
      body: JSON.stringify({ seconds }),
    }),

  getWeeklyPlanner: () => request<WeeklyPlannerResponse>('/planner/weekly'),

  updateWeeklySchedule: (weeklySchedule: WeeklyScheduleEntry[]) =>
    request<{ weeklySchedule: WeeklyScheduleEntry[] }>('/planner/schedule', {
      method: 'PATCH',
      body: JSON.stringify({ weeklySchedule }),
    }),

  getRevisions: () => request<RevisionsResponse>('/revisions'),

  getSettings: () => request<{ settings: UserSettings }>('/settings'),

  updateSettings: (payload: Partial<Pick<UserSettings, 'dailyTarget' | 'preferredLanguage' | 'weeklySchedule'>>) =>
    request<{ settings: UserSettings }>('/settings', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
};

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}
