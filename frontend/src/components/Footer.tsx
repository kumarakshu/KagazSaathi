import { FileText } from 'lucide-react';

interface FooterProps {
  view: 'landing' | 'workspace';
  onGoHome: () => void;
  onStartWorkspace: () => void;
}

export function Footer({ view, onGoHome, onStartWorkspace }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-blue-400">
              <FileText className="h-3.5 w-3.5" />
            </div>
            <span className="text-sm font-bold text-slate-900">
              Kagaz<span className="text-blue-700">Saathi</span>
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Understand Every Document. Know Exactly What To Do Next. • Built for
            Google DeepMind Gemini 4 Sprint.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
          {view === 'landing' ? (
            <>
              <a href="#features" className="hover:text-blue-700">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-blue-700">
                How it works
              </a>
              <a href="#languages" className="hover:text-blue-700">
                Languages
              </a>
              <a href="#privacy" className="hover:text-blue-700">
                Privacy
              </a>
              <button
                type="button"
                onClick={onStartWorkspace}
                className="font-semibold text-blue-700 hover:text-blue-800"
              >
                Open Workspace
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onGoHome}
              className="font-semibold text-blue-700 hover:text-blue-800"
            >
              Back to Overview
            </button>
          )}
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-center text-[11px] text-slate-500">
        AI explanations and risk indicators are informational aids — always verify
        payments, legal notices, and deadlines on official portals before acting.
      </div>
    </footer>
  );
}
