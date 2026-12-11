export default function Loading() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white dark:bg-slate-950">
      <div className="flex flex-col items-center">
        <div className="relative w-16 h-16 mb-5 animate-pulse-glow">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 shadow-xl shadow-blue-600/25 opacity-95" />
          <div className="absolute inset-0 flex items-center justify-center text-white text-3xl font-black">
            R
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <span className="loading loading-dots loading-md text-primary" />
        </div>
      </div>
    </div>
  );
}
