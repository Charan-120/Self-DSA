import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Pencil,
  Save,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, formatDuration } from '../api/client';
import { CodeBlock } from '../components/CodeBlock';
import { CodeEditor } from '../components/CodeEditor';
import { PracticeTimer } from '../components/PracticeTimer';
import { DifficultyBadge, SourceBadge, StatusBadge } from '../components/StatusBadge';
import { CodeLanguage, QuestionDetail, QuestionStatus } from '../types';

const STATUS_OPTIONS: QuestionStatus[] = ['Unsolved', 'Attempted', 'Solved', 'Needs Revision'];

export function QuestionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [question, setQuestion] = useState<QuestionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [approachTab, setApproachTab] = useState<'bruteForce' | 'optimized' | 'compare'>('optimized');
  const [language, setLanguage] = useState<CodeLanguage>('cpp');
  const [editorLang, setEditorLang] = useState<CodeLanguage>('cpp');
  const [userCode, setUserCode] = useState<Record<CodeLanguage, string>>({
    cpp: '',
    java: '',
    python: '',
  });
  const [savedCode, setSavedCode] = useState<Record<CodeLanguage, string>>({
    cpp: '',
    java: '',
    python: '',
  });
  const [notes, setNotes] = useState('');
  const [savedNotes, setSavedNotes] = useState('');
  const [savingCode, setSavingCode] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2200);
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api
      .getQuestion(id)
      .then(({ question: q }) => {
        setQuestion(q);
        setLanguage(q.preferredLanguage || 'cpp');
        setEditorLang(q.preferredLanguage || 'cpp');
        const initialCode = {
          cpp: q.userCode?.cpp ?? '',
          java: q.userCode?.java ?? '',
          python: q.userCode?.python ?? '',
        };
        setUserCode(initialCode);
        setSavedCode(initialCode);
        setNotes(q.personalNotes ?? '');
        setSavedNotes(q.personalNotes ?? '');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusChange = async (status: QuestionStatus) => {
    if (!question) return;
    const { question: updated } = await api.updateQuestionProgress(question._id, { status });
    setQuestion(updated);
    showToast(`Marked as "${status}"`);
  };

  const handleSaveCode = async () => {
    if (!question) return;
    setSavingCode(true);
    try {
      const { question: updated } = await api.updateQuestionProgress(question._id, {
        userCode,
        preferredLanguage: editorLang,
      });
      setQuestion(updated);
      setSavedCode({ ...userCode });
      showToast('Personal code saved to database');
    } finally {
      setSavingCode(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!question) return;
    setSavingNotes(true);
    try {
      const { question: updated } = await api.updateQuestionProgress(question._id, {
        personalNotes: notes,
      });
      setQuestion(updated);
      setSavedNotes(notes);
      showToast('Personal notes saved');
    } finally {
      setSavingNotes(false);
    }
  };

  const handleLogTime = async (seconds: number) => {
    if (!question) return;
    const { question: updated } = await api.updateQuestionProgress(question._id, {
      addTimeSpentSec: seconds,
    });
    setQuestion(updated);
    showToast(`Logged ${formatDuration(seconds)} of practice`);
  };

  const handleDelete = async () => {
    if (!question) return;
    if (!window.confirm(`Delete "${question.title}" permanently?`)) return;
    await api.deleteQuestion(question._id);
    navigate('/topics');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
        {error || 'Question not found.'}
      </div>
    );
  }

  const renderInlineCode = (text: string) =>
    text.split(/(`[^`]+`)/g).map((part, i) =>
      part.startsWith('`') && part.endsWith('`') ? (
        <code key={i}>{part.slice(1, -1)}</code>
      ) : (
        <span key={i}>{part}</span>
      )
    );

  const codeDirty = userCode[editorLang] !== savedCode[editorLang];
  const notesDirty = notes !== savedNotes;

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:bg-indigo-600">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-white" />
          {toast}
        </div>
      )}

      {/* Top Back + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/topics?topic=${encodeURIComponent(question.topic)}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {question.topic}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <PracticeTimer compact onLogTime={handleLogTime} />
          {question.sourceUrl && (
            <a
              href={question.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Open on {question.source}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            to={`/questions/${question._id}/edit`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Link>
          {question.isCustom && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Title & Meta */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <DifficultyBadge difficulty={question.difficulty} />
              <SourceBadge source={question.source} />
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {question.topic}
              </span>
              <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                Pattern: {question.pattern}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {question.title}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                Time spent: {formatDuration(question.totalTimeSpentSec)}
              </span>
              {question.nextRevisionAt && (
                <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                  <Calendar className="h-3.5 w-3.5" />
                  Next revision: {new Date(question.nextRevisionAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>

          {/* Status Selector */}
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <StatusBadge status={question.status} />
            <div className="flex flex-wrap gap-1.5">
              {STATUS_OPTIONS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleStatusChange(st)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    question.status === st
                      ? 'bg-slate-900 text-white dark:bg-indigo-600'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Problem Statement */}
        <div className="prose-dsa mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">Problem Statement</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-200">
            {renderInlineCode(question.problemStatement)}
          </p>

          {question.examples.length > 0 && (
            <div className="mt-5 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">Examples</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {question.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="font-semibold text-slate-500">Example {idx + 1}</div>
                    <div className="mt-1.5 font-mono text-slate-800 dark:text-slate-100">
                      <span className="font-bold">Input:</span> {ex.input}
                    </div>
                    <div className="mt-1 font-mono text-emerald-700 dark:text-emerald-300">
                      <span className="font-bold">Output:</span> {ex.output}
                    </div>
                    {ex.explanation && (
                      <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                        <span className="font-semibold">Explanation:</span> {ex.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {question.constraints.length > 0 && (
            <div className="mt-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">Constraints</h3>
              <ul className="mt-2 list-inside list-disc space-y-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                {question.constraints.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Approaches Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Solutions &amp; Complexity Analysis</h2>
          <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setApproachTab('bruteForce')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                approachTab === 'bruteForce'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Brute Force
            </button>
            <button
              type="button"
              onClick={() => setApproachTab('optimized')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                approachTab === 'optimized'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Zap className="h-3.5 w-3.5 text-emerald-500" />
              Optimized
            </button>
            <button
              type="button"
              onClick={() => setApproachTab('compare')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                approachTab === 'compare'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Compare Both
            </button>
          </div>
        </div>

        <div className={`mt-5 grid gap-5 ${approachTab === 'compare' ? 'xl:grid-cols-2' : ''}`}>
          {(approachTab === 'bruteForce' || approachTab === 'compare') && (
            <div className="space-y-4">
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-amber-900 dark:text-amber-200">
                    Brute Force — {question.bruteForce.approach}
                  </span>
                  <div className="flex gap-2 font-mono text-xs">
                    <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-amber-800 shadow-sm dark:bg-slate-900 dark:text-amber-300">
                      Time: {question.bruteForce.timeComplexity}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                      Space: {question.bruteForce.spaceComplexity}
                    </span>
                  </div>
                </div>
                <p className="prose-dsa mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">
                  {renderInlineCode(question.bruteForce.explanation)}
                </p>
              </div>
              <CodeBlock
                title="Brute Force"
                code={question.bruteForce.code}
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
          )}

          {(approachTab === 'optimized' || approachTab === 'compare') && (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    Optimized — {question.optimized.approach}
                  </span>
                  <div className="flex gap-2 font-mono text-xs">
                    <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-emerald-800 shadow-sm dark:bg-slate-900 dark:text-emerald-300">
                      Time: {question.optimized.timeComplexity}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                      Space: {question.optimized.spaceComplexity}
                    </span>
                  </div>
                </div>
                <p className="prose-dsa mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">
                  {renderInlineCode(question.optimized.explanation)}
                </p>
              </div>
              <CodeBlock
                title="Optimized"
                code={question.optimized.code}
                language={language}
                onLanguageChange={setLanguage}
              />
            </div>
          )}
        </div>
      </div>

      {/* Personal Code Workspace + Notes */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">My Code Workspace</h2>
            <span className="text-xs text-slate-500">Saved per language in MongoDB</span>
          </div>
          <CodeEditor
            value={userCode[editorLang]}
            onChange={(val) => setUserCode((prev) => ({ ...prev, [editorLang]: val }))}
            language={editorLang}
            onLanguageChange={setEditorLang}
            onSave={handleSaveCode}
            onLoadTemplate={() =>
              setUserCode((prev) => ({
                ...prev,
                [editorLang]: question.optimized.code[editorLang] || '',
              }))
            }
            saving={savingCode}
            dirty={codeDirty}
          />
        </div>

        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Personal Notes</h2>
            {notesDirty && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                Unsaved
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write key takeaways, edge cases, pattern triggers, or mistakes to avoid next time..."
              className="min-h-[280px] flex-1 resize-none bg-transparent p-4 text-sm leading-6 outline-none"
            />
            <div className="flex items-center justify-end border-t border-slate-100 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
              <button
                type="button"
                onClick={handleSaveNotes}
                disabled={savingNotes}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                {savingNotes ? 'Saving...' : 'Save Notes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
