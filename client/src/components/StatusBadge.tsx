import { Difficulty, QuestionSource, QuestionStatus } from '../types';

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const cls =
    difficulty === 'Easy'
      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70'
      : 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${cls}`}>
      {difficulty}
    </span>
  );
}

export function StatusBadge({ status }: { status: QuestionStatus }) {
  const map: Record<QuestionStatus, string> = {
    Solved:
      'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70',
    Attempted:
      'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800/70',
    'Needs Revision':
      'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800/70',
    Unsolved:
      'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${map[status]}`}>
      {status}
    </span>
  );
}

export function SourceBadge({ source }: { source: QuestionSource }) {
  const map: Record<QuestionSource, string> = {
    LeetCode: 'bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300',
    GeeksforGeeks: 'bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300',
    Custom: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  };
  const short = source === 'GeeksforGeeks' ? 'GFG' : source;
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${map[source]}`}>
      {short}
    </span>
  );
}
