import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { CodeLanguage, LANGUAGE_LABELS } from '../types';

interface CodeBlockProps {
  code: Record<CodeLanguage, string>;
  language: CodeLanguage;
  onLanguageChange: (lang: CodeLanguage) => void;
  title?: string;
}

const LANGUAGES: CodeLanguage[] = ['cpp', 'java', 'python'];

export function CodeBlock({ code, language, onLanguageChange, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const currentCode = code[language]?.trim() || `// No ${LANGUAGE_LABELS[language]} code provided yet.`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          {title && <span className="mr-2 text-xs font-medium text-slate-400">{title}</span>}
          <div className="flex rounded-lg bg-slate-800 p-0.5">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  language === lang
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="text-[13px] leading-6 text-slate-100">
          <code>{currentCode}</code>
        </pre>
      </div>
    </div>
  );
}
