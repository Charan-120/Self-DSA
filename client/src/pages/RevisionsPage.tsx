import { CalendarClock, CheckCircle2, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { DifficultyBadge, SourceBadge, StatusBadge } from '../components/StatusBadge';
import { QuestionSummary, RevisionsResponse } from '../types';

export function RevisionsPage() {
  const [data, setData] = useState<RevisionsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    api
      .getRevisions()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleMarkReviewed = async (id: string) => {
    await api.updateQuestionProgress(id, { status: 'Solved' });
    load();
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-52 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        {error || 'Failed to load revisions.'}
      </div>
    );
  }

  const renderList = (items: QuestionSummary[], showMarkDone: boolean, emptyText: string) =>
    items.length === 0 ? (
      <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500 dark:bg-slate-800/40">
        {emptyText}
      </p>
    ) : (
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {items.map((q) => (
          <div key={q._id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            <div>
              <Link
                to={`/questions/${q._id}`}
                className="font-semibold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
              >
                {q.title}
              </Link>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{q.topic}</span>
                <span>·</span>
                <span>{q.pattern}</span>
                {q.nextRevisionAt && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarClock className="h-3 w-3" />
                      {new Date(q.nextRevisionAt).toLocaleDateString()}
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <DifficultyBadge difficulty={q.difficulty} />
              <SourceBadge source={q.source} />
              <StatusBadge status={q.status} />
              {showMarkDone && (
                <button
                  type="button"
                  onClick={() => handleMarkReviewed(q._id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Reviewed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Revision Reminders</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Spaced repetition schedule (3 → 7 → 14 → 30 days) so interview patterns stay sharp.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
          <div className="text-xs font-semibold uppercase text-rose-700 dark:text-rose-300">Needs Revision</div>
          <div className="mt-1 text-3xl font-extrabold text-rose-900 dark:text-rose-200">
            {data.counts.needsRevision}
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
          <div className="text-xs font-semibold uppercase text-amber-700 dark:text-amber-300">Scheduled Due Today</div>
          <div className="mt-1 text-3xl font-extrabold text-amber-900 dark:text-amber-200">
            {data.counts.dueScheduled}
          </div>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/20">
          <div className="text-xs font-semibold uppercase text-indigo-700 dark:text-indigo-300">Upcoming</div>
          <div className="mt-1 text-3xl font-extrabold text-indigo-900 dark:text-indigo-200">
            {data.counts.upcoming}
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 text-base font-bold">
          <RefreshCw className="h-4 w-4 text-rose-500" />
          Flagged as Needs Revision
        </h2>
        {renderList(data.needsRevision, true, 'Nothing flagged as Needs Revision right now.')}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-bold">Spaced-Repetition Due Today</h2>
        {renderList(data.dueScheduled, true, 'All caught up! No scheduled revisions are overdue.')}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-bold">Upcoming Revision Queue</h2>
        {renderList(data.upcoming, false, 'Solve questions to populate your upcoming revision queue.')}
      </section>
    </div>
  );
}
