import { Pause, Play, RotateCcw, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatClock } from '../api/client';

interface PracticeTimerProps {
  label?: string;
  onLogTime: (seconds: number) => Promise<void>;
  compact?: boolean;
}

export function PracticeTimer({ label = 'Practice Timer', onLogTime, compact }: PracticeTimerProps) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleSave = async () => {
    if (elapsed <= 0 || saving) return;
    setSaving(true);
    try {
      await onLogTime(elapsed);
      setElapsed(0);
      setRunning(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900 ${
        compact ? '' : 'justify-between shadow-sm'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`h-2 w-2 rounded-full ${running ? 'animate-pulse bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}
        />
        {!compact && <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>}
        <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
          {formatClock(elapsed)}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
            running
              ? 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-900/50 dark:text-amber-200'
              : 'bg-indigo-600 text-white hover:bg-indigo-500'
          }`}
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setElapsed(0);
          }}
          title="Reset timer"
          className="inline-flex items-center rounded-lg border border-slate-200 p-1 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={elapsed === 0 || saving}
          title="Save elapsed time to database"
          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-40"
        >
          <Save className="h-3.5 w-3.5" />
          Log
        </button>
      </div>
    </div>
  );
}
