import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getPrimaryCourseSummary, getCachedSessionsSummary } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { StateBadge } from "@/components/publish-control";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionForm } from "@/components/action-form";
import { updatePractical, reviewPracticalSubmission, addPractical } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyPracticals({ searchParams }: { searchParams: { unit?: string; view?: string; page?: string } }) {
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;
  const tab = searchParams.view === "submissions" ? "submissions" : "catalog";
  const page = Math.max(1, Number(searchParams.page) || 1);
  const pageSize = unitFilter ? 50 : 20;
  const where = unitFilter ? { unitNumber: unitFilter } : undefined;

  const [course, sessions, totalPracticals, practicals, submissions] = await Promise.all([
    getPrimaryCourseSummary(),
    getCachedSessionsSummary(),
    prisma.practical.count({ where }),
    prisma.practical.findMany({
      where,
      orderBy: { number: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { _count: { select: { submissions: true } }, session: { select: { number: true } } },
    }),
    tab === "submissions"
      ? prisma.practicalSubmission.findMany({
          orderBy: { updatedAt: "desc" },
          include: { practical: { select: { number: true, title: true } }, student: { select: { name: true, rollNo: true, email: true } }, feedback: { orderBy: { createdAt: "desc" }, take: 1 } },
        })
      : Promise.resolve([]),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalPracticals / pageSize));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Practical Management (P1–P75)"
          sub="Full GMIU Lab Manuals, software tools, interactive workbench configuration, selective publishing, and student submission grading."
        />
        <div className="flex gap-2">
          <Link href="/faculty/practicals" className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${tab === "catalog" ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>
            All Practicals ({totalPracticals})
          </Link>
          <Link href="/faculty/practicals?view=submissions" className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${tab === "submissions" ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>
            Student Submissions
          </Link>
        </div>
      </div>

      {tab === "submissions" ? (
        <div className="space-y-4">
          {submissions.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
              No student practical submissions yet.
            </div>
          ) : (
            submissions.map((sub) => (
              <div key={sub.id} className="rounded-xl border border-line bg-surface p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">P{sub.practical.number}: {sub.practical.title}</p>
                    <p className="text-xs text-muted">
                      Student: {sub.student.name} ({sub.student.rollNo ?? sub.student.email}) · Status: <strong>{sub.status}</strong>
                    </p>
                  </div>
                  <span className="text-xs text-muted">Updated {sub.updatedAt.toLocaleString()}</span>
                </div>
                <pre className="max-h-40 overflow-auto rounded-lg border border-line bg-bg p-3 text-xs">
                  {JSON.stringify(sub.workspace, null, 2)}
                </pre>
                <ActionForm action={reviewPracticalSubmission} successMessage="Practical review saved & student notified!" className="grid gap-2 md:grid-cols-[140px_110px_1fr_auto]">
                  <input type="hidden" name="submissionId" value={sub.id} />
                  <select name="status" defaultValue={sub.status === "RETURNED" ? "RETURNED" : "REVIEWED"} className="input !py-1.5 text-xs">
                    <option value="REVIEWED">Approve / Reviewed</option>
                    <option value="RETURNED">Request Changes</option>
                  </select>
                  <input name="marks" type="number" min={0} max={20} defaultValue={sub.feedback[0]?.marks ?? 10} placeholder="Marks" className="input !py-1.5 text-xs" />
                  <input name="feedback" placeholder="Faculty feedback comment..." required defaultValue={sub.feedback[0]?.body ?? ""} className="input !py-1.5 text-xs" />
                  <button type="submit" className="btn !py-1.5 text-xs">Save Review</button>
                </ActionForm>
              </div>
            ))
          )}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5 text-xs">
              <Link href="/faculty/practicals" className={`rounded border px-2.5 py-1 ${!unitFilter ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>All</Link>
              {[1, 2, 3, 4, 5].map((u) => (
                <Link key={u} href={`/faculty/practicals?unit=${u}`} className={`rounded border px-2.5 py-1 ${unitFilter === u ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>
                  Unit {u}
                </Link>
              ))}
            </div>
          </div>

          {course && (
            <details className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm font-semibold">+ Add Custom Practical</summary>
              <ActionForm action={addPractical} resetOnSuccess successMessage="Custom practical created!" className="mt-3 grid gap-2.5 md:grid-cols-3 text-xs">
                <input type="hidden" name="courseId" value={course.id} />
                <input name="number" type="number" min={76} defaultValue={76} required className="input" placeholder="P#" />
                <input name="unitNumber" type="number" min={1} max={5} defaultValue={1} required className="input" placeholder="Unit #" />
                <select name="sessionId" className="input">
                  {sessions.map((s) => <option key={s.id} value={s.id}>Session {s.number}</option>)}
                </select>
                <input name="title" placeholder="Practical title" required className="input md:col-span-2" />
                <input name="toolsUsed" placeholder="Tools used (e.g. Draw.io, Excel)" className="input" />
                <textarea name="aim" rows={2} placeholder="Aim" className="input md:col-span-3" />
                <div><button type="submit" className="btn text-xs">Create Practical</button></div>
              </ActionForm>
            </details>
          )}

          <div className="space-y-3">
            {practicals.map((p) => (
              <details key={p.id} className="rounded-xl border border-line bg-surface p-4">
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-sm">P{p.number}: {p.title}</span>
                    <p className="text-xs text-muted">
                      Unit {p.unitNumber ?? "—"} · Session(s) {p.sessionNumbers ?? p.session?.number ?? "—"} · Tools: {p.toolsUsed ?? "—"} · Studio: <strong>{p.toolType}</strong> · {p._count.submissions} submissions
                    </p>
                  </div>
                  <StateBadge state={p.publishState} at={p.publishAt} />
                </summary>
                <div className="mt-4 space-y-4 border-t border-line pt-4">
                  <UniversalPublishControl model="practical" id={p.id} state={p.publishState} publishAt={p.publishAt} compact />
                  <ActionForm action={updatePractical} successMessage="Lab manual changes saved!" className="grid gap-2.5 text-xs">
                    <input type="hidden" name="id" value={p.id} />
                    <div className="grid gap-2 md:grid-cols-3">
                      <input name="title" defaultValue={p.title} required className="input md:col-span-2 text-xs" />
                      <input name="toolsUsed" defaultValue={p.toolsUsed ?? ""} placeholder="Tools used" className="input text-xs" />
                    </div>
                    <textarea name="aim" rows={2} defaultValue={p.aim ?? ""} placeholder="Aim" className="input text-xs" />
                    <textarea name="theory" rows={3} defaultValue={p.theory ?? ""} placeholder="Theory" className="input text-xs" />
                    <textarea name="instructions" rows={3} defaultValue={p.instructions ?? ""} placeholder="Procedure" className="input text-xs" />
                    <div className="grid gap-2 md:grid-cols-2">
                      <input name="toolType" defaultValue={p.toolType ?? "REPORT"} placeholder="Studio type" className="input text-xs" />
                      <input name="conclusion" defaultValue={p.conclusion ?? ""} placeholder="Conclusion" className="input text-xs" />
                    </div>
                    <div><button type="submit" className="btn-ghost text-xs">Save Lab Manual Changes</button></div>
                  </ActionForm>
                </div>
              </details>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-muted">Page {page} of {totalPages} ({totalPracticals} practicals)</span>
              <div className="flex gap-2">
                {page > 1 && (
                  <Link href={`/faculty/practicals?page=${page - 1}`} prefetch={false} className="btn-ghost text-xs">← Previous</Link>
                )}
                {page < totalPages && (
                  <Link href={`/faculty/practicals?page=${page + 1}`} prefetch={false} className="btn-ghost text-xs">Next →</Link>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
