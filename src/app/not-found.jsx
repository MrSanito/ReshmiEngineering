import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 dark:bg-slate-950 px-6 text-center">
      <h1 className="text-9xl font-extrabold text-blue-600 mb-4 opacity-85">404</h1>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
        Page Not Found
      </h2>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8">
        The machining page or process you are looking for could not be located.
      </p>

      <Link
        href="/"
        className="px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 min-h-[48px] inline-flex items-center"
      >
        Back to Home
      </Link>
    </div>
  );
}
