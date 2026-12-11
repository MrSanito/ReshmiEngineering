export default function Loading() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white dark:bg-slate-950">
      <div className="flex flex-col items-center">
        <div className="relative w-16 h-16 mb-4 animate-pulse">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 shadow-xl opacity-90" />
          <div className="absolute inset-0 flex items-center justify-center text-white text-3xl font-black">R</div>
        </div>

        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-600 animate-bounce delay-75"></div>
          <div className="w-3 h-3 rounded-full bg-cyan-500 animate-bounce delay-150"></div>
          <div className="w-3 h-3 rounded-full bg-indigo-600 animate-bounce delay-300"></div>
        </div>
      </div>
    </div>
  );
}
