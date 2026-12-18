import {
  ArrowLeft,
  Clock,
  FileCheck2,
  FlaskConical,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from 'lucide-react';
import type { AnalyzeResponse } from '../types/document';
import { ActionPlanCard } from './ActionPlanCard';
import { AskDocumentChat } from './AskDocumentChat';
import { DocumentSummaryCard } from './DocumentSummaryCard';
import { FraudWarningCard } from './FraudWarningCard';
import { LanguageExplanationCard } from './LanguageExplanationCard';
import { ReplyGeneratorCard } from './ReplyGeneratorCard';

interface AnalysisDashboardProps {
  data: AnalyzeResponse;
  fileName: string;
  onReset: () => void;
  onNotify: (message: string) => void;
}

export function AnalysisDashboard({
  data,
  fileName,
  onReset,
  onNotify,
}: AnalysisDashboardProps) {
  const { analysis, meta } = data;
  const isSample = analysis.understanding.isSampleDocument;
  const category = isSample
    ? 'sample_document'
    : analysis.fraudAnalysis.assessmentCategory;

  const badgeLabel =
    category === 'sample_document'
      ? 'Sample / Demo'
      : category === 'suspicious_indicators'
        ? 'Suspicious Signals'
        : category === 'needs_verification'
          ? 'Needs Verification'
          : 'No Obvious Warnings';

  return (
    <div className="animate-fade-up space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-white shadow-sm dark:border-slate-800 dark:bg-[#0E1525]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-white">
                <FileCheck2 className="h-3.5 w-3.5 text-blue-300" />
                {fileName}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                {Math.max(1, Math.round(meta.sizeBytes / 1024))} KB
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-white">
                {category === 'sample_document' ? (
                  <FlaskConical className="h-3.5 w-3.5 text-indigo-300" />
                ) : category === 'suspicious_indicators' ? (
                  <ShieldAlert className="h-3.5 w-3.5 text-red-300" />
                ) : category === 'needs_verification' ? (
                  <ShieldQuestion className="h-3.5 w-3.5 text-amber-300" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                )}
                {badgeLabel}
              </span>
            </div>

            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {analysis.understanding.documentType}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
              {analysis.explanations.oneLineSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-blue-500 active:scale-[0.98] md:self-center"
          >
            <ArrowLeft className="h-4 w-4" />
            Analyze Another Document
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <LanguageExplanationCard
            explanations={analysis.explanations}
            onNotify={onNotify}
          />
          <DocumentSummaryCard understanding={analysis.understanding} />
          <ActionPlanCard
            actionPlan={analysis.actionPlan}
            isSampleDocument={isSample}
          />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <FraudWarningCard
            fraudAnalysis={analysis.fraudAnalysis}
            isSampleDocument={isSample}
          />
          <AskDocumentChat analysis={analysis} />
          <ReplyGeneratorCard analysis={analysis} onNotify={onNotify} />
        </div>
      </div>
    </div>
  );
}
