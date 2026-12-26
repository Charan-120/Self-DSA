import { RotateCcw, Save } from 'lucide-react';
import { KeyboardEvent } from 'react';
import { CodeLanguage, LANGUAGE_LABELS } from '../types';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: CodeLanguage;
  onLanguageChange: (lang: CodeLanguage) => void;
  onSave: () => void;
  onLoadTemplate?: () => void;
  saving?: boolean;
  dirty?: boolean;
}

const LANGUAGES: CodeLanguage[] = ['cpp', 'java', 'python'];

export function CodeEditor({
  value,
  onChange,
  language,
  onLanguageChange,
  onSave,
  onLoadTemplate,
  saving,
  dirty,
}: CodeEditorProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const indent = '    ';
      const next = value.substring(0, start) + indent + value.substring(end);
      onChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + indent.length;
      });
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      onSave();
    }
  };

  const lineCount = Math.max(12, value.split('\n').length);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-slate-800 p-0.5">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  language === lang ? 'bg-indigo-500 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            ))}
          </div>
          {dirty && (
            <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-medium text-amber-300">
              Unsaved changes
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {onLoadTemplate && (
            <button
              type="button"
              onClick={onLoadTemplate}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Copy Optimized
            </button>
          )}
          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Saving...' : 'Save Code'}
          </button>
        </div>
      </div>

      <div className="relative flex max-h-[420px] overflow-auto">
        <div className="select-none border-r border-slate-800 bg-slate-900/70 px-3 py-3 text-right font-mono text-[13px] leading-6 text-slate-500">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          placeholder={`// Write your ${LANGUAGE_LABELS[language]} solution here...\n// Press Ctrl+S to save to MongoDB.`}
          className="code-font min-h-[288px] w-full resize-none bg-transparent p-3 text-[13px] leading-6 text-slate-100 placeholder-slate-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
