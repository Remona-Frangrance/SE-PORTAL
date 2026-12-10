import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import {
  getCachedSessionsSummary,
  getCachedUnits,
  isVisibleToStudent,
} from "@/lib/queries";
import { getPlmSession } from "@/lib/plm-activities";
import { SESSION_ENGINE_REGISTRY } from "@/lib/session-engines-data";
import type { ActivityMistakeItem } from "@/lib/engine-types";
import { SessionEngineWorkspace } from "@/components/activity-engines/SessionEngineWorkspace";

export const dynamic = "force-dynamic";

export default async function StandaloneActivityTabPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const user = await requirePageRole("STUDENT");

  const [cachedUnits, cachedSessions, activityLog] = await Promise.all([
    getCachedUnits(),
    getCachedSessionsSummary(),
    prisma.sessionActivityLog.findUnique({
      where: { studentId_sessionId: { studentId: user.id, sessionId: params.sessionId } },
      select: {
        id: true,
        mistakes: true,
        muddiestPoint: true,
        feedbackText: true,
        feedbackRating: true,
        confidence: true,
        evidenceUrl: true,
        submittedAt: true,
        facultyRemark: true,
      },
    }),
  ]);

  const unitMap = new Map(cachedUnits.map((u) => [u.id, u]));
  const visibleUnits = new Set(
    cachedUnits.filter((u) => isVisibleToStudent(u.publishState, u.publishAt)).map((u) => u.id),
  );
  const allVisibleSessions = cachedSessions.filter(
    (s) => visibleUnits.has(s.unitId) && isVisibleToStudent(s.publishState, s.publishAt),
  );

  const session = allVisibleSessions.find((s) => s.id === params.sessionId);
  const unit = session ? unitMap.get(session.unitId) : undefined;
  if (!session || !unit) {
    notFound();
  }

  const plmPlan = getPlmSession(session.number);
  const regMeta = SESSION_ENGINE_REGISTRY[session.number];

  const idx = allVisibleSessions.findIndex((s) => s.id === session.id);
  const prev = idx > 0 ? allVisibleSessions[idx - 1] : null;
  const next = idx >= 0 && idx + 1 < allVisibleSessions.length ? allVisibleSessions[idx + 1] : null;

  const parsedMistakes: ActivityMistakeItem[] = Array.isArray(activityLog?.mistakes)
    ? (activityLog!.mistakes as unknown as ActivityMistakeItem[])
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Unit {unit.number} · Session {session.number}
              </div>
              <h1 className="text-base sm:text-xl font-extrabold text-slate-900">
                {regMeta?.title ?? plmPlan?.activityName ?? session.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            {prev && (
              <Link
                href={`/activity/${prev.id}`}
                prefetch={false}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" /> S{prev.number}
              </Link>
            )}
            {next && (
              <Link
                href={`/activity/${next.id}`}
                prefetch={false}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold text-slate-700 hover:bg-slate-50"
              >
                S{next.number} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              href={`/student/sessions/${session.id}`}
              prefetch={false}
              className="rounded-xl bg-slate-900 px-4 py-2 font-bold text-white hover:bg-slate-800"
            >
              Session Notes
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8">
        <SessionEngineWorkspace
          sessionId={session.id}
          sessionNumber={session.number}
          plan={plmPlan}
          initialLog={
            activityLog
              ? {
                  id: activityLog.id,
                  mistakes: parsedMistakes,
                  muddiestPoint: activityLog.muddiestPoint,
                  feedbackText: activityLog.feedbackText,
                  feedbackRating: activityLog.feedbackRating,
                  confidence: activityLog.confidence,
                  evidenceUrl: activityLog.evidenceUrl,
                  submittedAt: activityLog.submittedAt?.toISOString() ?? null,
                  facultyRemark: activityLog.facultyRemark,
                }
              : null
          }
        />
      </main>
    </div>
  );
}
