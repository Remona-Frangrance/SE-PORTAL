export default function ActivityLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 text-slate-900">
      <header className="border-b border-slate-200/80 bg-white/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8 animate-pulse">
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-indigo-100" />
            <div className="space-y-2">
              <div className="h-3 w-28 rounded bg-slate-200" />
              <div className="h-5 w-64 rounded bg-slate-200" />
            </div>
          </div>
          <div className="h-9 w-32 rounded-xl bg-slate-200" />
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 space-y-6 animate-pulse">
        <div className="h-16 rounded-2xl border border-slate-200 bg-white" />
        <div className="h-96 rounded-3xl border border-slate-200 bg-white" />
      </main>
    </div>
  );
}
