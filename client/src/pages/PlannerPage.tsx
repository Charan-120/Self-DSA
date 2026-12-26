import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  RefreshCw,
  Shuffle,
  Target,
  Trophy,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatDuration } from '../api/client';
import { PracticeTimer } from '../components/PracticeTimer';
import { DifficultyBadge, SourceBadge } from '../components/StatusBadge';
import {
  DSA_TOPICS,
  DsaTopic,
  TodayPlannerResponse,
  WeeklyPlannerResponse,
  WeeklyScheduleEntry,
} from '../types';

const REASON_STYLE = {
  new: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  revision: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
  retry: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
};

const REASON_LABEL = {
  new: 'New Pattern',
  revision: 'Revision Due',
  retry: 'Retry',
};

export function PlannerPage() {
  const [today, setToday] = useState<TodayPlannerResponse | null>(null);
  const [weekly, setWeekly] = useState<WeeklyPlannerResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(false);
  const [draftSchedule, setDraftSchedule] = useState<WeeklyScheduleEntry[]>([]);
  const [savingSchedule, setSavingSchedule] = useState(false);
  const [error, setError] = useState('');

  const loadAll = useCallback(async () => {
    try {
      const [todayRes, weeklyRes] = await Promise.all([
        api.getTodayPlan(),
        api.getWeeklyPlanner(),
      ]);
      setToday(todayRes);
      setWeekly(weeklyRes);
      setDraftSchedule(weeklyRes.weeklySchedule);
      setError('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleToggleItem = async (questionId: string, nextCompleted: boolean) => {
    if (!today) return;
    const res = await api.updateTodayPlanItem({ questionId, completed: nextCompleted });
    setToday({ ...today, plan: res.plan, streak: res.streak });
    const w = await api.getWeeklyPlanner();
    setWeekly(w);
  };

  const handleTargetChange = async (targetCount: number) => {
    setRegenerating(true);
    try {
      const res = await api.regenerateTodayPlan(targetCount);
      setToday((prev) => (prev ? { ...prev, plan: res.plan } : prev));
      const w = await api.getWeeklyPlanner();
      setWeekly(w);
    } finally {
      setRegenerating(false);
    }
  };

  const handleRegenerate = async () => {
    setRegenerating(true);
    try {
      const res = await api.regenerateTodayPlan(today?.plan.targetCount);
      setToday((prev) => (prev ? { ...prev, plan: res.plan } : prev));
    } finally {
      setRegenerating(false);
    }
  };

  const handleLogTime = async (seconds: number) => {
    await api.logTodayPracticeTime(seconds);
    await loadAll();
  };

  const toggleTopicInDay = (dayOfWeek: number, topic: DsaTopic) => {
    setDraftSchedule((prev) =>
      prev.map((entry) => {
        if (entry.dayOfWeek !== dayOfWeek) return entry;
        const exists = entry.topics.includes(topic);
        return {
          ...entry,
          topics: exists ? entry.topics.filter((t) => t !== topic) : [...entry.topics, topic],
        };
      })
    );
  };

  const saveSchedule = async () => {
    setSavingSchedule(true);
    try {
      const res = await api.updateWeeklySchedule(draftSchedule);
      setWeekly((prev) => (prev ? { ...prev, weeklySchedule: res.weeklySchedule } : prev));
      setEditingSchedule(false);
      await loadAll();
    } finally {
      setSavingSchedule(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !today || !weekly) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
        {error || 'Failed to load daily planner.'}
      </div>
    );
  }

  const { plan, streak, todaySchedule, dueRevisions } = today;
  const pct = plan.items.length > 0 ? Math.round((plan.completedCount / plan.items.length) * 100) : 0;
  const todayDayNum = new Date().getDay();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Daily DSA Practice Planner</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Adaptive 3–5 problem daily target tailored to your progress, schedule, and revision reminders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
            <span className="px-2 text-xs font-medium text-slate-500">Target:</span>
            {[3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                disabled={regenerating}
                onClick={() => handleTargetChange(n)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  plan.targetCount === n
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {n}/day
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={regenerating}
            onClick={handleRegenerate}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Shuffle className="h-3.5 w-3.5" />
            {regenerating ? 'Refreshing...' : 'Refresh Mix'}
          </button>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            Completed / Target
            <Target className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{plan.completedCount}</span>
            <span className="text-sm text-slate-500">/ {plan.items.length}</span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            Remaining Today
            <Calendar className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold">{plan.remainingCount}</div>
          <p className="mt-2 text-xs text-slate-500">
            {plan.dailyGoalMet ? 'Daily goal crushed! 🎉' : `Keep going — ${pct}% done`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            Practice Time Today
            <Clock className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold">{formatDuration(plan.totalPracticeTimeSec)}</div>
          <p className="mt-2 text-xs text-slate-500">Tracked via stopwatch</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            Daily Streak
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold">{streak.currentStreak}</span>
            <span className="text-sm text-slate-500">days</span>
          </div>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            Longest: {streak.longestStreak} days
          </p>
        </div>
      </div>

      {/* Timer Bar */}
      <PracticeTimer label="Session Stopwatch (adds to today's total)" onLogTime={handleLogTime} />

      {/* Today's Questions + Revision Sidebar */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">Today&apos;s Curated Set ({plan.date})</h2>
              {todaySchedule && (
                <p className="text-xs text-slate-500">
                  Focus: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{todaySchedule.focusLabel}</span>{' '}
                  ({todaySchedule.topics.join(', ')})
                </p>
              )}
            </div>
            {plan.dailyGoalMet && (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                Goal Met
              </span>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {plan.items.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No questions in database yet. Seed the database or add a custom question.
              </p>
            ) : (
              plan.items.map((item) => {
                const q = item.questionId;
                return (
                  <div
                    key={q._id}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 transition ${
                      item.completed
                        ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                        : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleItem(q._id, !item.completed)}
                        className="mt-0.5 shrink-0 transition hover:scale-110"
                        title={item.completed ? 'Mark incomplete' : 'Mark solved'}
                      >
                        {item.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-300 hover:text-indigo-500 dark:text-slate-600" />
                        )}
                      </button>
                      <div>
                        <Link
                          to={`/questions/${q._id}`}
                          className={`font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 ${
                            item.completed ? 'text-slate-500 line-through' : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {q.title}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-slate-600 dark:text-slate-300">{q.topic}</span>
                          <span>·</span>
                          <span>{q.pattern}</span>
                          {item.timeSpentSec > 0 && (
                            <>
                              <span>·</span>
                              <span className="inline-flex items-center gap-0.5">
                                <Clock className="h-3 w-3" />
                                {formatDuration(item.timeSpentSec)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${REASON_STYLE[item.reason]}`}>
                        {REASON_LABEL[item.reason]}
                      </span>
                      <DifficultyBadge difficulty={q.difficulty} />
                      <SourceBadge source={q.source} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Revision Reminders */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <RefreshCw className="h-4 w-4 text-rose-500" />
              Revision Reminders
            </h2>
            <Link to="/revisions" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              All →
            </Link>
          </div>
          {dueRevisions.length === 0 ? (
            <p className="mt-4 rounded-xl bg-slate-50 p-4 text-xs text-slate-500 dark:bg-slate-800/50">
              No overdue revisions right now. As you solve problems, they automatically schedule for 3 → 7 → 14 day review!
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {dueRevisions.map((q) => (
                <Link
                  key={q._id}
                  to={`/questions/${q._id}`}
                  className="block rounded-xl border border-slate-200 p-3 transition hover:border-rose-300 hover:bg-rose-50/40 dark:border-slate-800 dark:hover:border-rose-800 dark:hover:bg-rose-950/20"
                >
                  <div className="text-sm font-semibold">{q.title}</div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>{q.topic}</span>
                    <DifficultyBadge difficulty={q.difficulty} />
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* 7-Day Streak Heatmap */}
          <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Last 7 Days</h3>
            <div className="mt-3 grid grid-cols-7 gap-1.5 text-center">
              {weekly.history.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.completedCount}/${day.targetCount} solved`}
                  className={`rounded-lg p-2 text-[11px] font-semibold ${
                    day.dailyGoalMet
                      ? 'bg-emerald-500 text-white'
                      : day.completedCount > 0
                        ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <div>{day.shortDay.slice(0, 2)}</div>
                  <div className="mt-0.5 text-[10px] opacity-90">
                    {day.completedCount}/{day.targetCount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold">Weekly Topic Schedule</h2>
            <p className="text-xs text-slate-500">
              The daily planner prioritizes topics scheduled for each day of the week
            </p>
          </div>
          {editingSchedule ? (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraftSchedule(weekly.weeklySchedule);
                  setEditingSchedule(false);
                }}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingSchedule}
                onClick={saveSchedule}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                {savingSchedule ? 'Saving...' : 'Save Schedule'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditingSchedule(true)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Customize Schedule
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {(editingSchedule ? draftSchedule : weekly.weeklySchedule).map((day) => {
            const isToday = day.dayOfWeek === todayDayNum;
            return (
              <div
                key={day.dayOfWeek}
                className={`rounded-xl border p-3 ${
                  isToday
                    ? 'border-indigo-500 bg-indigo-50/40 ring-1 ring-indigo-500/30 dark:bg-indigo-950/30'
                    : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{day.dayName.slice(0, 3)}</span>
                  {isToday && (
                    <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                      Today
                    </span>
                  )}
                </div>
                {editingSchedule ? (
                  <div className="mt-2 flex max-h-40 flex-wrap gap-1 overflow-y-auto">
                    {DSA_TOPICS.map((t) => {
                      const active = day.topics.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleTopicInDay(day.dayOfWeek, t)}
                          className={`rounded px-1.5 py-0.5 text-[10px] font-medium transition ${
                            active
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-2 space-y-1">
                    {day.topics.map((t) => (
                      <div
                        key={t}
                        className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200"
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
