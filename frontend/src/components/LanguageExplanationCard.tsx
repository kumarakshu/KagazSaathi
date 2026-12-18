import { useState } from 'react';
import { Check, Copy, Languages } from 'lucide-react';
import type { DocumentAnalysis } from '../types/document';

interface LanguageExplanationCardProps {
  explanations: DocumentAnalysis['explanations'];
  onNotify: (message: string) => void;
}

type LangTab = 'hindi' | 'hinglish' | 'english';

const TABS: Array<{ id: LangTab; label: string; badge: string }> = [
  { id: 'hindi', label: 'Simple Hindi', badge: 'हिंदी' },
  { id: 'hinglish', label: 'Hinglish', badge: 'Easy Mix' },
  { id: 'english', label: 'Plain English', badge: 'Clear' },
];

export function LanguageExplanationCard({
  explanations,
  onNotify,
}: LanguageExplanationCardProps) {
  const [activeTab, setActiveTab] = useState<LangTab>('hindi');
  const [copied, setCopied] = useState(false);

  const activeText = explanations[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      onNotify(
        `Copied ${TABS.find((t) => t.id === activeTab)?.label ?? ''} explanation`
      );
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Unable to copy automatically — please select and copy text.');
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-[#0E1525]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white dark:bg-blue-600">
            <Languages className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Simple Language Explanation
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Jargon-free breakdown in Hindi, Hinglish, and Plain English
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Explanation language"
        className="mb-4 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-900"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                isActive
                  ? 'bg-white text-blue-800 shadow-xs dark:bg-[#162038] dark:text-blue-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                    : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-5 dark:border-blue-500/20 dark:bg-[#11192D]">
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800 sm:text-[15px] dark:text-slate-200">
          {activeText}
        </p>
      </div>
    </section>
  );
}
