import Link from "next/link";
import { CheckCircle2, Lock, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle, Stat } from "@/components/ui";
import { PoeActivityStudio } from "@/components/poe-activity-studio";
import { PLM_SESSIONS, getPlmSession } from "@/lib/plm-activities";

export const dynamic = "force-dynamic";

export default async function StudentActivitiesHub({
  searchParams,
}: {
  searchParams: { unit?: string; s?: string };
}) {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;

  const [sessions, logs] = await Promise.all([
    prisma.session.findMany({
      where: { ...vis, unit: vis },
      orderBy: { number: "asc" },
      select: { id: true, number: true, title: true, unit: { select: { number: true, title: true } } },
    }),
    prisma.sessionActivityLog.findMany({
      where: { studentId: user.id },
    }),
  ]);

  const sessionByNum = new Map(sessions.map((s) => [s.number, s]));
  const logBySessionId = new Map(logs.map((l) => [l.sessionId, l]));

  const requestedNum = searchParams.s ? Number(searchParams.s) : null;
  const activeSession =
    (requestedNum ? sessionByNum.get(requestedNum) : null) ??
    sessions.find((s) => !logBySessionId.get(s.id)?.submittedAt) ??
    sessions[0] ??
    null;

  const activePlan = activeSession ? getPlmSession(activeSession.number) : undefined;
  const activeLog = activeSession ? logBySessionId.get(activeSession.id) ?? null : null;

  const filteredPlans = unitFilter
    ? PLM_SESSIONS.filter((p) => p.unitNumber === unitFilter)
    : PLM_SESSIONS;

  const poeCompletedCount = logs.filter((l) => Boolean(l.explainedAt)).length;
  const evidenceSubmittedCount = logs.filter((l) => Boolean(l.submittedAt)).length;
  const specialCount = PLM_SESSIONS.filter((p) => p.sessionType.includes("PLM Special")).length;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Interactive Activities · Predict → Observe → Explain"
          sub="Explore every session's hands-on PLM activity with guided pauses: predict first, run the observation, synthesize the explanation, and submit your feedback as participation evidence."
        />
        {activeSession && (
          <Link href={`/student/sessions/${activeSession.id}`} prefetch={false} className="btn-ghost text-xs">
            Open Full Session {activeSession.number} Page →
          </Link>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat tone="indigo" label="Your Evidence Logged" value={`${evidenceSubmittedCount} / ${sessions.length}`} />
        <Stat tone="emerald" label="POE Flows Completed" value={`${poeCompletedCount} / ${sessions.length}`} />
        <Stat tone="violet" label="PLM Special Labs" value={specialCount} />
        <Stat tone="amber" label="Total Session Activities" value={PLM_SESSIONS.length} />
      </div>

      {/* Active Interactive POE Studio */}
      {activeSession && activePlan && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-4 w-4" />
              Active Workspace: Unit {activeSession.unit.number} · Session {activeSession.number} — {activeSession.title}
            </span>
            <Link href={`/student/sessions/${activeSession.id}`} prefetch={false} className="text-brand hover:underline font-medium">
              Go to Session Notes, PDFs &amp; Doubts →
            </Link>
          </div>
          <PoeActivityStudio
            key={activeSession.id}
            sessionId={activeSession.id}
            plan={activePlan}
            initialLog={
              activeLog
                ? {
                    id: activeLog.id,
                    prediction: activeLog.prediction,
                    predictedAt: activeLog.predictedAt?.toISOString() ?? null,
                    observation: activeLog.observation,
                    observedAt: activeLog.observedAt?.toISOString() ?? null,
                    explanation: activeLog.explanation,
                    explainedAt: activeLog.explainedAt?.toISOString() ?? null,
                    activityDone: activeLog.activityDone,
                    evidenceUrl: activeLog.evidenceUrl,
                    feedbackRating: activeLog.feedbackRating,
                    confidence: activeLog.confidence,
                    muddiestPoint: activeLog.muddiestPoint,
                    feedbackText: activeLog.feedbackText,
                    facultyRemark: activeLog.facultyRemark,
                    reviewedAt: activeLog.reviewedAt?.toISOString() ?? null,
                    submittedAt: activeLog.submittedAt?.toISOString() ?? null,
                  }
                : null
            }
          />
        </div>
      )}

      {/* Filter & All 45 Session Activity Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-ink">All 45 Interactive Session Activities</h2>
          <div className="flex flex-wrap gap-1.5 text-xs">
            <Link
              href="/student/activities"
              prefetch={false}
              className={`rounded-lg px-3 py-1.5 font-medium ${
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
                className={`rounded-lg px-3 py-1.5 font-medium ${
                  unitFilter === u ? "bg-indigo-600 text-white" : "border border-line bg-surface text-muted hover:text-ink"
                }`}
              >
                Unit {u}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredPlans.map((p) => {
            const dbSess = sessionByNum.get(p.sessionNumber);
            const stLog = dbSess ? logBySessionId.get(dbSess.id) : undefined;
            const done = Boolean(stLog?.submittedAt);
            const inProgress = Boolean(stLog?.predictedAt) && !done;
            const isSelected = activeSession?.number === p.sessionNumber;

            if (!dbSess) {
              return (
                <div key={p.sessionNumber} className="rounded-xl border border-line bg-surface/60 p-4 opacity-70 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-muted">Unit {p.unitNumber} · Session {p.sessionNumber}</span>
                    <span className="inline-flex items-center gap-1 rounded bg-bg px-2 py-0.5 text-muted">
                      <Lock className="h-3 w-3" /> Faculty Draft
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-ink">{p.activityName}</p>
                  <p className="text-muted line-clamp-2">{p.topic}</p>
                </div>
              );
            }

            return (
              <Link
                key={p.sessionNumber}
                href={`/student/activities?${new URLSearchParams({
                  ...(unitFilter ? { unit: String(unitFilter) } : {}),
                  s: String(p.sessionNumber),
                }).toString()}`}
                prefetch={false}
                className={`flex flex-col justify-between rounded-xl border p-4 transition space-y-2.5 ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-500/10 ring-1 ring-indigo-500/40"
                    : done
                      ? "border-emerald-500/40 bg-emerald-500/5 hover:border-emerald-500"
                      : "border-line bg-surface hover:border-brand"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span className="rounded bg-indigo-500/15 px-2 py-0.5 font-semibold text-indigo-700 dark:text-indigo-300">
                      U{p.unitNumber} · S{p.sessionNumber}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> Verified ✓
                      </span>
                    ) : inProgress ? (
                      <span className="rounded bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
                        POE In Progress
                      </span>
                    ) : (
                      <span className="rounded bg-bg px-2 py-0.5 font-medium text-muted">
                        {p.sessionType}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm text-ink line-clamp-1">{p.activityName}</h3>
                  <p className="text-xs text-muted line-clamp-2">{p.topic}</p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted">
                  <span>{p.booster}</span>
                  <span className="font-semibold text-brand">{isSelected ? "Active Above ↑" : "Launch POE →"}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
