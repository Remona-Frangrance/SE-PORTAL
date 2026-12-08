import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { isVisibleToStudent, visibleWhere } from "@/lib/queries";
import { getPlmSession } from "@/lib/plm-activities";
import { PoeActivityStudio } from "@/components/poe-activity-studio";

export const dynamic = "force-dynamic";

export default async function StandaloneActivityTabPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();

  const session = await prisma.session.findUnique({
    where: { id: params.sessionId },
    include: { unit: true },
  });

  if (
    !session ||
    !isVisibleToStudent(session.publishState, session.publishAt) ||
    !isVisibleToStudent(session.unit.publishState, session.unit.publishAt)
  ) {
    notFound();
  }

  const plmPlan = getPlmSession(session.number);
  if (!plmPlan) notFound();

  const [allVisibleSessions, activityLog] = await Promise.all([
    prisma.session.findMany({
      where: { ...vis, unit: vis },
      orderBy: { number: "asc" },
      select: { id: true, number: true },
    }),
    prisma.sessionActivityLog.findUnique({
      where: { studentId_sessionId: { studentId: user.id, sessionId: session.id } },
    }),
  ]);

  const idx = allVisibleSessions.findIndex((s) => s.id === session.id);
  const prev = idx > 0 ? allVisibleSessions[idx - 1] : null;
  const next = idx >= 0 && idx + 1 < allVisibleSessions.length ? allVisibleSessions[idx + 1] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 text-slate-900">
      {/* Minimal Focused Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                Unit {session.unit.number} · Session {session.number}
              </div>
              <h1 className="text-sm font-bold text-slate-900 sm:text-base">{plmPlan.activityName}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {prev && (
              <Link
                href={`/activity/${prev.id}`}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> S{prev.number}
              </Link>
            )}
            {next && (
              <Link
                href={`/activity/${next.id}`}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
              >
                S{next.number} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <Link
              href={`/student/sessions/${session.id}`}
              className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
            >
              Session Notes
            </Link>
          </div>
        </div>
      </header>

      {/* Spacious Centered Interactive Flashcard Studio */}
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <PoeActivityStudio
          sessionId={session.id}
          plan={plmPlan}
          initialLog={
            activityLog
              ? {
                  id: activityLog.id,
                  prediction: activityLog.prediction,
                  predictedAt: activityLog.predictedAt?.toISOString() ?? null,
                  observation: activityLog.observation,
                  observedAt: activityLog.observedAt?.toISOString() ?? null,
                  explanation: activityLog.explanation,
                  explainedAt: activityLog.explainedAt?.toISOString() ?? null,
                  activityDone: activityLog.activityDone,
                  evidenceUrl: activityLog.evidenceUrl,
                  feedbackRating: activityLog.feedbackRating,
                  confidence: activityLog.confidence,
                  muddiestPoint: activityLog.muddiestPoint,
                  feedbackText: activityLog.feedbackText,
                  facultyRemark: activityLog.facultyRemark,
                  reviewedAt: activityLog.reviewedAt?.toISOString() ?? null,
                  submittedAt: activityLog.submittedAt?.toISOString() ?? null,
                }
              : null
          }
        />
      </main>
    </div>
  );
}
