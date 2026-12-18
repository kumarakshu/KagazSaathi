import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  Loader2,
  MessageSquareText,
  Send,
  ShieldAlert,
  User,
} from 'lucide-react';
import { askDocument } from '../services/api';
import type { ChatMessage, DocumentAnalysis } from '../types/document';

interface AskDocumentChatProps {
  analysis: DocumentAnalysis;
}

const SUGGESTED_QUESTIONS = [
  'Is this urgent? What happens if I miss the deadline?',
  'Isko bilkul simple Hindi me samjhao.',
  'Kya isme koi warning sign ya scam risk hai?',
  'Mujhe kaunse documents ready rakhne honge?',
];

export function AskDocumentChat({ analysis }: AskDocumentChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<
    'auto' | 'english' | 'hindi' | 'hinglish'
  >('auto');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLoading]);

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (trimmed.length < 2 || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion('');
    setError(null);
    setIsLoading(true);

    try {
      const result = await askDocument({
        analysis,
        question: trimmed,
        preferredLanguage,
        history: messages.slice(-8).map((m) => ({
          role: m.role,
          content: m.content,
        })),
      });

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: result.answer,
          groundedIn: result.groundedIn,
          needsVerification: result.needsVerification,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to answer your question.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(question);
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 dark:border-slate-800 dark:bg-[#0E1525]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white dark:bg-blue-600">
            <MessageSquareText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Ask Your Document
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Follow-up Q&amp;A grounded strictly in your analyzed document
            </p>
          </div>
        </div>

        <select
          aria-label="Answer language preference"
          value={preferredLanguage}
          onChange={(e) =>
            setPreferredLanguage(
              e.target.value as 'auto' | 'english' | 'hindi' | 'hinglish'
            )
          }
          className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-500"
        >
          <option value="auto">Auto (Match Question)</option>
          <option value="hindi">Hindi (हिंदी)</option>
          <option value="hinglish">Hinglish</option>
          <option value="english">English</option>
        </select>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={isLoading}
            onClick={() => void sendQuestion(q)}
            className="rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-left text-[11px] font-medium text-blue-800 transition hover:bg-blue-100 disabled:opacity-50 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="mb-4 max-h-80 min-h-[175px] flex-1 space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
        {messages.length === 0 ? (
          <div className="flex h-full min-h-[135px] flex-col items-center justify-center text-center text-xs text-slate-500 dark:text-slate-400">
            <Bot className="mb-2 h-6 w-6 text-blue-700 dark:text-blue-400" />
            <p className="font-semibold text-slate-700 dark:text-slate-200">
              Ask about deadlines, amounts, penalties, or verification steps.
            </p>
            <p className="mt-1 max-w-xs">
              Every response cites the sections used and avoids guessing unprinted
              details.
            </p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`animate-fade-up flex gap-2.5 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white dark:bg-blue-600">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                  msg.role === 'user'
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'border border-slate-200 bg-white text-slate-800 shadow-xs dark:border-slate-800 dark:bg-[#11192D] dark:text-slate-200'
                }`}
              >
                <p className="whitespace-pre-line">{msg.content}</p>
                {msg.role === 'assistant' &&
                  msg.groundedIn &&
                  msg.groundedIn.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-100 pt-2 dark:border-slate-800">
                      {msg.groundedIn.map((item, i) => (
                        <span
                          key={i}
                          className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-800 dark:bg-blue-500/15 dark:text-blue-300"
                        >
                          Source: {item}
                        </span>
                      ))}
                    </div>
                  )}
                {msg.role === 'assistant' && msg.needsVerification && (
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                    <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                    Verify this detail via the official portal before acting.
                  </p>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Checking your analyzed document...</span>
          </div>
        )}
        <div ref={scrollEndRef} />
      </div>

      {error && (
        <p className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-500/30 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a follow-up question..."
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-500/20"
        />
        <button
          type="submit"
          disabled={isLoading || question.trim().length < 2}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:bg-blue-300 dark:bg-blue-600 dark:hover:bg-blue-500 dark:disabled:bg-blue-900/50"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Ask</span>
        </button>
      </form>
    </section>
  );
}
