import { prisma } from "@/lib/prisma";
import { PageTitle, Stat } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { CsvExportButton } from "@/components/csv-export-button";
import { ModuleProgressChart } from "@/components/analytics-charts";

export const dynamic = "force-dynamic";

export default async function FacultyReports() {
  const [students, totalSessions, totalPracticals, totalAlas] = await Promise.all([
    prisma.user.findMany({
      where: { role: "STUDENT", isActive: true },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        rollNo: true,
        email: true,
        progress: { select: { sessionId: true } },
        practicalSubs: { where: { status: { in: ["SUBMITTED", "REVIEWED"] } }, select: { id: true } },
        alaSubs: { where: { status: { in: ["SUBMITTED", "REVIEWED"] } }, select: { marks: true } },
        quizResponses: { select: { score: true } },
        doubts: { select: { id: true } },
        project: { select: { title: true, milestones: { select: { status: true } } } },
      },
    }),
    prisma.session.count(),
    prisma.practical.count(),
    prisma.ala.count(),
  ]);

  const rows = students.map((s) => {
    const uniqueSessions = new Set(s.progress.map((p) => p.sessionId)).size;
    const alaMarks = s.alaSubs.reduce((a, b) => a + (b.marks ?? 0), 0);
    const quizAvg = s.quizResponses.length
      ? Math.round(s.quizResponses.reduce((a, b) => a + (b.score ?? 0), 0) / s.quizResponses.length)
      : 0;
    const milestonesApproved = s.project?.milestones.filter((m) => m.status === "APPROVED").length ?? 0;
    return {
      id: s.id,
      name: s.name,
      rollNo: s.rollNo ?? "—",
      email: s.email,
      sessionsDone: uniqueSessions,
      practicalsDone: s.practicalSubs.length,
      alasDone: s.alaSubs.length,
      alaMarks,
      quizzes: s.quizResponses.length,
      quizAvg,
      doubts: s.doubts.length,
      projectTitle: s.project?.title ?? "Not chosen",
      milestonesApproved,
    };
  });

  const csvRows = rows.map((r) => [
    r.rollNo,
    r.name,
    r.email,
    `${r.sessionsDone}/${totalSessions}`,
    `${r.practicalsDone}/${totalPracticals}`,
    `${r.alasDone}/${totalAlas}`,
    r.alaMarks,
    r.quizzes,
    r.quizAvg,
    r.doubts,
    r.projectTitle,
    r.milestonesApproved,
  ]);

  const chartData = rows.slice(0, 12).map((r) => ({
    name: r.rollNo !== "—" ? r.rollNo : r.name.split(" ")[0],
    primary: r.practicalsDone,
    secondary: r.alasDone,
    primaryLabel: "Practicals Submitted",
    secondaryLabel: "ALAs Submitted",
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Reports & Analytics"
          sub="Class-wide and individual student participation across sessions, practicals, all 5 ALAs, quizzes, doubts, and personal projects."
        />
        <div className="flex gap-2">
          <CsvExportButton
            filename="BET1CE12303-student-analytics.csv"
            headers={["Roll No", "Name", "Email", "Sessions", "Practicals", "ALAs", "ALA Marks", "Quizzes", "Avg Quiz Score", "Doubts", "Project", "Approved Milestones"]}
            rows={csvRows}
          />
          <PrintButton label="Print / PDF Report" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Active Students" value={students.length} />
        <Stat label="Total Practical Submissions" value={rows.reduce((a, b) => a + b.practicalsDone, 0)} />
        <Stat label="Total ALA Submissions" value={rows.reduce((a, b) => a + b.alasDone, 0)} />
        <Stat label="Projects Started" value={rows.filter((r) => r.projectTitle !== "Not chosen").length} />
      </div>

      {chartData.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5">
          <h2 className="mb-3 font-semibold text-sm">Student Submissions Overview (Practicals & ALAs)</h2>
          <ModuleProgressChart data={chartData} />
        </section>
      )}

      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full text-xs">
          <thead className="border-b border-line bg-bg text-left text-muted">
            <tr>
              <th className="p-3">Roll No</th>
              <th className="p-3">Student</th>
              <th className="p-3">Sessions</th>
              <th className="p-3">Practicals</th>
              <th className="p-3">ALAs (CCE Marks)</th>
              <th className="p-3">Quizzes (Avg)</th>
              <th className="p-3">Doubts</th>
              <th className="p-3">Mini-Project (Milestones)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <td className="p-3 font-mono">{r.rollNo}</td>
                <td className="p-3 font-medium">{r.name}<div className="text-[11px] text-muted">{r.email}</div></td>
                <td className="p-3">{r.sessionsDone} / {totalSessions}</td>
                <td className="p-3">{r.practicalsDone} / {totalPracticals}</td>
                <td className="p-3">{r.alasDone} / {totalAlas} ({r.alaMarks}/50)</td>
                <td className="p-3">{r.quizzes} ({r.quizAvg})</td>
                <td className="p-3">{r.doubts}</td>
                <td className="p-3">{r.projectTitle} <span className="text-muted">({r.milestonesApproved} approved)</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
