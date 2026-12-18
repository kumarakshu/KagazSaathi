export function AnalysisSkeleton() {
  return (
    <div aria-label="Analyzing document" className="animate-fade-up space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 dark:border-slate-800 dark:bg-[#0E1525]">
        <div className="flex flex-wrap gap-2">
          <div className="h-5 w-32 animate-pulse rounded-full bg-slate-700" />
          <div className="h-5 w-20 animate-pulse rounded-full bg-slate-700" />
          <div className="h-5 w-28 animate-pulse rounded-full bg-slate-700" />
        </div>
        <div className="mt-4 h-7 w-2/3 animate-pulse rounded-lg bg-slate-700" />
        <div className="mt-2.5 h-4 w-full max-w-xl animate-pulse rounded bg-slate-800" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1525]">
            <div className="h-5 w-52 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-9 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-9 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-9 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            </div>
            <div className="mt-4 space-y-2.5 rounded-xl bg-slate-50 p-5 dark:bg-slate-900/70">
              <div className="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-11/12 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1525]">
            <div className="h-5 w-44 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1525]">
            <div className="h-5 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
            <div className="mt-3 h-28 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1525]">
            <div className="h-5 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 h-36 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
