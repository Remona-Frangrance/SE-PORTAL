export default function StudentLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-7 w-64 rounded-md bg-line/60" />
        <div className="h-4 w-80 max-w-full rounded-md bg-line/40" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 rounded-xl border border-line bg-surface p-4" />
        ))}
      </div>
      <div className="h-72 rounded-xl border border-line bg-surface p-5" />
    </div>
  );
}
