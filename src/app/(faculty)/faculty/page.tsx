import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageTitle, Stat } from "@/components/ui";
import { ModuleProgressChart } from "@/components/analytics-charts";

export const dynamic = "force-dynamic";

export default async function FacultyDashboard() {
  const [
    course,
    students,
    units,
    sessions,
    conductedSessions,
    practicals,
    submittedPracticals,
    alas,
    alaSubs,
    quizResponses,
    openDoubts,
    projects,
    recentDoubts,
    recentSubs,
    unitBreakdown,
  ] = await Promise.all([
    prisma.course.findFirst({ orderBy: { createdAt: "asc" }, select: { code: true, title: true, facultyName: true, academicYear: true } }),
    prisma.user.count({ where: { role: "STUDENT", isActive: true } }),
    prisma.unit.count(),
    prisma.session.count(),
    prisma.sessionTracker.count({ where: { status: "CONDUCTED" } }),
    prisma.practical.count(),
    prisma.practicalSubmission.count({ where: { status: { in: ["SUBMITTED", "REVIEWED"] } } }),
    prisma.ala.count(),
    prisma.alaSubmission.count({ where: { status: { in: ["SUBMITTED", "REVIEWED"] } } }),
    prisma.quizResponse.count(),
    prisma.doubt.count({ where: { status: { in: ["PENDING", "IN_PROGRESS"] } } }),
    prisma.studentProject.count(),
    prisma.doubt.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { student: { select: { name: true } }, session: { select: { number: true } } } }),
    prisma.practicalSubmission.findMany({ take: 5, orderBy: { updatedAt: "desc" }, include: { student: { select: { name: true } }, practical: { select: { number: true, title: true } } } }),
    prisma.unit.findMany({
      orderBy: { number: "asc" },
      include: {
        sessions: {
          select: {
            id: true,
            tracker: { select: { status: true } },
            _count: { select: { practicals: true } },
          },
        },
      },
    }),
  ]);

  const chartData = unitBreakdown.map((u) => ({
    name: `Unit ${u.number}`,
    primary: u.sessions.filter((s) => s.tracker?.status === "CONDUCTED").length,
    secondary: u.sessions.length,
    primaryLabel: "Conducted Sessions",
    secondaryLabel: "Planned Sessions",
  }));

  return (
    <div className="space-y-8">
      <PageTitle
        title={course ? `${course.code} — Faculty Control Center` : "Faculty Dashboard"}
        sub={course ? `${course.title} · Faculty: ${course.facultyName ?? "Course Faculty"} (${course.academicYear ?? ""})` : "Manage syllabus, course file, practicals, ALAs, doubts, and student projects."}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat tone="indigo" label="Active Students" value={students} />
        <Stat tone="violet" label="Units & Micro Sessions" value={`${units} / ${sessions}`} />
        <Stat tone="emerald" label="Conducted vs Planned" value={`${conductedSessions} / ${sessions}`} />
        <Stat tone="sky" label="Practicals & Submissions" value={`${submittedPracticals} / ${practicals}`} />
        <Stat tone="amber" label="ALA Submissions" value={`${alaSubs} / ${alas * Math.max(1, students)}`} />
        <Stat tone="rose" label="Exit Ticket & Quiz Responses" value={quizResponses} />
        <Stat tone="amber" label="Active Doubts" value={openDoubts} />
        <Stat tone="emerald" label="Student Mini-Projects" value={projects} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Module-Wise Session Execution (Planned vs Conducted)</h2>
            <Link href="/faculty/micro-session-plans" className="text-xs font-medium text-brand hover:underline">
              Open Session Tracker →
            </Link>
          </div>
          <ModuleProgressChart data={chartData} />
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Quick Management Shortcuts</h2>
          <div className="grid grid-cols-2 gap-2.5 text-sm">
            {[
              { href: "/faculty/course-file", label: "Course File (A–Z)" },
              { href: "/faculty/micro-session-plans", label: "Micro Session Plans" },
              { href: "/faculty/practicals", label: "75 Practicals & Grading" },
              { href: "/faculty/alas", label: "5 ALAs & 5 SEE Tasks" },
              { href: "/faculty/exit-tickets", label: "Live Quiz & Exit Tickets" },
              { href: "/faculty/doubts", label: "Resolve Doubts" },
              { href: "/faculty/running-case", label: "GMIU Running Case" },
              { href: "/faculty/projects", label: "Mini-Projects Review" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg border border-line bg-bg px-3 py-2.5 font-medium hover:border-brand hover:text-brand">
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent Student Doubts</h2>
            <Link href="/faculty/doubts" className="text-xs text-brand hover:underline">Manage all →</Link>
          </div>
          {recentDoubts.length === 0 ? (
            <p className="text-sm text-muted">No doubts submitted yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentDoubts.map((d) => (
                <li key={d.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium truncate">{d.title}</p>
                    <p className="text-xs text-muted">{d.student.name} · {d.session ? `Session ${d.session.number}` : "General"}</p>
                  </div>
                  <span className="rounded bg-bg px-2 py-0.5 text-xs font-medium">{d.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent Practical Submissions</h2>
            <Link href="/faculty/practicals" className="text-xs text-brand hover:underline">Review all →</Link>
          </div>
          {recentSubs.length === 0 ? (
            <p className="text-sm text-muted">No practical submissions yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {recentSubs.map((s) => (
                <li key={s.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium truncate">P{s.practical.number}: {s.practical.title}</p>
                    <p className="text-xs text-muted">{s.student.name}</p>
                  </div>
                  <span className="rounded bg-bg px-2 py-0.5 text-xs font-medium">{s.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
