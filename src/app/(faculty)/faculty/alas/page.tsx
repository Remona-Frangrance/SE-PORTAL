import { prisma } from "@/lib/prisma";
import { PageTitle } from "@/components/ui";
import { StateBadge } from "@/components/publish-control";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionForm } from "@/components/action-form";
import { updateAla, gradeAlaSubmission } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyAlas() {
  const alas = await prisma.ala.findMany({
    orderBy: { number: "asc" },
    include: {
      sessions: { include: { session: true } },
      submissions: { include: { student: true, feedback: { orderBy: { createdAt: "desc" }, take: 1 } }, orderBy: { updatedAt: "desc" } },
    },
  });
  const seeTasks = await prisma.seeTask.findMany({ orderBy: { number: "asc" } });

  return (
    <div className="space-y-8">
      <PageTitle
        title="ALA & SEE Evaluation Management"
        sub="Manage all 5 Continuous Evaluation ALAs (10 marks each = 50 CCE) and 5 End-Semester Practical Tasks (20 marks each = 100 SEE)."
      />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Active Learning Assignments (ALA 1–5)</h2>
        {alas.map((a) => (
          <details key={a.id} className="rounded-xl border border-line bg-surface p-5">
            <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">ALA {a.number}: {a.title}</p>
                <p className="text-xs text-muted">
                  Type: {a.type} · Max Marks: {a.maxMarks ?? 10} · Mapped Sessions: {a.sessions.map((s) => `S${s.session.number}`).join(", ") || "—"} · Submissions: {a.submissions.length}
                </p>
              </div>
              <StateBadge state={a.publishState} at={a.publishAt} />
            </summary>

            <div className="mt-4 space-y-5 border-t border-line pt-4">
              <UniversalPublishControl model="ala" id={a.id} state={a.publishState} publishAt={a.publishAt} compact />

              <ActionForm action={updateAla} successMessage="ALA settings saved!" className="grid gap-3 md:grid-cols-2 text-xs">
                <input type="hidden" name="id" value={a.id} />
                <input name="title" defaultValue={a.title} required className="input text-xs font-medium" />
                <div className="grid grid-cols-3 gap-2">
                  <select name="type" defaultValue={a.type} className="input text-xs">
                    <option value="INDIVIDUAL">Individual</option>
                    <option value="GROUP">Group</option>
                    <option value="RESEARCH">Research</option>
                    <option value="CASE_STUDY">Case Study</option>
                    <option value="PRACTICAL">Practical</option>
                    <option value="PRESENTATION">Presentation</option>
                  </select>
                  <input name="maxMarks" type="number" defaultValue={a.maxMarks ?? 10} className="input text-xs" />
                  <input name="deadline" type="date" defaultValue={a.deadline ? a.deadline.toISOString().slice(0, 10) : ""} className="input text-xs" />
                </div>
                <textarea name="description" rows={2} defaultValue={a.description ?? ""} placeholder="Description" className="input text-xs" />
                <textarea name="instructions" rows={2} defaultValue={a.instructions ?? ""} placeholder="Step-by-step instructions" className="input text-xs" />
                <input name="submissionFormat" defaultValue={a.submissionFormat ?? ""} placeholder="Submission format" className="input text-xs" />
                <input name="criteria" defaultValue={a.criteria ?? ""} placeholder="Evaluation criteria" className="input text-xs" />
                <div className="md:col-span-2"><button type="submit" className="btn-ghost text-xs">Save ALA Settings</button></div>
              </ActionForm>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Student Submissions ({a.submissions.length})</h4>
                {a.submissions.length === 0 ? (
                  <p className="text-xs text-muted">No submissions yet.</p>
                ) : (
                  a.submissions.map((sub) => (
                    <div key={sub.id} className="rounded-lg border border-line bg-bg p-3 space-y-2 text-xs">
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong>{sub.student.name} ({sub.student.rollNo ?? sub.student.email})</strong>
                        <span>Status: <strong>{sub.status}</strong> {sub.marks !== null && `· Marks: ${sub.marks}/${a.maxMarks ?? 10}`}</span>
                      </div>
                      {sub.content && <p className="whitespace-pre-line rounded bg-surface p-2">{sub.content}</p>}
                      {sub.filePaths.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {sub.filePaths.map((u, idx) => (
                            <a key={idx} href={u} target="_blank" rel="noreferrer" className="text-brand underline">{u}</a>
                          ))}
                        </div>
                      )}
                      <ActionForm action={gradeAlaSubmission} successMessage="Grade saved & student notified!" className="grid gap-2 md:grid-cols-[120px_90px_1fr_auto]">
                        <input type="hidden" name="submissionId" value={sub.id} />
                        <select name="status" defaultValue={sub.status === "RETURNED" ? "RETURNED" : "REVIEWED"} className="input !py-1 text-xs">
                          <option value="REVIEWED">Graded / Reviewed</option>
                          <option value="RETURNED">Return for Revision</option>
                        </select>
                        <input name="marks" type="number" min={0} max={a.maxMarks ?? 10} defaultValue={sub.marks ?? a.maxMarks ?? 10} required className="input !py-1 text-xs" />
                        <input name="feedback" defaultValue={sub.feedback[0]?.body ?? ""} placeholder="Feedback..." required className="input !py-1 text-xs" />
                        <button type="submit" className="btn !py-1 text-xs">Save Grade</button>
                      </ActionForm>
                    </div>
                  ))
                )}
              </div>
            </div>
          </details>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">SEE Practical Examination Tasks (100 Marks Blueprint)</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {seeTasks.map((st) => {
            const criteria: any[] = Array.isArray(st.criteria) ? (st.criteria as any[]) : [];
            return (
              <div key={st.id} className="rounded-xl border border-line bg-surface p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">SEE {st.number} · {st.maxMarks} Marks</span>
                    <h3 className="mt-1 font-semibold">{st.title}</h3>
                  </div>
                  <UniversalPublishControl model="seeTask" id={st.id} state={st.publishState} publishAt={st.publishAt} compact />
                </div>
                <p className="text-xs text-muted">{st.description}</p>
                <p className="text-xs"><strong>Tools/Output:</strong> {st.toolsOutput} · <strong>Prep:</strong> {st.prepSessions}</p>
                {criteria.length > 0 && (
                  <ul className="space-y-1 rounded-lg bg-bg p-3 text-xs">
                    {criteria.map((c, idx) => (
                      <li key={idx}>• <strong>{c.criterion} ({c.marks}m):</strong> {c.description}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
