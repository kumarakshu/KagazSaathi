import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  Languages,
  Lock,
  Mail,
  MessageSquareText,
  ScanText,
  ShieldCheck,
  Sparkles,
  UploadCloud,
} from 'lucide-react';

interface LandingPageProps {
  onStartWorkspace: () => void;
}

const STEPS = [
  {
    number: '01',
    icon: UploadCloud,
    title: 'Upload your document',
    description:
      'Drag and drop a photo or PDF of any notice, bank letter, tax intimation, utility bill, or agreement up to 10 MB.',
  },
  {
    number: '02',
    icon: ScanText,
    title: 'Gemini understands and explains it',
    description:
      'Multimodal Gemini reads the document, extracts key entities, dates, and amounts, and flags warning signs with evidence.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Get clear actions and answers',
    description:
      'Read in simple Hindi, Hinglish, or English, follow a prioritized checklist, draft safe replies, or ask follow-up questions.',
  },
];

const FEATURES = [
  {
    icon: FileSearch,
    title: 'Multimodal Document Understanding',
    description:
      'Reads scanned photos, mobile camera shots, and multi-page PDFs directly with Vertex AI Gemini.',
  },
  {
    icon: Languages,
    title: 'Simple Language Explanations',
    description:
      'Turns dense legal and financial terminology into clear Hindi (हिंदी), Hinglish, and Plain English.',
  },
  {
    icon: AlertTriangle,
    title: 'Fraud & Authenticity Indicators',
    description:
      'Spots suspicious links, urgent threats, and irregular payment demands — always citing concrete evidence and verification steps.',
  },
  {
    icon: CalendarClock,
    title: 'Deadline Extraction',
    description:
      'Highlights due dates, compliance windows, and clearly distinguishes sample/demo documents from real obligations.',
  },
  {
    icon: CheckCircle2,
    title: 'Smart Action Plans',
    description:
      'Generates required document checklists and step-by-step next actions ranked by urgency.',
  },
  {
    icon: Mail,
    title: 'AI Reply Generator',
    description:
      'Drafts editable formal, polite, or firm responses in English, Hindi, or Hinglish with pre-send safety checks.',
  },
  {
    icon: MessageSquareText,
    title: 'Ask Your Document',
    description:
      'Conversational Q&A grounded strictly in your analyzed document with section citations and verification alerts.',
  },
];

const LANGUAGE_SAMPLES = {
  hindi: {
    label: 'Simple Hindi (हिंदी)',
    text: 'यह बिजली विभाग का बकाया बिल नोटिस है। इसमें ₹4,850 के भुगतान की बात कही गई है, लेकिन इसमें एक छोटा संदिग्ध लिंक (bit.ly) और व्यक्तिगत नंबर पर आधार भेजने की मांग है — पैसे देने से पहले आधिकारिक वेबसाइट पर ज़रूर जांच करें।',
  },
  hinglish: {
    label: 'Hinglish (Easy Mix)',
    text: 'Yeh ek electricity bill warning notice hai jisme ₹4,850 pending dikhaya gaya hai. Lekin isme bit.ly link aur WhatsApp par Aadhaar maanga gaya hai — payment karne se pehle official portal par check karna zaroori hai.',
  },
  english: {
    label: 'Plain English',
    text: 'This notice claims an overdue electricity bill of ₹4,850 with an urgent tonight deadline. Because it asks for payment via a shortened bit.ly link and Aadhaar on WhatsApp, verify directly on the official board portal before acting.',
  },
};

