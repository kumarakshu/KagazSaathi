import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Loader2,
  Mail,
  Sparkles,
} from 'lucide-react';
import { generateReply } from '../services/api';
import type { DocumentAnalysis, ReplyResponse } from '../types/document';

interface ReplyGeneratorCardProps {
  analysis: DocumentAnalysis;
  onNotify: (message: string) => void;
}

const PRESET_GOALS = [
  'Acknowledge receipt and ask for official confirmation',
  'Request a 15-day extension to submit documents',
  'Dispute an incorrect amount or ask for itemized breakdown',
  'Request official verification via department portal/email',
];

export function ReplyGeneratorCard({
  analysis,
  onNotify,
}: ReplyGeneratorCardProps) {
  const [language, setLanguage] = useState<'english' | 'hindi' | 'hinglish'>(
    'english'
  );
  const [tone, setTone] = useState<'formal' | 'polite' | 'firm'>('formal');
  const [userGoal, setUserGoal] = useState(PRESET_GOALS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [replyMeta, setReplyMeta] = useState<Pick<
    ReplyResponse,
    'tips' | 'preSendWarning'
  > | null>(null);
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (userGoal.trim().length < 3) {
      setError('Please describe what you want your reply to say.');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await generateReply({
        analysis,
        language,
        tone,
        userGoal: userGoal.trim(),
      });
      setDraftSubject(result.subject);
      setDraftBody(result.body);
      setReplyMeta({
        tips: result.tips,
        preSendWarning: result.preSendWarning,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not generate reply right now.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!draftBody) return;
    try {
      await navigator.clipboard.writeText(
        `Subject: ${draftSubject}\n\n${draftBody}`
      );
      setCopied(true);
      onNotify('Reply draft copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Unable to copy automatically — please copy from the editor.');
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-[#0E1525]">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
          <Mail className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            AI Reply Generator
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Draft and customize a safe response based on this document
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Quick Reply Presets
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_GOALS.map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => setUserGoal(goal)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                  userGoal === goal
                    ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/40'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="reply-goal"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Your Objective
          </label>
          <textarea
            id="reply-goal"
            rows={2}
            value={userGoal}
            onChange={(e) => setUserGoal(e.target.value)}
            placeholder="e.g., Requesting time until next month to submit KYC update..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-500/20"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reply-lang"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Language
            </label>
            <select
              id="reply-lang"
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value as 'english' | 'hindi' | 'hinglish')
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-500"
            >
              <option value="english">Formal English</option>
              <option value="hindi">Formal Hindi (हिंदी)</option>
              <option value="hinglish">Polite Hinglish</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="reply-tone"
              className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Tone
            </label>
            <select
              id="reply-tone"
              value={tone}
              onChange={(e) =>
                setTone(e.target.value as 'formal' | 'polite' | 'firm')
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-500"
            >
              <option value="formal">Formal &amp; Official</option>
              <option value="polite">Polite Request</option>
              <option value="firm">Firm &amp; Assertive</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          disabled={isLoading}
          onClick={() => void handleGenerate()}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-800 active:scale-[0.99] disabled:bg-blue-400 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Drafting Reply...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Reply Draft
            </>
          )}
        </button>

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-500/30 dark:bg-red-950/30 dark:text-red-300">
            {error}
          </p>
        )}

        {replyMeta && (
          <div className="animate-fade-up space-y-3 rounded-xl border border-blue-100 bg-blue-50/40 p-4 dark:border-blue-500/20 dark:bg-[#11192D]">
            {replyMeta.preSendWarning && (
              <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <p>{replyMeta.preSendWarning}</p>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wide text-blue-800 dark:text-blue-300">
                Editable Draft
              </span>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Draft
                  </>
                )}
              </button>
            </div>

            <div>
              <label
                htmlFor="draft-subject"
                className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                Subject
              </label>
              <input
                id="draft-subject"
                type="text"
                value={draftSubject}
                onChange={(e) => setDraftSubject(e.target.value)}
                className="w-full rounded-lg border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="draft-body"
                className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                Message Body (edit before copying)
              </label>
              <textarea
                id="draft-body"
                rows={7}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                className="w-full rounded-lg border border-blue-100 bg-white p-3 text-xs leading-relaxed text-slate-800 outline-none focus:border-blue-500 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              />
            </div>

            {replyMeta.tips.length > 0 && (
              <div>
                <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                  Pre-Send Checklist:
                </p>
                <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-300">
                  {replyMeta.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
