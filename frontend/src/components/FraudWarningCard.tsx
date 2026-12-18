import {
  AlertTriangle,
  FlaskConical,
  Info,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from 'lucide-react';
import type { AssessmentCategory, DocumentAnalysis } from '../types/document';

interface FraudWarningCardProps {
  fraudAnalysis: DocumentAnalysis['fraudAnalysis'];
  isSampleDocument: boolean;
}

const CATEGORY_STYLES: Record<
  AssessmentCategory,
  {
    badge: string;
    container: string;
    iconBg: string;
    label: string;
    Icon: typeof ShieldCheck;
  }
> = {
  sample_document: {
    badge:
      'bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/30',
    container:
      'border-indigo-200 bg-indigo-50/50 dark:border-indigo-500/30 dark:bg-indigo-950/30',
    iconBg:
      'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    label: 'Sample / Demo Document',
    Icon: FlaskConical,
  },
  suspicious_indicators: {
    badge:
      'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30',
    container:
      'border-red-200 bg-red-50/40 dark:border-red-500/30 dark:bg-red-950/25',
    iconBg: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300',
    label: 'Suspicious Indicators Found',
    Icon: ShieldAlert,
  },
  needs_verification: {
    badge:
      'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30',
    container:
      'border-amber-200 bg-amber-50/40 dark:border-amber-500/30 dark:bg-amber-950/25',
    iconBg:
      'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    label: 'Needs Official Verification',
    Icon: ShieldQuestion,
  },
  no_obvious_warnings: {
    badge:
      'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30',
    container:
      'border-emerald-200 bg-emerald-50/40 dark:border-emerald-500/30 dark:bg-emerald-950/25',
    iconBg:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    label: 'No Obvious Warning Signs',
    Icon: ShieldCheck,
  },
};

const SEVERITY_BADGE = {
  low: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  medium:
    'bg-amber-100 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30',
  high: 'bg-red-100 text-red-800 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30',
};

export function FraudWarningCard({
  fraudAnalysis,
  isSampleDocument,
}: FraudWarningCardProps) {
  const effectiveCategory: AssessmentCategory = isSampleDocument
    ? 'sample_document'
    : fraudAnalysis.assessmentCategory;
  const style = CATEGORY_STYLES[effectiveCategory];
  const RiskIcon = style.Icon;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-[#0E1525]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${style.iconBg}`}
          >
            <RiskIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Fraud &amp; Authenticity Analysis
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Evidence-backed risk review — never guesses without proof
            </p>
          </div>
        </div>

        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${style.badge}`}>
          {style.label}
        </span>
      </div>

      <div className={`rounded-xl border p-4 ${style.container}`}>
        <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {fraudAnalysis.summary}
        </p>
      </div>

      {fraudAnalysis.flags.length > 0 && (
        <div className="mt-4 space-y-3">
          {fraudAnalysis.flags.map((flag, idx) => (
            <div
              key={`${flag.title}-${idx}`}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  {flag.title}
                </h4>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    SEVERITY_BADGE[flag.severity]
                  }`}
                >
                  {flag.severity} risk
                </span>
              </div>

              <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Evidence from document:
                  </strong>{' '}
                  {flag.evidence}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Why it matters:
                  </strong>{' '}
                  {flag.whyItMatters}
                </p>
                <p className="rounded-lg bg-blue-50/70 px-3 py-2 text-blue-900 dark:bg-blue-500/10 dark:text-blue-200">
                  <strong className="font-semibold">Verification step:</strong>{' '}
                  {flag.verificationStep}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
        <p>{fraudAnalysis.verificationDisclaimer}</p>
      </div>
    </section>
  );
}
