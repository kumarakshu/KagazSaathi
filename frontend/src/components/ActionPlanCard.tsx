import { useState } from 'react';
import {
  CalendarClock,
  CheckSquare,
  ClipboardList,
  FlaskConical,
  Square,
} from 'lucide-react';
import type { DocumentAnalysis } from '../types/document';

interface ActionPlanCardProps {
  actionPlan: DocumentAnalysis['actionPlan'];
  isSampleDocument: boolean;
}

const PRIORITY_STYLES = {
  urgent:
    'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30',
  normal:
    'bg-blue-50 text-blue-800 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30',
  informational:
    'bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/30',
};

const PRIORITY_LABELS = {
  urgent: 'Urgent Priority',
  normal: 'Standard Priority',
  informational: 'Informational / Practice',
};

const URGENCY_STYLES = {
  immediate:
    'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30',
  soon: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30',
  optional:
    'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
};

export function ActionPlanCard({
  actionPlan,
  isSampleDocument,
}: ActionPlanCardProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleStep = (stepNum: number) => {
    setCheckedSteps((prev) => ({ ...prev, [stepNum]: !prev[stepNum] }));
  };

  const totalItems =
    actionPlan.requiredDocuments.length + actionPlan.nextSteps.length;
  const completedCount =
    Object.values(checkedDocs).filter(Boolean).length +
    Object.values(checkedSteps).filter(Boolean).length;
  const completionPct =
    totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-[#0E1525]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Smart Action Plan
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Deadlines, required documents, and interactive completion checklist
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            PRIORITY_STYLES[actionPlan.priority]
          }`}
        >
          {PRIORITY_LABELS[actionPlan.priority]}
        </span>
      </div>

      {(isSampleDocument || actionPlan.sampleNoticeWarning) && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs text-indigo-950 dark:border-indigo-500/30 dark:bg-indigo-950/30 dark:text-indigo-200">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" />
          <div>
            <p className="font-bold">Sample Document — No Real Payment Required</p>
            <p className="mt-0.5 leading-relaxed text-indigo-900 dark:text-indigo-300">
              {actionPlan.sampleNoticeWarning ||
                'Deadlines and amounts below are from a sample/demo document. Do not send real money or personal IDs.'}
            </p>
          </div>
        </div>
      )}

      {totalItems > 0 && (
        <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Checklist Progress
            </span>
            <span className="font-bold text-blue-700 dark:text-blue-400">
              {completedCount} of {totalItems} completed ({completionPct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-300 dark:bg-blue-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      )}

      {actionPlan.deadlines.length > 0 && (
        <div className="mb-5">
          <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            <CalendarClock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            {isSampleDocument ? 'Sample Deadlines (Non-Binding)' : 'Deadlines'}
          </h4>
          <div className="grid gap-3 sm:grid-cols-2">
            {actionPlan.deadlines.map((dl, idx) => (
              <div
                key={`${dl.date}-${idx}`}
                className={`rounded-xl border p-3.5 ${
                  dl.isSampleValue || isSampleDocument
                    ? 'border-indigo-200 bg-indigo-50/40 dark:border-indigo-500/30 dark:bg-indigo-950/25'
                    : 'border-amber-200 bg-amber-50/50 dark:border-amber-500/30 dark:bg-amber-950/20'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                      dl.isSampleValue || isSampleDocument
                        ? 'bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-200'
                        : 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                    }`}
                  >
                    {dl.date}
                  </span>
                  {(dl.isSampleValue || isSampleDocument) && (
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-500/30">
                      Sample Value
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {dl.task}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  If missed: {dl.consequenceIfMissed}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {actionPlan.requiredDocuments.length > 0 && (
        <div className="mb-5">
          <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
            Required Documents Checklist
          </h4>
          <div className="grid gap-2 sm:grid-cols-2">
            {actionPlan.requiredDocuments.map((doc, idx) => {
              const isChecked = Boolean(checkedDocs[idx]);
              return (
                <button
                  key={`${doc}-${idx}`}
                  type="button"
                  onClick={() => toggleDoc(idx)}
                  className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                    isChecked
                      ? 'border-blue-200 bg-blue-50/60 text-blue-900 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200'
                      : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-blue-500/40'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                  )}
                  <span className={isChecked ? 'line-through opacity-75' : 'font-medium'}>
                    {doc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
          Recommended Next Steps
        </h4>
        <ol className="space-y-3">
          {actionPlan.nextSteps.map((step) => {
            const done = Boolean(checkedSteps[step.stepNumber]);
            return (
              <li
                key={step.stepNumber}
                className={`flex gap-3.5 rounded-xl border p-4 transition ${
                  done
                    ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-500/30 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-slate-50/40 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <button
                  type="button"
                  aria-label={`Mark step ${step.stepNumber} as ${
                    done ? 'pending' : 'completed'
                  }`}
                  onClick={() => toggleStep(step.stepNumber)}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : 'bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                  }`}
                >
                  {done ? '✓' : step.stepNumber}
                </button>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={`text-sm font-bold ${
                        done
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {step.title}
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold capitalize ${
                        URGENCY_STYLES[step.urgency]
                      }`}
                    >
                      {step.urgency}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
