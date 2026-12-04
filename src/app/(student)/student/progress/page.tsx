import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle, Stat } from "@/components/ui";
import { ModuleProgressChart } from "@/components/analytics-charts";

export const dynamic = "force-dynamic";

export default async function StudentProgressPage() {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();

  const [units, progress, practicalSubs, totalPracticals, alas, alaSubs, quizResponses, doubts, project] = await Promise.all([
    prisma.unit.findMany({ where: vis, orderBy: { number: "asc" }, include: { sessions: { where: vis } } }),
    prisma.studentProgress.findMany({ where: { studentId: user.id } }),
    prisma.practicalSubmission.findMany({ where: { studentId: user.id } }),
    prisma.practical.count({ where: vis }),
    prisma.ala.findMany({ where: vis, select: { maxMarks: true } }),
    prisma.alaSubmission.findMany({ where: { studentId: user.id }, include: { ala: true } }),
    prisma.quizResponse.findMany({ where: { studentId: user.id }, include: { quiz: true } }),
    prisma.doubt.findMany({ where: { studentId: user.id } }),
    prisma.studentProject.findUnique({ where: { studentId: user.id }, include: { milestones: true } }),
  ]);

  const totalSessions = units.reduce((a, u) => a + u.sessions.length, 0);
  const doneSessionsSet = new Set(progress.map((p) => p.sessionId));
  const chartData = units.map((u) => ({
    name: `Unit ${u.number}`,
    primary: u.sessions.filter((s) => doneSessionsSet.has(s.id)).length,
    secondary: u.sessions.length,
    primaryLabel: "My Completed Sessions",
    secondaryLabel: "Total Sessions",
  }));

  const alaMarks = alaSubs.reduce((a, s) => a + (s.marks ?? 0), 0);
  const totalAlaMax = alas.reduce((a, x) => a + (x.maxMarks ?? 10), 0);
  const approvedMilestones = project?.milestones.filter((m) => m.status === "APPROVED").length ?? 0;

  return (
    <div className="space-y-8">
      <PageTitle
        title="My Learning Progress & Grades"
        sub={`Personal performance analytics strictly scoped to ${user.name} (${user.rollNo ?? user.email}).`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Sessions Active" value={`${doneSessionsSet.size} / ${totalSessions}`} />
        <Stat label="Practicals Submitted" value={`${practicalSubs.filter((s) => ["SUBMITTED", "REVIEWED"].includes(s.status)).length} / ${totalPracticals}`} />
        <Stat label="ALA Total Marks" value={`${alaMarks} / ${totalAlaMax || 50}`} />
        <Stat label="Quizzes Completed" value={quizResponses.length} />
        <Stat label="Doubts Raised / Resolved" value={`${doubts.length} / ${doubts.filter((d) => d.status === "RESOLVED").length}`} />
        <Stat label="Approved Project Milestones" value={approvedMilestones} />
      </div>

      <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
        <h2 className="font-semibold">Unit-Wise Session Completion</h2>
        <ModuleProgressChart data={chartData} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">ALA Grades (1–5)</h2>
          {alaSubs.length === 0 ? (
            <p className="text-sm text-muted">No ALA submissions yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {alaSubs.map((s) => (
                <li key={s.id} className="py-2 flex justify-between">
                  <span>ALA {s.ala.number}: {s.ala.title}</span>
                  <span className="font-semibold">{s.marks !== null ? `${s.marks}/${s.ala.maxMarks ?? 10}` : s.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Quiz & Exit Ticket Scores</h2>
          {quizResponses.length === 0 ? (
            <p className="text-sm text-muted">No quizzes taken yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {quizResponses.map((r) => (
                <li key={r.id} className="py-2 flex justify-between">
                  <span>{r.quiz.title}</span>
                  <span className="font-semibold">{r.score ?? "Submitted"}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
