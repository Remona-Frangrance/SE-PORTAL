import { cn } from "@/lib/utils";

const STAT_TONES = {
  indigo: "border-t-4 border-t-indigo-500 bg-gradient-to-br from-indigo-500/10 via-surface to-surface",
  emerald: "border-t-4 border-t-emerald-500 bg-gradient-to-br from-emerald-500/10 via-surface to-surface",
  amber: "border-t-4 border-t-amber-500 bg-gradient-to-br from-amber-500/10 via-surface to-surface",
  rose: "border-t-4 border-t-rose-500 bg-gradient-to-br from-rose-500/10 via-surface to-surface",
  sky: "border-t-4 border-t-sky-500 bg-gradient-to-br from-sky-500/10 via-surface to-surface",
  violet: "border-t-4 border-t-violet-500 bg-gradient-to-br from-violet-500/10 via-surface to-surface",
} as const;

export type StatTone = keyof typeof STAT_TONES;

export function Stat({
  label,
  value,
  hint,
  tone = "indigo",
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: StatTone;
}) {
  return (
    <div className={cn("rounded-xl border border-line p-5 shadow-sm", STAT_TONES[tone])}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1.5 text-3xl font-bold tabular-nums text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Empty({ title, body, className }: { title: string; body: string; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-dashed border-brand/30 bg-brand/5 p-10 text-center", className)}>
      <p className="font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-muted">{body}</p>
    </div>
  );
}

export const PageTitle = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="mb-6 flex items-start gap-3">
    <span className="mt-1 h-7 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-emerald-500" />
    <div>
      <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 dark:from-indigo-300 dark:via-violet-300 dark:to-emerald-300 bg-clip-text text-transparent">
        {title}
      </h1>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  </div>
);
