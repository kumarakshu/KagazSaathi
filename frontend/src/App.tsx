import { useCallback, useState } from 'react';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { ToastContainer, type ToastItem } from './components/Toast';
import { UploadDropzone } from './components/UploadDropzone';
import { useTheme } from './hooks/useTheme';
import { analyzeDocument } from './services/api';
import type { AnalyzeResponse } from './types/document';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [view, setView] = useState<'landing' | 'workspace'>('landing');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    data: AnalyzeResponse;
    fileName: string;
  } | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback(
    (message: string, variant: 'success' | 'info' = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3000);
    },
    []
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleAnalyze = async (file: File) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeDocument(file);
      setResult({ data, fileName: file.name });
      notify('Document analysis complete');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to analyze the document. Please try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGoHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartWorkspace = () => {
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAnalysis = () => {
    setResult(null);
    setError(null);
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070B14] dark:text-slate-100">
      <Navbar
        view={view}
        hasAnalysis={Boolean(result)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onGoHome={handleGoHome}
        onStartWorkspace={handleStartWorkspace}
        onResetAnalysis={handleResetAnalysis}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {view === 'landing' && !result ? (
          <LandingPage onStartWorkspace={handleStartWorkspace} />
        ) : result ? (
          <AnalysisDashboard
            data={result.data}
            fileName={result.fileName}
            onReset={handleResetAnalysis}
            onNotify={notify}
          />
        ) : (
          <UploadDropzone
            isAnalyzing={isAnalyzing}
            error={error}
            onAnalyze={(file) => void handleAnalyze(file)}
            onClearError={() => setError(null)}
          />
        )}
      </main>

      <Footer
        view={view}
        onGoHome={handleGoHome}
        onStartWorkspace={handleStartWorkspace}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
