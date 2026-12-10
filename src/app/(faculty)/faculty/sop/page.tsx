import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { getCachedSessionsSummary, getCachedUnits } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { FacultySopStudio, type FacultySopSessionItem } from "@/components/faculty-sop-studio";

export const dynamic = "force-dynamic";

export default async function FacultyDailySopPage({
  searchParams,
}: {
  searchParams: { s?: string };
}) {
  const user = await requirePageRole("FACULTY");

  const [cachedUnits, cachedSessions, sopRecords, sessionGroupCounts, totalStudents] = await Promise.all([
    getCachedUnits(),
    getCachedSessionsSummary(),
    prisma.sessionSopRecord.findMany(),
    prisma.sessionActivityLog.groupBy({
      by: ["sessionId"],
      where: { OR: [{ activityDone: true }, { submittedAt: { not: null } }] },
      _count: { _all: true },
    }),
    prisma.user.count({ where: { role: "STUDENT" } }),
  ]);

  const unitNumById = new Map(cachedUnits.map((u) => [u.id, u.number]));
  const sopBySessionId = new Map(sopRecords.map((r) => [r.sessionId, r]));
  const countBySessionId = new Map(sessionGroupCounts.map((g) => [g.sessionId, g._count._all]));

  const items: FacultySopSessionItem[] = cachedSessions.map((s) => {
    const rec = sopBySessionId.get(s.id);
    const participatedCount = countBySessionId.get(s.id) ?? 0;
    const photoCount = Array.isArray(rec?.facultyPhotos) ? rec!.facultyPhotos.length : 0;
    return {
      id: s.id,
      number: s.number,
      unitNumber: unitNumById.get(s.unitId) ?? 1,
      title: s.title,
      participatedCount,
      photoCount,
      record: rec
        ? {
            planDate: rec.planDate,
            actualDate: rec.actualDate,
            preparedBy: rec.preparedBy,
            reviewedBy: rec.reviewedBy,
            preChecks: (rec.preChecks as Record<string, boolean>) ?? {},
            procedureChecks: (rec.procedureChecks as Record<string, boolean>) ?? {},
            postChecks: (rec.postChecks as Record<string, boolean>) ?? {},
            missingNotes: rec.missingNotes,
            observationScores: (rec.observationScores as Record<string, number>) ?? {},
            totalScore: rec.totalScore,
            facultyRemark: rec.facultyRemark,
            signedOffAt: rec.signedOffAt?.toISOString() ?? null,
            updatedAt: rec.updatedAt.toISOString(),
          }
        : null,
    };
  });

  const initialSessionNumber = searchParams.s ? Number(searchParams.s) || 1 : 1;

  return (
    <div className="space-y-6">
      <PageTitle
        title="Daily Faculty Session SOP & Checklist"
        sub="Tick Pre-session, 120-min Execution & Post-session items, track Done vs Missing activities, score Quality Self-Check (/20), and download printable SOP PDFs."
      />
      <FacultySopStudio
        sessions={items}
        totalStudents={totalStudents}
        facultyName={user.name}
        initialSessionNumber={initialSessionNumber}
      />
    </div>
  );
}