export function LandingPage({ onStartWorkspace }: LandingPageProps) {
  const [previewLang, setPreviewLang] =
    useState<keyof typeof LANGUAGE_SAMPLES>('hindi');

  return (
    <div className="animate-fade-up space-y-20 pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors duration-200 sm:p-10 lg:p-12 dark:border-slate-800 dark:bg-[#0E1525] dark:shadow-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/8 blur-3xl dark:bg-blue-500/15"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1.5 text-xs font-semibold text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
              <span>Understand Every Document. Know Exactly What To Do Next.</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12] dark:text-white">
              Important Documents.{' '}
              <span className="text-blue-700 dark:text-blue-400">
                Finally, Made Simple.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Upload any important document. Understand what it means, identify
              warning signs and discover your next steps — in Hindi, Hinglish or
              English.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onStartWorkspace}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-800 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                Analyze a Document
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                Explore Features
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-100 pt-5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                Not permanently stored
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileSearch className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                Multimodal PDF &amp; Image Understanding
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                Evidence-backed risk indicators
              </span>
            </div>
          </div>

          {/* Product Interface Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-md transition-colors duration-200 sm:p-5 dark:border-slate-800 dark:bg-[#090E1A]">
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="ml-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Product Interface Preview
                  </span>
                </div>
                <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800 dark:bg-blue-500/15 dark:text-blue-300">
                  Gemini Multimodal
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#11192D]">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        Extracted Overview
                      </p>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        Income Tax Intimation u/s 143(1)
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                      No Obvious Warnings
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-900/80">
                      <span className="text-slate-400">Amount:</span>{' '}
                      <strong className="text-slate-800 dark:text-slate-200">
                        ₹0 (No Demand)
                      </strong>
                    </div>
                    <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-900/80">
                      <span className="text-slate-400">Action:</span>{' '}
                      <strong className="text-blue-700 dark:text-blue-400">
                        Keep for Records
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-100 bg-white p-3.5 dark:border-blue-500/20 dark:bg-[#11192D]">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
                      Simple Hindi Explanation
                    </span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                      हिंदी
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    आपका आयकर रिटर्न प्रोसेस हो गया है। इस नोटिस के अनुसार कोई अतिरिक्त टैक्स
                    बकाया नहीं है — आपको अभी कोई भुगतान नहीं करना है।
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-900 p-3.5 text-white dark:border-slate-700/80 dark:bg-slate-950">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-300">
                    Smart Next Step
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    1. Cross-check Assessment Year &amp; DIN on incometax.gov.in and save
                    this PDF safely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-24 space-y-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            How It Works
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            From confusing paperwork to clarity in three steps
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="ui-card-hover relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-[#0E1525] dark:hover:border-blue-500/40"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Showcase */}
      <section id="features" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Built for real Indian documents, not generic summaries
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartWorkspace}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-blue-700 transition hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Try it in the workspace
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="ui-card-hover rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-[#0E1525] dark:hover:border-blue-500/40"
              >
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-blue-400 dark:bg-blue-500/15 dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Languages Showcase */}
      <section
        id="languages"
        className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-colors duration-200 sm:p-10 dark:border-slate-800 dark:bg-[#0E1525]"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Languages
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Clear answers in Hindi, Hinglish &amp; Plain English
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every uploaded document is explained side-by-side in three accessible
              modes so you can read it yourself or share it effortlessly with parents
              and family members.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {(
                Object.keys(LANGUAGE_SAMPLES) as Array<keyof typeof LANGUAGE_SAMPLES>
              ).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPreviewLang(key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 ${
                    previewLang === key
                      ? 'bg-blue-700 text-white shadow-xs dark:bg-blue-600'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {LANGUAGE_SAMPLES[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6 transition-colors duration-200 dark:border-blue-500/20 dark:bg-[#11192D]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-blue-800 dark:text-blue-300">
                  Example Output • {LANGUAGE_SAMPLES[previewLang].label}
                </span>
                <Languages className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              </div>
              <p className="text-sm leading-relaxed text-slate-800 sm:text-base dark:text-slate-200">
                {LANGUAGE_SAMPLES[previewLang].text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section
        id="privacy"
        className="scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#0B1221]"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
              <Lock className="h-3.5 w-3.5" />
              Privacy &amp; Architecture Transparency
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Your documents are not permanently stored.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              In the current KagazSaathi architecture, uploaded images and PDFs are
              held strictly in server memory during the active analysis request and
              released immediately once Gemini returns your structured result. No
              database, disk upload folder, or document archive is used.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-800/70 p-4 dark:bg-slate-900/80">
              <p className="text-xs font-bold text-white">In-Memory Buffer Only</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                File signature &amp; size checks happen in RAM with no local disk
                persistence.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/80 bg-slate-800/70 p-4 dark:bg-slate-900/80">
              <p className="text-xs font-bold text-white">Vertex AI + ADC Auth</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Authenticated server-side via Google Cloud ADC — zero API keys in
                frontend code.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
