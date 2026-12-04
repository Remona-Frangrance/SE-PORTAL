import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { submitDoubt, addStudentDoubtFollowUp } from "@/actions/student";

export const dynamic = "force-dynamic";

export default async function StudentDoubts() {
  const user = await requirePageRole("STUDENT");
  const [doubts, sessions] = await Promise.all([
    prisma.doubt.findMany({
      where: { studentId: user.id },
      orderBy: { updatedAt: "desc" },
      include: { session: true, replies: { include: { author: true }, orderBy: { createdAt: "asc" } } },
    }),
    prisma.session.findMany({ where: visibleWhere(), orderBy: { number: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <PageTitle title="My Doubts & Clarifications" sub="Ask questions linked to specific units or sessions, attach reference links, and track faculty responses." />

      <ActionForm
        action={submitDoubt}
        resetOnSuccess
        successMessage="Doubt submitted to faculty! Your instructor can now reply from Doubt Management."
        className="grid gap-3 rounded-xl border border-line bg-surface p-5 md:grid-cols-2 text-sm"
      >
        <input name="title" placeholder="Doubt title / question summary" required minLength={2} className="input" />
        <select name="sessionId" className="input">
          <option value="">General Subject Doubt</option>
          {sessions.map((s) => <option key={s.id} value={s.id}>Session {s.number}: {s.title}</option>)}
        </select>
        <textarea name="body" rows={3} placeholder="Explain your question, diagram confusion, or error..." required minLength={2} className="input md:col-span-2" />
        <input name="attachmentUrl" placeholder="Screenshot / Drive / Draw.io link (optional)" className="input md:col-span-2 text-xs" />
        <div><button type="submit" className="btn text-xs">Submit Doubt</button></div>
      </ActionForm>

      {doubts.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
          You have not submitted any doubts yet.
        </div>
      ) : (
        <div className="space-y-4">
          {doubts.map((d) => (
            <div key={d.id} className="rounded-xl border border-line bg-surface p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{d.title}</h3>
                  <p className="text-xs text-muted">{d.session ? `Session ${d.session.number}: ${d.session.title}` : "General"} · {d.createdAt.toLocaleString()}</p>
                </div>
                <span className="rounded bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">{d.status}</span>
              </div>
              <p className="rounded-lg bg-bg p-3 text-sm whitespace-pre-line">{d.body}</p>
              {d.replies.length > 0 && (
                <div className="space-y-2 border-l-2 border-accent/40 pl-3 text-xs">
                  {d.replies.map((r) => (
                    <div key={r.id} className="rounded bg-bg p-2.5">
                      <p className="font-semibold">{r.author.name} ({r.author.role}) · {r.createdAt.toLocaleString()}</p>
                      <p className="mt-1 text-sm whitespace-pre-line">{r.body}</p>
                      {r.attachments.map((link, idx) => (
                        <a key={idx} href={link} target="_blank" rel="noreferrer" className="text-brand underline block mt-1">{link}</a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              <ActionForm action={addStudentDoubtFollowUp} resetOnSuccess successMessage="Reply posted!" className="flex flex-wrap gap-2 pt-2 border-t border-line">
                <input type="hidden" name="doubtId" value={d.id} />
                <input name="body" placeholder="Add follow-up reply..." required className="input flex-1 text-xs" />
                <button type="submit" className="btn-ghost text-xs">Reply</button>
              </ActionForm>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
