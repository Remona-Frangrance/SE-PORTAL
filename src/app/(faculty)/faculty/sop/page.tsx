import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { PageTitle } from "@/components/ui";
import { FacultySopStudio, type FacultySopSessionItem } from "@/components/faculty-sop-studio";

export const dynamic = "force-dynamic";

export default async function FacultyDailySopPage({
  searchParams,
}: {
  searchParams: { s?: string };
}) {
  const user = await requirePageRole("FACULTY");

  const [sessions, totalStudents] = await Promise.all([
    prisma.session.findMany({
      orderBy: { number: "asc" },
      include: {
        unit: { select: { number: true } },
        sopRecord: true,
        activityLogs: {
          select: { activityDone: true, submittedAt: true, photoProofs: true },
        },
      },
    }),
    prisma.user.count({ where: { role: "STUDENT" } }),
  ]);

  const items: FacultySopSessionItem[] = sessions.map((s) => {
    const participatedCount = s.activityLogs.filter(
      (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
    ).length;
    const photoCount = s.activityLogs.reduce(
      (acc, l) => acc + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
      0,
    );
    const rec = s.sopRecord;
    return {
      id: s.id,
      number: s.number,
      unitNumber: s.unit.number,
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
