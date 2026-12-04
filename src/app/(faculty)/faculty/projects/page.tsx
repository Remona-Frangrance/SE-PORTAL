import { prisma } from "@/lib/prisma";
import { PageTitle } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { reviewProjectMilestone } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyStudentProjects() {
  const projects = await prisma.studentProject.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      student: true,
      milestones: {
        include: { template: { include: { session: true } }, feedback: { orderBy: { createdAt: "desc" }, take: 1 } },
        orderBy: { template: { position: "asc" } },
      },
    },
  });

  const templates = await prisma.milestoneTemplate.findMany({
    orderBy: { position: "asc" },
    include: { session: true },
  });

  return (
    <div className="space-y-6">
      <PageTitle
        title={`Student Personal Projects (${projects.length})`}
        sub="Monitor each student's unique semester-long project across the 8 SE milestones (Sessions 1–45), inspect artifacts, and grade milestones."
      />

      <section className="rounded-xl border border-line bg-surface p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">Semester Milestone Roadmap</h3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {templates.map((t) => (
            <div key={t.id} className="rounded-lg border border-line bg-bg p-2.5">
              <p className="font-semibold">{t.title}</p>
              <p className="text-muted">Linked to Session {t.session.number}</p>
            </div>
          ))}
        </div>
      </section>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
          No students have started their personal project charter yet.
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => {
            const approved = p.milestones.filter((m) => m.status === "APPROVED").length;
            const sec = (p.sections as any) ?? {};
            return (
              <details key={p.id} className="rounded-xl border border-line bg-surface p-5">
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-base">{p.title}</h3>
                    <p className="text-xs text-muted">
                      {p.student.name} ({p.student.rollNo ?? p.student.email}) · Showcase: {p.showcaseEnabled ? "Enabled" : "Draft"} · Approved Milestones: {approved} / {templates.length}
                    </p>
                  </div>
                  <span className="rounded bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                    {Math.round((approved / Math.max(1, templates.length)) * 100)}% Complete
                  </span>
                </summary>

                <div className="mt-4 space-y-4 border-t border-line pt-4 text-sm">
                  <div className="grid gap-3 md:grid-cols-3 text-xs">
                    <div className="rounded-lg bg-bg p-3"><strong>Problem Statement:</strong><p className="mt-1 text-muted">{p.problemStatement ?? "—"}</p></div>
                    <div className="rounded-lg bg-bg p-3"><strong>Target Users:</strong><p className="mt-1 text-muted">{p.targetUsers ?? "—"}</p></div>
                    <div className="rounded-lg bg-bg p-3"><strong>Proposed Solution:</strong><p className="mt-1 text-muted">{p.solution ?? "—"}</p></div>
                  </div>
                  {sec.processModel && (
                    <p className="rounded-lg bg-bg p-3 text-xs"><strong>Chosen Process Model:</strong> {sec.processModel}</p>
                  )}

                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Milestone Evaluations</h4>
                    {p.milestones.map((m) => (
                      <div key={m.id} className="rounded-lg border border-line bg-bg p-3 space-y-2 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold">{m.template.title} (Session {m.template.session.number})</span>
                          <span className="rounded bg-surface px-2 py-0.5 font-medium">{m.status} {m.marks !== null && `· ${m.marks} marks`}</span>
                        </div>
                        {(m.content as any)?.notes && <p className="whitespace-pre-line rounded bg-surface p-2">{(m.content as any).notes}</p>}
                        {(m.content as any)?.artifactUrl && (
                          <a href={(m.content as any).artifactUrl} target="_blank" rel="noreferrer" className="text-brand underline block">
                            {(m.content as any).artifactUrl}
                          </a>
                        )}
                        <ActionForm action={reviewProjectMilestone} successMessage="Milestone review saved & student notified!" className="grid gap-2 md:grid-cols-[150px_90px_1fr_auto]">
                          <input type="hidden" name="milestoneId" value={m.id} />
                          <select name="status" defaultValue={m.status} className="input !py-1 text-xs">
                            <option value="APPROVED">Approve</option>
                            <option value="CHANGES_REQUESTED">Request Changes</option>
                            <option value="IN_PROGRESS">In Progress</option>
                          </select>
                          <input name="marks" type="number" min={0} max={50} defaultValue={m.marks ?? 10} className="input !py-1 text-xs" />
                          <input name="feedback" defaultValue={m.feedback[0]?.body ?? ""} placeholder="Milestone evaluation feedback..." required className="input !py-1 text-xs" />
                          <button type="submit" className="btn !py-1 text-xs">Save Review</button>
                        </ActionForm>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </div>
  );
}
