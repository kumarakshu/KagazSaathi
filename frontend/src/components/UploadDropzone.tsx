import { useEffect, useRef, useState, type DragEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Info,
  Loader2,
  Shield,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { AnalysisSkeleton } from './AnalysisSkeleton';

const ACCEPTED_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

const PROGRESS_STAGES = [
  'Reading document text and layout with Gemini Multimodal...',
  'Checking for sample markers, deadlines, and warning signs...',
  'Translating into Simple Hindi, Hinglish, and Plain English...',
  'Building your prioritized action plan...',
];

interface UploadDropzoneProps {
  isAnalyzing: boolean;
  error: string | null;
  onAnalyze: (file: File) => void;
  onClearError: () => void;
}

export function UploadDropzone({
  isAnalyzing,
  error,
  onAnalyze,
  onClearError,
}: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (!isAnalyzing) {
      setStageIndex(0);
      return;
    }
    const timer = setInterval(() => {
      setStageIndex((prev) =>
        prev < PROGRESS_STAGES.length - 1 ? prev + 1 : prev
      );
    }, 2400);
    return () => clearInterval(timer);
  }, [isAnalyzing]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const validateAndSelect = (file: File | undefined) => {
    if (!file) return;
    onClearError();
    setLocalError(null);

    if (!ACCEPTED_TYPES.has(file.type)) {
      setLocalError(
        'Unsupported format. Please upload a PDF, JPG, PNG, or WEBP document.'
      );
      return;
    }

    if (file.size === 0) {
      setLocalError('This file appears to be empty. Please select another document.');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setLocalError('File exceeds the 10 MB limit. Please upload a smaller file.');
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (isAnalyzing) return;
    validateAndSelect(e.dataTransfer.files[0]);
  };

  const clearSelection = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setLocalError(null);
    onClearError();
    if (inputRef.current) inputRef.current.value = '';
  };

  const activeError = localError || error;

  return (
    <div className="space-y-8">
      <section className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Document Workspace
              </p>
              <h1 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Upload a document to analyze
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Get plain-language explanations, risk checks, deadlines, and smart
                replies in seconds.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">
              <Shield className="h-3.5 w-3.5 text-blue-700" />
              In-Memory Only • Never Saved
            </span>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (!isAnalyzing) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => !isAnalyzing && inputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Upload document dropzone"
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !isAnalyzing) {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-11 text-center transition ${
              isDragging
                ? 'border-blue-600 bg-blue-50/70'
                : 'border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30'
            } ${isAnalyzing ? 'pointer-events-none opacity-65' : ''}`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => validateAndSelect(e.target.files?.[0])}
            />

            <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <UploadCloud className="h-7 w-7" />
            </div>
            <p className="text-sm font-semibold text-slate-900 sm:text-base">
              Drag and drop your document here, or{' '}
              <span className="text-blue-700 underline decoration-blue-300 underline-offset-2">
                browse from device
              </span>
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Supported formats: <strong className="font-medium text-slate-700">PDF, JPG, PNG, WEBP</strong> • Max size <strong className="font-medium text-slate-700">10 MB</strong>
            </p>
          </div>

          {selectedFile && (
            <div className="animate-fade-up mt-5 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/40 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5 overflow-hidden">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Selected document preview"
                    className="h-16 w-16 shrink-0 rounded-xl border border-blue-200 bg-white object-cover shadow-xs"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-700 shadow-xs">
                    {selectedFile.type === 'application/pdf' ? (
                      <FileText className="h-7 w-7" />
                    ) : (
                      <ImageIcon className="h-7 w-7" />
                    )}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {selectedFile.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {selectedFile.size < 1024 * 1024
                      ? `${Math.max(1, Math.round(selectedFile.size / 1024))} KB`
                      : `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB`}{' '}
                    • {selectedFile.type === 'application/pdf' ? 'PDF Document' : 'Image File'}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {!isAnalyzing && (
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => onAnalyze(selectedFile)}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Analyze Document
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <div className="animate-fade-up mt-5 rounded-2xl border border-blue-200 bg-blue-50/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Loader2 className="h-4.5 w-4.5 shrink-0 animate-spin text-blue-700" />
                  <p className="text-sm font-semibold text-slate-900">
                    {PROGRESS_STAGES[stageIndex]}
                  </p>
                </div>
                <span className="text-xs font-semibold text-blue-700">
                  Step {stageIndex + 1}/{PROGRESS_STAGES.length}
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-blue-100">
                <div
                  className="h-full rounded-full bg-blue-700 transition-all duration-500"
                  style={{
                    width: `${((stageIndex + 1) / PROGRESS_STAGES.length) * 100}%`,
                  }}
                />
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {PROGRESS_STAGES.map((stage, i) => (
                  <div
                    key={stage}
                    className={`flex items-center gap-1.5 text-[11px] ${
                      i <= stageIndex ? 'font-medium text-blue-900' : 'text-slate-400'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        i < stageIndex
                          ? 'text-emerald-600'
                          : i === stageIndex
                            ? 'text-blue-700'
                            : 'text-slate-300'
                      }`}
                    />
                    <span className="truncate">{stage}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeError && (
            <div
              role="alert"
              className="animate-fade-up mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <div className="flex-1">
                <p className="font-semibold">Unable to process document</p>
                <p className="mt-0.5 text-xs text-red-700">{activeError}</p>
              </div>
            </div>
          )}

          <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
            <span>
              Testing with a sample or demo notice? KagazSaathi automatically detects
              <strong className="font-semibold text-slate-800"> SAMPLE / DEMO </strong>
              markers so test values are never confused with real payment obligations.
            </span>
          </div>
        </div>
      </section>

      {isAnalyzing && <AnalysisSkeleton />}
    </div>
  );
}
