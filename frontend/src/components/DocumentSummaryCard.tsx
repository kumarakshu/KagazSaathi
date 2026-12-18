import {
  Building2,
  CalendarClock,
  FileBadge,
  FlaskConical,
  Hash,
  IndianRupee,
  User,
} from 'lucide-react';
import type { DocumentAnalysis } from '../types/document';

interface DocumentSummaryCardProps {
  understanding: DocumentAnalysis['understanding'];
}

const CATEGORY_LABELS: Record<DocumentAnalysis['understanding']['category'], string> = {
  government_notice: 'Government Notice',
  banking_finance: 'Banking & Finance',
  tax_compliance: 'Tax & Compliance',
  utility_bill: 'Utility Bill',
  legal_court: 'Legal / Court',
  employment_education: 'Employment & Education',
  insurance_medical: 'Insurance & Medical',
  other: 'Official Document',
};

export function DocumentSummaryCard({ understanding }: DocumentSummaryCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <FileBadge className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Document Overview</h3>
            <p className="text-xs text-slate-500">
              Structured entities, dates, and amounts extracted directly from the file
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {understanding.isSampleDocument && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 ring-1 ring-indigo-200">
              <FlaskConical className="h-3.5 w-3.5" />
              Sample / Demo Document
            </span>
          )}
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800 ring-1 ring-blue-200">
            {CATEGORY_LABELS[understanding.category]}
          </span>
        </div>
      </div>

      {understanding.isSampleDocument && (
        <div className="mb-5 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
          <div className="flex items-start gap-2.5">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-indigo-950">
                Sample / Testing Document Detected — Not a Real Obligation
              </p>
              <p className="text-xs leading-relaxed text-indigo-900">
                {understanding.sampleExplanation ||
                  'This document contains explicit sample/demo indicators and is not a genuine payable demand.'}
              </p>
              {understanding.sampleIndicators.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {understanding.sampleIndicators.map((marker, idx) => (
                    <span
                      key={`${marker}-${idx}`}
                      className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-800 ring-1 ring-indigo-200"
                    >
                      Marker: {marker}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Document Title
          </p>
          <p className="mt-1 text-sm font-bold text-slate-900">
            {understanding.documentType}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <Building2 className="h-3.5 w-3.5" />
            Issuing Organization
          </p>
          <p className="mt-1 text-sm font-bold text-slate-900">
            {understanding.sender}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <User className="h-3.5 w-3.5" />
            Recipient
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            {understanding.recipient}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Purpose
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-800">
            {understanding.purpose}
          </p>
        </div>
      </div>

      {understanding.referenceNumbers.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <Hash className="h-3.5 w-3.5 text-blue-700" />
            Reference Numbers
          </p>
          <div className="flex flex-wrap gap-2">
            {understanding.referenceNumbers.map((ref, idx) => (
              <span
                key={`${ref}-${idx}`}
                className="rounded-lg border border-blue-100 bg-blue-50/70 px-2.5 py-1 font-mono text-xs font-medium text-blue-900"
              >
                {ref}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
            <CalendarClock className="h-4 w-4 text-blue-700" />
            Important Dates
          </p>
          {understanding.keyDates.length === 0 ? (
            <p className="text-xs text-slate-500">No specific dates found.</p>
          ) : (
            <ul className="space-y-2.5">
              {understanding.keyDates.map((d, idx) => (
                <li
                  key={`${d.label}-${idx}`}
                  className="flex items-start justify-between gap-2 text-xs"
                >
                  <span className="text-slate-600">{d.label}</span>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {d.isSampleValue && (
                      <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                        Sample
                      </span>
                    )}
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-semibold ${
                        d.isDeadline && !d.isSampleValue
                          ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {d.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
            <IndianRupee className="h-4 w-4 text-blue-700" />
            Important Amounts
          </p>
          {understanding.amounts.length === 0 ? (
            <p className="text-xs text-slate-500">No monetary amounts mentioned.</p>
          ) : (
            <ul className="space-y-2.5">
              {understanding.amounts.map((amt, idx) => (
                <li key={`${amt.label}-${idx}`} className="text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-700">{amt.label}</span>
                    <div className="flex items-center gap-1.5">
                      {amt.isSampleValue && (
                        <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                          Sample
                        </span>
                      )}
                      <span className="font-bold text-blue-800">{amt.amount}</span>
                    </div>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{amt.context}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
