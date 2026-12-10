import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { getCachedSessionsSummary, getCachedUnits, isVisibleToStudent } from "@/lib/queries";
import { PageTitle, Stat } from "@/components/ui";
import { PLM_SESSIONS } from "@/lib/plm-activities";

export const dynamic = "force-dynamic";

export default async function StudentActivitiesHub({
  searchParams,
}: {
  searchParams: { unit?: string };
}) {
  const user = await requirePageRole("STUDENT");
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;

  const [cachedUnits, cachedSessions, logs] = await Promise.all([
    getCachedUnits(),
    getCachedSessionsSummary(),
    prisma.sessionActivityLog.findMany({
      where: { studentId: user.id },
      select: {
        sessionId: true,
        explainedAt: true,
        submittedAt: true,
        predictedAt: true,
      },
    }),
  ]);

  const visibleUnits = new Set(
    cachedUnits.filter((u) => isVisibleToStudent(u.publishState, u.publishAt)).map((u) => u.id),
  );
  const sessions = cachedSessions.filter(
    (s) => visibleUnits.has(s.unitId) && isVisibleToStudent(s.publishState, s.publishAt),
  );

  const sessionByNum = new Map(sessions.map((s) => [s.number, s]));
  const logBySessionId = new Map(logs.map((l) => [l.sessionId, l]));

  const nextSession =
    sessions.find((s) => !logBySessionId.get(s.id)?.submittedAt) ??
    sessions[0] ??
    null;

  const filteredPlans = unitFilter
    ? PLM_SESSIONS.filter((p) => p.unitNumber === unitFilter)
    : PLM_SESSIONS;

  const poeCompletedCount = logs.filter((l) => Boolean(l.explainedAt)).length;
  const evidenceSubmittedCount = logs.filter((l) => Boolean(l.submittedAt)).length;
  const specialCount = PLM_SESSIONS.filter((p) => p.sessionType.includes("PLM Special")).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PageTitle
          title="Interactive Flashcard Activities"
          sub="Tap any session card below to launch its distraction-free interactive lab in a new tab."
        />
        {nextSession && (
          <a
            href={`/activity/${nextSession.id}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95"
          >
            <Sparkles className="h-4 w-4" />
            Continue Session {nextSession.number} in New Tab ↗
          </a>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat tone="indigo" label="Completed Labs" value={`${evidenceSubmittedCount} / ${sessions.length}`} />
        <Stat tone="emerald" label="POE Synthesized" value={`${poeCompletedCount} / ${sessions.length}`} />
        <Stat tone="violet" label="Interactive Labs" value={specialCount} />
        <Stat tone="amber" label="Total Sessions" value={PLM_SESSIONS.length} />
      </div>

      {/* Filter & 45 Clean Flashcard Launcher Tiles */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 text-xs">
            <Link
              href="/student/activities"
              prefetch={false}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                !unitFilter ? "bg-indigo-600 text-white" : "border border-line bg-surface text-muted hover:text-ink"
              }`}
            >
              All Units (45)
            </Link>
            {[1, 2, 3, 4, 5].map((u) => (
              <Link
                key={u}
                href={`/student/activities?unit=${u}`}
                prefetch={false}
                className={`rounded-lg px-3 py-1.5 font-semibold ${
                  unitFilter === u ? "bg-indigo-600 text-white" : "border border-line bg-surface text-muted hover:text-ink"
                }`}
              >
                Unit {u}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlans.map((p) => {
            const dbSess = sessionByNum.get(p.sessionNumber);
            const stLog = dbSess ? logBySessionId.get(dbSess.id) : undefined;
            const done = Boolean(stLog?.submittedAt);
            const inProgress = Boolean(stLog?.predictedAt) && !done;

            if (!dbSess) {
              return (
                <div key={p.sessionNumber} className="rounded-2xl border border-line bg-surface/60 p-4 opacity-70 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-muted">U{p.unitNumber} · S{p.sessionNumber}</span>
                    <span className="inline-flex items-center gap-1 rounded bg-bg px-2 py-0.5 text-muted">
                      <Lock className="h-3 w-3" /> Draft
                    </span>
                  </div>
                  <p className="font-bold text-sm text-ink">{p.activityName}</p>
                </div>
              );
            }

            return (
              <a
                key={p.sessionNumber}
                href={`/activity/${dbSess.id}`}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col justify-between rounded-2xl border-2 p-4 transition hover:-translate-y-0.5 hover:shadow-md ${
                  done
                    ? "border-emerald-300 bg-emerald-50/40"
                    : inProgress
                      ? "border-amber-300 bg-amber-50/40"
                      : "border-slate-200 bg-white hover:border-indigo-400"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-bold text-indigo-700">
                      Unit {p.unitNumber} · S{p.sessionNumber}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" /> Done
                      </span>
                    ) : inProgress ? (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800">
                        In Progress
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-600">
                        {p.booster}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                    {p.activityName}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-sm font-bold text-indigo-600">
                  <span>Open Interactive Activity</span>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
