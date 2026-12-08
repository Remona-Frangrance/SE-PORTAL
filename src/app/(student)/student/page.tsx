import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere, publishedOnlyWhere, getPrimaryCourseSummary } from "@/lib/queries";
import { PageTitle, Stat } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function StudentDashboard() {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();
  const pub = publishedOnlyWhere();

  const [
    course,
    totalSessions,
    completedProgress,
    totalPracticals,
    submittedPracticals,
    alas,
    submittedAlas,
    unreadNotifs,
    openDoubts,
    project,
    liveQuizzes,
    runningCase,
    chapterPdfs,
    announcements,
  ] = await Promise.all([
    getPrimaryCourseSummary(),
    prisma.session.count({ where: { ...vis, unit: vis } }),
    prisma.studentProgress.findMany({ where: { studentId: user.id }, select: { sessionId: true } }),
    prisma.practical.count({ where: vis }),
    prisma.practicalSubmission.count({ where: { studentId: user.id, status: { in: ["SUBMITTED", "REVIEWED"] } } }),
    prisma.ala.findMany({ where: vis, orderBy: { number: "asc" } }),
    prisma.alaSubmission.findMany({ where: { studentId: user.id } }),
    prisma.notification.count({ where: { userId: user.id, readAt: null } }),
    prisma.doubt.count({ where: { studentId: user.id, status: { in: ["PENDING", "IN_PROGRESS", "ANSWERED"] } } }),
    prisma.studentProject.findUnique({ where: { studentId: user.id }, include: { milestones: true } }),
    prisma.quiz.findMany({ where: { ...pub, isLive: true } }),
    prisma.runningCase.findFirst({ where: pub }),
    prisma.learningMaterial.findMany({
      where: { ...vis, type: { in: ["PDF", "PPT"] }, session: { ...vis, unit: vis } },
      orderBy: [{ session: { unit: { number: "asc" } } }, { session: { number: "asc" } }],
      include: { session: { select: { number: true, unit: { select: { number: true, title: true } } } } },
    }),
    prisma.announcement.findMany({ take: 4, orderBy: { publishAt: "desc" } }),
  ]);

  const completedSessionsCount = new Set(completedProgress.map((p) => p.sessionId)).size;
  const alaSubMap = new Map(submittedAlas.map((s) => [s.alaId, s]));
  const approvedMilestones = project?.milestones.filter((m) => m.status === "APPROVED").length ?? 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title={`Welcome, ${user.name}`}
          sub={course ? `${course.code}: ${course.title} · Roll No: ${user.rollNo ?? "—"}` : "Software Engineering Student Portal"}
        />
        <Link href="/student/live" className="btn text-xs">
          Join Live Quiz {liveQuizzes[0]?.joinCode ? `(${liveQuizzes[0].joinCode})` : ""}
        </Link>
      </div>

      {/* Highlight Banner for Interactive POE Activities */}
      <section className="rounded-xl border border-indigo-500/30 bg-gradient-to-r from-indigo-600/10 via-violet-500/10 to-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-sm font-bold text-ink">Interactive Session Activities · Predict → Observe → Explain (POE)</p>
          <p className="text-xs text-muted">Complete guided pause-and-predict experiments for every session and submit your feedback as participation evidence.</p>
        </div>
        <Link href="/student/activities" prefetch={false} className="btn text-xs">
          Launch Interactive Activities →
        </Link>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat tone="indigo" label="Sessions Explored" value={`${completedSessionsCount} / ${totalSessions}`} />
        <Stat tone="emerald" label="Practicals Completed" value={`${submittedPracticals} / ${totalPracticals}`} />
        <Stat tone="amber" label="ALAs Submitted" value={`${submittedAlas.filter((a) => ["SUBMITTED", "REVIEWED"].includes(a.status)).length} / ${alas.length}`} />
        <Stat tone="rose" label="Unread Notifications" value={unreadNotifs} />
      </div>

      {/* Live Quiz + Personal Mini-Project + Running Case */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-indigo-500/25 bg-gradient-to-br from-indigo-500/10 via-surface to-surface p-5 shadow-sm space-y-3">
          <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold text-white">Personal Project Workspace</span>
          <h2 className="font-semibold text-base">{project ? project.title : "Start Your Personal SE Project"}</h2>
          <p className="text-xs text-muted">
            {project
              ? `${approvedMilestones} milestones approved. Build SRS, UML diagrams, test suite & showcase across the semester.`
              : "Choose your unique mini-project idea from Session 1 and grow it through Requirements, UML, Testing & PM milestones."}
          </p>
          <div className="flex gap-2 pt-1">
            <Link href="/student/project" className="btn text-xs">Open My Project</Link>
            {project && <Link href="/student/project/showcase" className="btn-ghost text-xs">View Showcase</Link>}
          </div>
        </section>

        <section className="rounded-xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-surface to-surface p-5 shadow-sm space-y-3">
          <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white">Interactive Practical Studio</span>
          <h2 className="font-semibold text-base">75 Interactive Labs & Virtual Tools</h2>
          <p className="text-xs text-muted">
            Draw SDLC, ER, UML, WBS & CPM diagrams, edit Gantt & Kanban sprints, compute LOC/Function Points, write SRS & run EP/BVA tests directly inside the portal.
          </p>
          <Link href="/student/practicals" className="btn-ghost inline-block text-xs">Open Practical Workspace →</Link>
        </section>

        <section className="rounded-xl border border-violet-500/25 bg-gradient-to-br from-violet-500/10 via-surface to-surface p-5 shadow-sm space-y-3">
          <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-xs font-semibold text-white">Running Case Study</span>
          <h2 className="font-semibold text-base">{runningCase?.title ?? "GMIU Smart Campus SMS"}</h2>
          <p className="text-xs text-muted">
            {runningCase?.problemStatement?.slice(0, 150) ?? "Reference walkthrough demonstrated across Modules 1–5."}...
          </p>
          <Link href="/student/project#running-case" className="btn-ghost inline-block text-xs">Study Running Case →</Link>
        </section>
      </div>

      {/* ALAs Overview + Announcements */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">All 5 ALAs (50 CCE Marks)</h2>
            <Link href="/student/alas" className="text-xs text-brand hover:underline">Manage all →</Link>
          </div>
          <ul className="divide-y divide-line text-sm">
            {alas.map((a) => {
              const sub = alaSubMap.get(a.id);
              return (
                <li key={a.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">ALA {a.number}: {a.title}</p>
                    <p className="text-xs text-muted">{a.maxMarks ?? 10} Marks · {a.submissionFormat ?? a.type}</p>
                  </div>
                  <span className="rounded bg-bg px-2 py-0.5 text-xs font-medium">{sub?.status ?? "NOT_STARTED"}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Latest Announcements & Doubts ({openDoubts} open)</h2>
            <Link href="/student/notifications" className="text-xs text-brand hover:underline">View notifications →</Link>
          </div>
          {announcements.length === 0 ? (
            <p className="text-sm text-muted">No announcements posted yet.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {announcements.map((a) => (
                <li key={a.id} className="py-2.5">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="rounded bg-brand/10 px-1.5 py-0.5 font-semibold text-brand">{a.kind}</span>
                    <span>{a.publishAt.toLocaleDateString()}</span>
                  </div>
                  <p className="mt-1 font-medium">{a.title}</p>
                  <p className="text-xs text-muted">{a.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Chapter / Unit PPTs, PDFs & Study Material */}
      <section className="rounded-xl border border-rose-500/25 bg-gradient-to-br from-rose-500/5 via-surface to-indigo-500/5 p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold">Chapter PPTs, PDFs &amp; Study Material ({chapterPdfs.length})</h2>
            <p className="text-xs text-muted">Download Chapter 1, Chapter 2, Chapter 3 PowerPoint slides (.ppt/.pptx) and PDFs shared by your faculty.</p>
          </div>
          <Link href="/student/materials" prefetch={false} className="btn text-xs">
            Open All Chapter Slides &amp; PDFs →
          </Link>
        </div>
        {chapterPdfs.length === 0 ? (
          <p className="text-xs text-muted">No Chapter PPTs or PDFs have been uploaded by your faculty yet. Check Chapter PPTs &amp; Notes for unit study notes.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 text-xs">
            {chapterPdfs.map((m) => (
              <div key={m.id} className="rounded-lg border border-line bg-surface p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-rose-500/15 px-2 py-0.5 font-semibold text-rose-600 dark:text-rose-300">
                    Chapter {m.session.unit.number} · {m.type}
                  </span>
                  <span className="text-muted">S{m.session.number}</span>
                </div>
                <p className="font-semibold text-ink">{m.title}</p>
                {m.url && (
                  <div className="flex gap-2">
                    {m.type === "PDF" ? (
                      <Link href={`/student/materials?view=${m.id}`} prefetch={false} className="text-brand font-medium hover:underline">
                        Preview PDF
                      </Link>
                    ) : (
                      <a href={m.url} download className="text-brand font-medium hover:underline">
                        Download PPT
                      </a>
                    )}
                    <a href={m.url} download className="text-muted hover:text-ink underline">
                      Download
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
