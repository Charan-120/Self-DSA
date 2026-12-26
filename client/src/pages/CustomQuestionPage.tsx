import { ArrowLeft, Plus, Save, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import {
  CodeLanguage,
  DSA_TOPICS,
  Difficulty,
  Example,
  LANGUAGE_LABELS,
  QuestionSource,
  SolutionApproach,
} from '../types';

const emptyApproach = (): SolutionApproach => ({
  approach: '',
  explanation: '',
  timeComplexity: '',
  spaceComplexity: '',
  code: { cpp: '', java: '', python: '' },
});

const LANGS: CodeLanguage[] = ['cpp', 'java', 'python'];

export function CustomQuestionPage() {
  const { id } = useParams<{ id?: string }>();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState<string>('Arrays');
  const [pattern, setPattern] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [source, setSource] = useState<QuestionSource>('Custom');
  const [sourceUrl, setSourceUrl] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [constraintsText, setConstraintsText] = useState('');
  const [examples, setExamples] = useState<Example[]>([{ input: '', output: '', explanation: '' }]);
  const [bruteForce, setBruteForce] = useState<SolutionApproach>(emptyApproach());
  const [optimized, setOptimized] = useState<SolutionApproach>(emptyApproach());
  const [bfLang, setBfLang] = useState<CodeLanguage>('cpp');
  const [optLang, setOptLang] = useState<CodeLanguage>('cpp');
  const [personalNotes, setPersonalNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api
      .getQuestion(id)
      .then(({ question: q }) => {
        setTitle(q.title);
        setTopic(q.topic);
        setPattern(q.pattern);
        setDifficulty(q.difficulty);
        setSource(q.source);
        setSourceUrl(q.sourceUrl ?? '');
        setProblemStatement(q.problemStatement);
        setConstraintsText((q.constraints ?? []).join('\n'));
        setExamples(q.examples.length > 0 ? q.examples : [{ input: '', output: '', explanation: '' }]);
        setBruteForce(q.bruteForce);
        setOptimized(q.optimized);
        setPersonalNotes(q.personalNotes ?? '');
      })
      .catch((err) => setError(err.message));
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    const payload = {
      title: title.trim(),
      topic,
      pattern: pattern.trim(),
      difficulty,
      source,
      sourceUrl: sourceUrl.trim(),
      problemStatement: problemStatement.trim(),
      constraints: constraintsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      examples: examples.filter((ex) => ex.input.trim() || ex.output.trim()),
      bruteForce: {
        ...bruteForce,
        approach: bruteForce.approach.trim() || 'Brute Force',
        explanation: bruteForce.explanation.trim() || 'Direct approach.',
        timeComplexity: bruteForce.timeComplexity.trim() || 'O(n^2)',
        spaceComplexity: bruteForce.spaceComplexity.trim() || 'O(1)',
      },
      optimized: {
        ...optimized,
        approach: optimized.approach.trim() || 'Optimized',
        explanation: optimized.explanation.trim() || 'Improved optimal approach.',
        timeComplexity: optimized.timeComplexity.trim() || 'O(n)',
        spaceComplexity: optimized.spaceComplexity.trim() || 'O(n)',
      },
      personalNotes,
    };

    try {
      const res = isEditing && id ? await api.updateQuestion(id, payload) : await api.createQuestion(payload);
      navigate(`/questions/${res.question._id}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-900';
  const labelCls = 'mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300';

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            to={isEditing && id ? `/questions/${id}` : '/topics'}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
            {isEditing ? 'Edit Question' : 'Add Custom DSA Question'}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Save your own interview problems with brute-force &amp; optimized C++, Java, and Python code.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-base font-bold">Problem Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelCls}>Title *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Subarray with Given Sum"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Topic *</label>
              <select value={topic} onChange={(e) => setTopic(e.target.value)} className={inputCls}>
                {DSA_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelCls}>Pattern *</label>
              <input
                required
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="e.g., Sliding Window / Prefix Sum"
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Difficulty *</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className={inputCls}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
              </select>
            </div>

            <div>
              <label className={labelCls}>Source</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as QuestionSource)}
                className={inputCls}
              >
                <option value="Custom">Custom</option>
                <option value="LeetCode">LeetCode</option>
                <option value="GeeksforGeeks">GeeksforGeeks</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelCls}>Problem URL (optional)</label>
              <input
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://leetcode.com/problems/..."
                className={inputCls}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelCls}>Problem Statement *</label>
              <textarea
                required
                rows={4}
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="Describe the complete problem statement..."
                className={inputCls}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelCls}>Constraints (one per line)</label>
              <textarea
                rows={3}
                value={constraintsText}
                onChange={(e) => setConstraintsText(e.target.value)}
                placeholder={'1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4'}
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
          </div>

          {/* Examples */}
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Examples</span>
              <button
                type="button"
                onClick={() => setExamples((prev) => [...prev, { input: '', output: '', explanation: '' }])}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
              >
                <Plus className="h-3.5 w-3.5" /> Add Example
              </button>
            </div>
            <div className="space-y-3">
              {examples.map((ex, idx) => (
                <div key={idx} className="grid gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800 sm:grid-cols-2">
                  <input
                    value={ex.input}
                    onChange={(e) =>
                      setExamples((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, input: e.target.value } : item))
                      )
                    }
                    placeholder="Input: nums = [1, 2, 3]"
                    className={`${inputCls} font-mono text-xs`}
                  />
                  <div className="flex gap-2">
                    <input
                      value={ex.output}
                      onChange={(e) =>
                        setExamples((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, output: e.target.value } : item))
                        )
                      }
                      placeholder="Output: 6"
                      className={`${inputCls} font-mono text-xs`}
                    />
                    {examples.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setExamples((prev) => prev.filter((_, i) => i !== idx))}
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <input
                    value={ex.explanation ?? ''}
                    onChange={(e) =>
                      setExamples((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, explanation: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Explanation (optional)"
                    className={`${inputCls} sm:col-span-2`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brute Force */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-base font-bold text-amber-700 dark:text-amber-400">
            Brute-Force Solution
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls}>Approach Name</label>
              <input
                value={bruteForce.approach}
                onChange={(e) => setBruteForce((p) => ({ ...p, approach: e.target.value }))}
                placeholder="Nested Loops"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Time Complexity</label>
              <input
                value={bruteForce.timeComplexity}
                onChange={(e) => setBruteForce((p) => ({ ...p, timeComplexity: e.target.value }))}
                placeholder="O(n^2)"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className={labelCls}>Space Complexity</label>
              <input
                value={bruteForce.spaceComplexity}
                onChange={(e) => setBruteForce((p) => ({ ...p, spaceComplexity: e.target.value }))}
                placeholder="O(1)"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div className="sm:col-span-3">
              <label className={labelCls}>Simple Explanation</label>
              <textarea
                rows={2}
                value={bruteForce.explanation}
                onChange={(e) => setBruteForce((p) => ({ ...p, explanation: e.target.value }))}
                placeholder="Explain the brute-force intuition..."
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className={labelCls}>Code ({LANGUAGE_LABELS[bfLang]})</span>
                <div className="flex gap-1">
                  {LANGS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setBfLang(l)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        bfLang === l
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {LANGUAGE_LABELS[l]}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={6}
                value={bruteForce.code[bfLang]}
                onChange={(e) =>
                  setBruteForce((p) => ({ ...p, code: { ...p.code, [bfLang]: e.target.value } }))
                }
                placeholder={`Paste ${LANGUAGE_LABELS[bfLang]} brute-force code...`}
                className="code-font w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs leading-6 text-slate-100 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Optimized */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-base font-bold text-emerald-700 dark:text-emerald-400">
            Optimized Solution
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls}>Approach Name</label>
              <input
                value={optimized.approach}
                onChange={(e) => setOptimized((p) => ({ ...p, approach: e.target.value }))}
                placeholder="HashMap Lookup"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Time Complexity</label>
              <input
                value={optimized.timeComplexity}
                onChange={(e) => setOptimized((p) => ({ ...p, timeComplexity: e.target.value }))}
                placeholder="O(n)"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className={labelCls}>Space Complexity</label>
              <input
                value={optimized.spaceComplexity}
                onChange={(e) => setOptimized((p) => ({ ...p, spaceComplexity: e.target.value }))}
                placeholder="O(n)"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div className="sm:col-span-3">
              <label className={labelCls}>Simple Explanation</label>
              <textarea
                rows={2}
                value={optimized.explanation}
                onChange={(e) => setOptimized((p) => ({ ...p, explanation: e.target.value }))}
                placeholder="Explain why this pattern improves complexity..."
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className={labelCls}>Code ({LANGUAGE_LABELS[optLang]})</span>
                <div className="flex gap-1">
                  {LANGS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setOptLang(l)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        optLang === l
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {LANGUAGE_LABELS[l]}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={6}
                value={optimized.code[optLang]}
                onChange={(e) =>
                  setOptimized((p) => ({ ...p, code: { ...p.code, [optLang]: e.target.value } }))
                }
                placeholder={`Paste ${LANGUAGE_LABELS[optLang]} optimized code...`}
                className="code-font w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs leading-6 text-slate-100 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <label className={labelCls}>Personal Notes (optional)</label>
          <textarea
            rows={3}
            value={personalNotes}
            onChange={(e) => setPersonalNotes(e.target.value)}
            placeholder="Edge cases, hints, or key pattern observations..."
            className={inputCls}
          />
        </div>

        <div className="flex justify-end gap-3">
          <Link
            to={isEditing && id ? `/questions/${id}` : '/topics'}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : isEditing ? 'Update Question' : 'Save Question'}
          </button>
        </div>
      </form>
    </div>
  );
}
