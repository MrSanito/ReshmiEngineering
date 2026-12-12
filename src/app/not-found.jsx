import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 dark:bg-slate-950 px-6 pt-20 text-center">
      <p className="text-7xl sm:text-8xl font-extrabold text-blue-600 dark:text-sky-400 mb-3 tabular-nums">
        404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8 leading-relaxed">
        The machining page or process you are looking for could not be located.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 bg-blue-600 text-white font-semibold text-sm rounded-xl hover:bg-blue-700 transition-colors shadow-sm min-h-[44px] inline-flex items-center"
        >
          Back to Home
        </Link>
        <Link
          href="/categories"
          className="px-6 py-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 font-semibold text-sm rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] inline-flex items-center"
        >
          Browse Processes
        </Link>
      </div>
    </div>
  );
}
