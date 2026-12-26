import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  ListChecks,
  RefreshCw,
  Target,
  Trophy,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { api, formatDuration } from '../api/client';
import { DifficultyBadge, StatusBadge } from '../components/StatusBadge';
import { DashboardStats } from '../types';

export function DashboardPage() {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getDashboardStats()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
        <div className="flex items-center gap-2 font-semibold">
          <AlertCircle className="h-5 w-5" />
          Unable to load dashboard
        </div>
        <p className="mt-1 text-sm">{error || 'Make sure the backend server and MongoDB are running.'}</p>
      </div>
    );
  }

  const { summary, today, topicProgress, weeklyActivity, recentActivity } = data;
  const dailyPct =
    today.targetCount > 0 ? Math.min(100, Math.round((today.completedCount / today.targetCount) * 100)) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Interview Prep Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track your mastery across 16 core DSA patterns and keep your daily streak alive.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/topics"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Browse Questions
          </Link>
          <Link
            to="/planner"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
          >
            Open Daily Planner
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Total Solved
            </span>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{summary.solved}</span>
            <span className="text-sm font-medium text-slate-500">/ {summary.total}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${summary.completionPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">{summary.completionPct}% complete</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Pending Questions
            </span>
            <ListChecks className="h-5 w-5 text-amber-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold">{summary.pending}</div>
          <p className="mt-2 text-xs text-slate-500">
            {summary.attempted} attempted · {summary.unsolved} unsolved · {summary.needsRevision} revision
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Daily Streak
            </span>
            <Flame className="h-5 w-5 text-orange-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{summary.currentStreak}</span>
            <span className="text-sm text-slate-500">days</span>
          </div>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            Best streak: {summary.longestStreak} days
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Today&apos;s Target
            </span>
            <Target className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">{today.completedCount}</span>
            <span className="text-sm font-medium text-slate-500">/ {today.targetCount}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            Today: {formatDuration(today.totalPracticeTimeSec)} · Total: {formatDuration(summary.totalPracticeTimeSec)}
          </p>
        </div>
      </div>

      {/* Revision Alert Banner */}
      {summary.dueRevisions > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3.5 dark:border-rose-900/70 dark:bg-rose-950/30">
          <div className="flex items-center gap-3">
            <RefreshCw className="h-5 w-5 text-rose-600 dark:text-rose-400" />
            <p className="text-sm font-medium text-rose-900 dark:text-rose-200">
              You have <span className="font-bold">{summary.dueRevisions}</span> question
              {summary.dueRevisions === 1 ? '' : 's'} due for revision right now.
            </p>
          </div>
          <Link
            to="/revisions"
            className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
          >
            Review Now
          </Link>
        </div>
      )}

      {/* Charts + Difficulty Split */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold">Last 7 Days Practice</h2>
              <p className="text-xs text-slate-500">Questions completed each day</p>
            </div>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="completed" name="Completed" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Daily Target" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-base font-bold">Difficulty Breakdown</h2>
            <p className="text-xs text-slate-500">Focused on Easy &amp; Medium mastery</p>

            <div className="mt-5 space-y-5">
              <div>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">Easy</span>
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {summary.easy.solved} / {summary.easy.total}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{
                      width: `${summary.easy.total ? (summary.easy.solved / summary.easy.total) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">Medium</span>
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {summary.medium.solved} / {summary.medium.total}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{
                      width: `${summary.medium.total ? (summary.medium.solved / summary.medium.total) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
            Custom questions added by you: <span className="font-bold">{summary.customCount}</span>
          </div>
        </div>
      </div>

      {/* Topic-wise Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold">Topic-Wise Progress (All 16 Patterns)</h2>
            <p className="text-xs text-slate-500">Click any topic to jump straight into its questions</p>
          </div>
          <Link to="/topics" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            View all →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topicProgress.map((t) => (
            <Link
              key={t.topic}
              to={`/topics?topic=${encodeURIComponent(t.topic)}`}
              className="group rounded-xl border border-slate-200 p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30"
            >
              <div className="flex items-center justify-between">
                <span className="truncate text-sm font-semibold text-slate-800 group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-indigo-300">
                  {t.topic}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {t.solved}/{t.total}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${t.completionPct}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">
                <span>{t.easy}E · {t.medium}M</span>
                <span>{t.completionPct}%</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold">Recent Activity</h2>
        {recentActivity.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No activity logged yet. Start with today&apos;s practice plan to build momentum!
          </p>
        ) : (
          <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {recentActivity.map((item) => (
              <Link
                key={item._id}
                to={`/questions/${item._id}`}
                className="flex flex-wrap items-center justify-between gap-2 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500">{item.topic}</div>
                </div>
                <div className="flex items-center gap-2">
                  <DifficultyBadge difficulty={item.difficulty} />
                  <StatusBadge status={item.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
