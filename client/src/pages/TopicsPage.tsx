import { Clock, PlusCircle, Search, StickyNote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, formatDuration } from '../api/client';
import { DifficultyBadge, SourceBadge, StatusBadge } from '../components/StatusBadge';
import { DSA_TOPICS, QuestionSummary } from '../types';

const STATUS_FILTERS = ['All', 'Solved', 'Attempted', 'Needs Revision', 'Unsolved'] as const;
const DIFFICULTY_FILTERS = ['All', 'Easy', 'Medium'] as const;
const SOURCE_FILTERS = ['All', 'LeetCode', 'GeeksforGeeks', 'Custom'] as const;

export function TopicsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [topic, setTopic] = useState(searchParams.get('topic') || 'All');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || 'All');
  const [status, setStatus] = useState(searchParams.get('status') || 'All');
  const [source, setSource] = useState(searchParams.get('source') || 'All');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [questions, setQuestions] = useState<QuestionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const params: Record<string, string> = {};
    if (topic !== 'All') params.topic = topic;
    if (difficulty !== 'All') params.difficulty = difficulty;
    if (status !== 'All') params.status = status;
    if (source !== 'All') params.source = source;
    if (search.trim()) params.search = search.trim();
    setSearchParams(params, { replace: true });

    const timeout = window.setTimeout(() => {
      setLoading(true);
      api
        .getQuestions({ topic, difficulty, status, source, search })
        .then((res) => {
          setQuestions(res.questions);
          setError('');
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, 150);

    return () => window.clearTimeout(timeout);
  }, [topic, difficulty, status, source, search, setSearchParams]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Topics &amp; Question Bank</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Master {questions.length} Easy &amp; Medium interview problems across 16 essential DSA patterns.
          </p>
        </div>
        <Link
          to="/questions/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          <PlusCircle className="h-4 w-4" />
          Add Custom Question
        </Link>
      </div>

      {/* Topic Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', ...DSA_TOPICS].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              topic === t
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, pattern, or topic..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-900"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 md:col-span-7 md:justify-end">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800"
          >
            {DIFFICULTY_FILTERS.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All Difficulties' : d}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800"
          >
            {STATUS_FILTERS.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Statuses' : s}
              </option>
            ))}
          </select>

          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800"
          >
            {SOURCE_FILTERS.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Sources' : s}
              </option>
            ))}
          </select>

          {(topic !== 'All' || difficulty !== 'All' || status !== 'All' || source !== 'All' || search) && (
            <button
              type="button"
              onClick={() => {
                setTopic('All');
                setDifficulty('All');
                setStatus('All');
                setSource('All');
                setSearch('');
              }}
              className="rounded-xl px-2.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {error ? (
          <div className="p-6 text-sm text-rose-600">{error}</div>
        ) : loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-12 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : questions.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              No questions match your filters.
            </p>
            <p className="mt-1 text-xs text-slate-500">Try clearing a filter or add your own custom problem.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3">Question</th>
                  <th className="px-4 py-3">Topic &amp; Pattern</th>
                  <th className="px-4 py-3">Difficulty</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Complexity</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {questions.map((q) => (
                  <tr
                    key={q._id}
                    className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-3.5">
                      <Link
                        to={`/questions/${q._id}`}
                        className="font-semibold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                      >
                        {q.title}
                      </Link>
                      <div className="mt-0.5 flex items-center gap-3 text-[11px] text-slate-500">
                        {q.totalTimeSpentSec > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDuration(q.totalTimeSpentSec)}
                          </span>
                        )}
                        {q.personalNotes?.trim() && (
                          <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                            <StickyNote className="h-3 w-3" />
                            Notes saved
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-slate-700 dark:text-slate-200">{q.topic}</div>
                      <div className="text-xs text-slate-500">{q.pattern}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <DifficultyBadge difficulty={q.difficulty} />
                    </td>
                    <td className="px-4 py-3.5">
                      <SourceBadge source={q.source} />
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                      {q.optimized?.timeComplexity} / {q.optimized?.spaceComplexity}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={q.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
