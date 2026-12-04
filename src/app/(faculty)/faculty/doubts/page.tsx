import { prisma } from "@/lib/prisma";
import { PageTitle } from "@/components/ui";
import { ActionButton, ActionForm } from "@/components/action-form";
import { replyDoubt, updateDoubtStatus } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyDoubts({ searchParams }: { searchParams: { status?: string } }) {
  const statusFilter = searchParams.status?.trim();
  const doubts = await prisma.doubt.findMany({
    where: statusFilter ? { status: statusFilter as any } : undefined,
    orderBy: { updatedAt: "desc" },
    include: {
      student: true,
      session: true,
      replies: { include: { author: true }, orderBy: { createdAt: "asc" } },
    },
  });

  return (
    <div className="space-y-6">
      <PageTitle title="Doubt Management" sub="Respond to student doubts with explanations and resource links, and track Pending → In Progress → Answered → Resolved." />

      <div className="flex flex-wrap gap-2 text-xs">
        {["ALL", "PENDING", "IN_PROGRESS", "ANSWERED", "RESOLVED"].map((st) => (
          <a
            key={st}
            href={st === "ALL" ? "/faculty/doubts" : `/faculty/doubts?status=${st}`}
            className={`rounded-lg border px-3 py-1 font-medium ${(st === "ALL" && !statusFilter) || statusFilter === st ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}
          >
            {st}
          </a>
        ))}
      </div>

      {doubts.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
          No doubts found in this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {doubts.map((d) => (
            <div key={d.id} className="rounded-xl border border-line bg-surface p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{d.title}</h3>
                  <p className="text-xs text-muted">
                    {d.student.name} ({d.student.rollNo ?? d.student.email}) · {d.session ? `Session ${d.session.number}: ${d.session.title}` : "General"} · {d.createdAt.toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {(["PENDING", "IN_PROGRESS", "ANSWERED", "RESOLVED"] as const).map((st) => (
                    <ActionButton
                      key={st}
                      action={updateDoubtStatus.bind(null, d.id, st)}
                      className={`rounded border px-2 py-0.5 ${d.status === st ? "border-brand bg-brand/10 font-semibold text-brand" : "border-line"}`}
                    >
                      {st}
                    </ActionButton>
                  ))}
                </div>
              </div>

              <p className="rounded-lg bg-bg p-3 text-sm whitespace-pre-line">{d.body}</p>
              {d.attachments.length > 0 && (
                <div className="flex flex-wrap gap-2 text-xs">
                  {d.attachments.map((a, i) => <a key={i} href={a} target="_blank" rel="noreferrer" className="text-brand underline">Attachment {i + 1}</a>)}
                </div>
              )}

              {d.replies.length > 0 && (
                <div className="space-y-2 border-l-2 border-brand/30 pl-3 text-xs">
                  {d.replies.map((r) => (
                    <div key={r.id} className="rounded bg-bg p-2.5">
                      <p className="font-semibold">{r.author.name} ({r.author.role}) · {r.createdAt.toLocaleString()}</p>
                      <p className="mt-1 whitespace-pre-line text-sm">{r.body}</p>
                      {r.attachments.map((link, idx) => (
                        <a key={idx} href={link} target="_blank" rel="noreferrer" className="text-brand underline block mt-1">{link}</a>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              <ActionForm action={replyDoubt} resetOnSuccess successMessage="Reply sent and student notified!" className="grid gap-2 md:grid-cols-[1fr_240px_140px_auto] text-xs pt-2 border-t border-line">
                <input type="hidden" name="doubtId" value={d.id} />
                <input name="body" placeholder="Write faculty reply (notifies student)..." required minLength={2} className="input text-xs" />
                <input name="resourceLink" placeholder="Optional reference URL" className="input text-xs" />
                <select name="status" defaultValue="ANSWERED" className="input text-xs">
                  <option value="IN_PROGRESS">Mark In Progress</option>
                  <option value="ANSWERED">Mark Answered</option>
                  <option value="RESOLVED">Mark Resolved</option>
                </select>
                <button type="submit" className="btn text-xs">Send Reply</button>
              </ActionForm>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
