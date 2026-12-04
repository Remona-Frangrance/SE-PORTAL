import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { publishedOnlyWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { saveStudentProject, updateMilestoneSubmission } from "@/actions/student";

export const dynamic = "force-dynamic";

export default async function StudentPersonalProject() {
  const user = await requirePageRole("STUDENT");
  const pub = publishedOnlyWhere();

  const [project, templates, runningCase] = await Promise.all([
    prisma.studentProject.findUnique({
      where: { studentId: user.id },
      include: { milestones: { include: { feedback: { include: { author: true }, orderBy: { createdAt: "desc" }, take: 1 } } } },
    }),
    prisma.milestoneTemplate.findMany({ orderBy: { position: "asc" }, include: { session: { include: { unit: true } } } }),
    prisma.runningCase.findFirst({ where: pub }),
  ]);

  const mMap = new Map((project?.milestones ?? []).map((m) => [m.templateId, m]));
  const sec = (project?.sections as any) ?? {};
  const rcStages: any[] = (runningCase?.content as any)?.stages ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="One Running Case. One Personal Project."
          sub="Develop your unique semester-long software project step-by-step alongside the GMIU Smart Campus running case."
        />
        {project && (
          <Link href="/student/project/showcase" className="btn text-xs">
            Open Final Showcase Page →
          </Link>
        )}
      </div>

      {/* Personal Project Charter & SRS/Architecture/Testing Sections */}
      <section className="rounded-xl border border-line bg-surface p-5 space-y-4">
        <h2 className="text-lg font-semibold">My Personal Project Workspace</h2>
        <ActionForm action={saveStudentProject} successMessage="Project workspace saved!" className="grid gap-4 md:grid-cols-2 text-sm">
          <label className="md:col-span-2">
            Project Title (Unique Mini-Project Idea)
            <input name="title" required defaultValue={project?.title ?? ""} placeholder="e.g. CampusFit — Student Habit & Fitness Tracker" className="input mt-1" />
          </label>
          <label>
            Problem Statement
            <textarea name="problemStatement" rows={3} defaultValue={project?.problemStatement ?? ""} className="input mt-1 text-xs" />
          </label>
          <label>
            Proposed Solution
            <textarea name="solution" rows={3} defaultValue={project?.solution ?? ""} className="input mt-1 text-xs" />
          </label>
          <label>
            Target Users / Stakeholders
            <input name="targetUsers" defaultValue={project?.targetUsers ?? ""} placeholder="Students, Hostelers, Admins" className="input mt-1 text-xs" />
          </label>
          <label>
            Chosen Software Process Model (ALA 1)
            <input name="processModel" defaultValue={sec.processModel ?? ""} placeholder="Agile Scrum / Incremental / Prototyping + reason" className="input mt-1 text-xs" />
          </label>
          <label>
            Functional Requirements (one per line)
            <textarea
              name="functionalReqs"
              rows={4}
              defaultValue={Array.isArray(sec.functionalReqs) ? sec.functionalReqs.join("\n") : ""}
              placeholder="FR-1: The system shall..."
              className="input mt-1 text-xs"
            />
          </label>
          <label>
            Non-Functional Requirements (measurable, one per line)
            <textarea
              name="nonFunctionalReqs"
              rows={4}
              defaultValue={Array.isArray(sec.nonFunctionalReqs) ? sec.nonFunctionalReqs.join("\n") : ""}
              placeholder="NFR-1: Response time < 2s..."
              className="input mt-1 text-xs"
            />
          </label>
          <label>
            Architecture, ER & UML Design Notes
            <textarea name="architectureNotes" rows={3} defaultValue={sec.architectureNotes ?? ""} placeholder="MVC / Layered / Use Case / Class / Sequence notes" className="input mt-1 text-xs" />
          </label>
          <label>
            Test Cases & Quality Summary (ALA 4)
            <textarea name="testSummary" rows={3} defaultValue={sec.testSummary ?? ""} placeholder="EP, BVA, Positive/Negative coverage & defects fixed" className="input mt-1 text-xs" />
          </label>
          <label>
            WBS, Gantt Timeline & Risk Notes (ALA 2 & 5)
            <textarea name="wbsTimeline" rows={2} defaultValue={sec.wbsTimeline ?? ""} className="input mt-1 text-xs" />
          </label>
          <label>
            Diagram / Wireframe / Final Presentation Links
            <textarea name="diagramLinks" rows={2} defaultValue={sec.diagramLinks ?? ""} placeholder="Draw.io, Figma, GitHub, Slides links" className="input mt-1 text-xs" />
          </label>
          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs font-medium">
              <input type="checkbox" name="showcaseEnabled" defaultChecked={project?.showcaseEnabled ?? true} />
              Publish Portfolio Showcase Page
            </label>
            <button type="submit" className="btn text-xs">Save Project Workspace</button>
          </div>
        </ActionForm>
      </section>

      {/* Semester Milestones */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Semester Milestones Mapped to SE Sessions</h2>
        {!project && (
          <p className="rounded-lg border border-amber-400/40 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
            Save your Project Title above first to unlock milestone submissions.
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {templates.map((t) => {
            const sub = mMap.get(t.id);
            const content = (sub?.content as any) ?? {};
            return (
              <div key={t.id} className="rounded-xl border border-line bg-surface p-4 space-y-3 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-brand font-semibold">Unit {t.session.unit.number} · Session {t.session.number}</span>
                    <h3 className="font-semibold text-sm">{t.title}</h3>
                    <p className="text-muted mt-0.5">{t.description}</p>
                  </div>
                  <span className="rounded bg-bg px-2 py-0.5 font-semibold">{sub?.status ?? "NOT_STARTED"}</span>
                </div>

                {sub?.feedback && sub.feedback.length > 0 && (
                  <div className="rounded bg-brand/5 border border-brand/20 p-2">
                    <strong>Faculty ({sub.marks ?? "—"} marks):</strong> {sub.feedback[0].body}
                  </div>
                )}

                {project && (
                  <ActionForm action={updateMilestoneSubmission} className="space-y-2">
                    <input type="hidden" name="templateId" value={t.id} />
                    <textarea name="notes" rows={2} required minLength={2} defaultValue={content.notes ?? ""} placeholder="Milestone deliverable notes..." className="input text-xs" />
                    <input name="artifactUrl" type="url" defaultValue={content.artifactUrl ?? ""} placeholder="Artifact URL (https://... PDF / Draw.io / GitHub)" className="input text-xs" />
                    <div className="flex gap-2">
                      <button type="submit" name="action" value="progress" className="btn-ghost !py-1 text-xs">Save Progress</button>
                      <button type="submit" name="action" value="submit" className="btn !py-1 text-xs">Submit Milestone</button>
                    </div>
                  </ActionForm>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Common Running Case Reference */}
      {runningCase && (
        <section id="running-case" className="rounded-xl border border-line bg-surface p-6 space-y-4">
          <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">Faculty Running Case Reference</span>
          <h2 className="text-xl font-bold">{runningCase.title}</h2>
          <p className="text-sm text-muted">{runningCase.problemStatement}</p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rcStages.map((st: any, idx: number) => (
              <div key={idx} className="rounded-lg border border-line bg-bg p-4 space-y-2 text-xs">
                <div className="font-semibold text-brand">Module {st.unit} ({st.sessions})</div>
                <h3 className="font-bold text-sm">{st.title}</h3>
                <p className="text-muted">{st.summary}</p>
                <ul className="space-y-1 pt-1">
                  {(st.artifacts ?? []).map((a: string, i: number) => <li key={i}>• {a}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
