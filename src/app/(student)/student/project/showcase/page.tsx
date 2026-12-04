import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { PageTitle, Empty } from "@/components/ui";
import { PrintButton } from "@/components/print-button";

export const dynamic = "force-dynamic";

export default async function StudentProjectShowcase() {
  const user = await requirePageRole("STUDENT");
  const project = await prisma.studentProject.findUnique({
    where: { studentId: user.id },
    include: {
      course: true,
      milestones: { include: { template: { include: { session: true } } }, orderBy: { template: { position: "asc" } } },
    },
  });

  if (!project) {
    return (
      <div className="space-y-4">
        <Link href="/student/project" className="text-xs text-brand hover:underline">← Back to My Project</Link>
        <Empty title="No project created yet" body="Save your project charter in My Project to generate your semester showcase portfolio." />
      </div>
    );
  }

  const sec = (project.sections as any) ?? {};

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/student/project" className="text-xs font-medium text-brand hover:underline">← Edit Project Workspace</Link>
        <PrintButton label="Export Showcase as PDF" />
      </div>

      <header className="rounded-2xl border border-line bg-surface p-6 space-y-2">
        <span className="rounded bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">
          {project.course.code} Capstone Showcase · {user.name} ({user.rollNo ?? user.email})
        </span>
        <h1 className="text-2xl font-bold">{project.title}</h1>
        <p className="text-sm text-muted">{project.problemStatement}</p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted">
          <span><strong>Target Users:</strong> {project.targetUsers || "—"}</span>
          <span><strong>Process Model:</strong> {sec.processModel || "—"}</span>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">Proposed Solution</h2>
          <p className="text-sm text-muted whitespace-pre-line">{project.solution || "—"}</p>
        </section>
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">Architecture & Modeling Artifacts</h2>
          <p className="text-sm text-muted whitespace-pre-line">{sec.architectureNotes || "—"}</p>
          {sec.diagramLinks && <p className="text-xs text-brand break-all pt-1">{sec.diagramLinks}</p>}
        </section>
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">Functional Requirements</h2>
          <ul className="list-disc pl-5 text-xs text-muted space-y-1">
            {(sec.functionalReqs ?? []).length ? sec.functionalReqs.map((r: string, i: number) => <li key={i}>{r}</li>) : <li>Not listed yet.</li>}
          </ul>
        </section>
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">Non-Functional Requirements</h2>
          <ul className="list-disc pl-5 text-xs text-muted space-y-1">
            {(sec.nonFunctionalReqs ?? []).length ? sec.nonFunctionalReqs.map((r: string, i: number) => <li key={i}>{r}</li>) : <li>Not listed yet.</li>}
          </ul>
        </section>
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">Testing & Quality Summary</h2>
          <p className="text-sm text-muted whitespace-pre-line">{sec.testSummary || "—"}</p>
        </section>
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">WBS, Schedule & Risk Plan</h2>
          <p className="text-sm text-muted whitespace-pre-line">{sec.wbsTimeline || "—"}</p>
        </section>
      </div>

      <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
        <PageTitle title="Development Journey & Milestone Log" />
        <div className="grid gap-3 md:grid-cols-2">
          {project.milestones.map((m) => (
            <div key={m.id} className="rounded-lg border border-line bg-bg p-3 text-xs space-y-1">
              <div className="flex justify-between font-semibold">
                <span>{m.template.title} (Session {m.template.session.number})</span>
                <span className="text-brand">{m.status} {m.marks !== null && `· ${m.marks}m`}</span>
              </div>
              <p className="text-muted">{(m.content as any)?.notes ?? "No milestone notes submitted."}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
