import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { submitAlaWork } from "@/actions/student";

export const dynamic = "force-dynamic";

export default async function StudentAlas() {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();

  const [alas, subs, seeTasks] = await Promise.all([
    prisma.ala.findMany({ where: vis, orderBy: { number: "asc" }, include: { sessions: { include: { session: true } } } }),
    prisma.alaSubmission.findMany({
      where: { studentId: user.id },
      include: { feedback: { include: { author: true }, orderBy: { createdAt: "desc" } } },
    }),
    prisma.seeTask.findMany({ where: vis, orderBy: { number: "asc" } }),
  ]);

  const subMap = new Map(subs.map((s) => [s.alaId, s]));

  return (
    <div className="space-y-8">
      <PageTitle
        title="Active Learning Assignments (ALA 1–5) & SEE Tasks"
        sub="Complete all 5 Continuous Comprehensive Evaluation (CCE) ALAs (10 marks each = 50 marks) and review SEE Practical Exam Tasks (100 marks)."
      />

      <section className="space-y-4">
        {alas.map((a) => {
          const sub = subMap.get(a.id);
          return (
            <details key={a.id} open={!sub || sub.status === "RETURNED"} className="rounded-xl border border-line bg-surface p-5">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">ALA {a.number} · {a.maxMarks ?? 10} Marks</span>
                    <span className="text-muted">{a.type}</span>
                    {a.deadline && <span className="text-muted">Due {a.deadline.toLocaleDateString()}</span>}
                  </div>
                  <h2 className="mt-1 font-semibold text-base">{a.title}</h2>
                </div>
                <span className="rounded bg-bg px-2.5 py-1 text-xs font-semibold">
                  {sub?.status ?? "NOT_STARTED"} {sub?.marks !== null && sub?.marks !== undefined ? `· ${sub.marks}/${a.maxMarks ?? 10}` : ""}
                </span>
              </summary>

              <div className="mt-4 space-y-4 border-t border-line pt-4 text-sm">
                <p className="text-muted">{a.description}</p>
                <div className="grid gap-3 md:grid-cols-2 text-xs">
                  {a.instructions && (
                    <div className="rounded-lg bg-bg p-3">
                      <strong>Instructions:</strong>
                      <p className="mt-1 whitespace-pre-line text-muted">{a.instructions}</p>
                    </div>
                  )}
                  <div className="rounded-lg bg-bg p-3 space-y-1.5">
                    <p><strong>Submission Format:</strong> {a.submissionFormat ?? "PDF / Portal Entry"}</p>
                    {a.criteria && <p className="whitespace-pre-line text-muted"><strong>Criteria:</strong>{"\n"}{a.criteria}</p>}
                    {a.resources && <p className="text-muted"><strong>Resources:</strong> {a.resources}</p>}
                  </div>
                </div>

                {sub?.feedback && sub.feedback.length > 0 && (
                  <div className="rounded-lg border border-brand/30 bg-brand/5 p-3 text-xs space-y-1">
                    <strong>Faculty Feedback ({sub.feedback[0].author.name}):</strong>
                    <p>{sub.feedback[0].body}</p>
                  </div>
                )}

                <ActionForm action={submitAlaWork} className="space-y-3">
                  <input type="hidden" name="alaId" value={a.id} />
                  <textarea
                    name="content"
                    rows={4}
                    required
                    minLength={5}
                    defaultValue={sub?.content ?? ""}
                    placeholder="Write your complete ALA response, model justification, risk scenario, module notes, test table, or comparative report..."
                    className="input text-sm"
                  />
                  <input
                    name="artifactUrl"
                    type="url"
                    defaultValue={sub?.filePaths?.[0] ?? ""}
                    placeholder="Optional external file URL (https://... PDF / Draw.io / Google Doc / GitHub link)"
                    className="input text-xs"
                  />
                  <div className="flex gap-2">
                    <button type="submit" name="action" value="draft" className="btn-ghost text-xs">Save Draft</button>
                    <button type="submit" name="action" value="submit" className="btn text-xs">
                      {sub?.status === "SUBMITTED" ? "Resubmit ALA" : "Submit ALA"}
                    </button>
                  </div>
                </ActionForm>
              </div>
            </details>
          );
        })}
      </section>

      {seeTasks.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">SEE Practical Examination Blueprint (20 Marks Each)</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {seeTasks.map((st) => {
              const crit: any[] = Array.isArray(st.criteria) ? (st.criteria as any[]) : [];
              return (
                <div key={st.id} className="rounded-xl border border-line bg-surface p-5 space-y-2 text-xs">
                  <span className="rounded bg-bg px-2 py-0.5 font-semibold text-brand">SEE {st.number} · {st.maxMarks} Marks</span>
                  <h3 className="text-sm font-semibold">{st.title}</h3>
                  <p className="text-muted">{st.description}</p>
                  <p><strong>Tools / Output:</strong> {st.toolsOutput}</p>
                  {crit.length > 0 && (
                    <ul className="space-y-1 rounded bg-bg p-2.5">
                      {crit.map((c, i) => <li key={i}>• <strong>{c.criterion} ({c.marks}m):</strong> {c.description}</li>)}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
