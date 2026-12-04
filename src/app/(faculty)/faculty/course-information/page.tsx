import { prisma } from "@/lib/prisma";
import { PageTitle, Empty } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { updateCourse, addOutcome, deleteOutcome } from "@/actions/course";
import { PublishControl, StateBadge } from "@/components/publish-control";
import { ConfirmButton } from "@/components/confirm-button";

export const dynamic = "force-dynamic";

export default async function CourseInformation() {
  const course = await prisma.course.findFirst({ orderBy: { createdAt: "asc" }, include: { outcomes: { orderBy: { code: "asc" } } } });
  if (!course) return <Empty title="No course found" body="Run the seed script to create the course shell." />;

  const scheme = (course.teachingScheme as any) ?? null;
  const coPo = (course.coPoMatrix as any) ?? null;
  const books: any[] = Array.isArray(course.referenceBooks) ? (course.referenceBooks as any[]) : [];

  return (
    <div className="space-y-8">
      <PageTitle title="Course Information" sub="Subject metadata, teaching scheme, CO-PO articulation matrix, and outcomes." />
      <ActionForm action={updateCourse} successMessage="Course info saved!" className="grid gap-4 rounded-xl border border-line bg-surface p-5 md:grid-cols-2">
        <input type="hidden" name="id" value={course.id} />
        <label className="text-sm">Course code<input name="code" defaultValue={course.code} required className="input mt-1" /></label>
        <label className="text-sm">Title<input name="title" defaultValue={course.title} required className="input mt-1" /></label>
        <label className="text-sm">Semester<input name="semester" defaultValue={course.semester ?? ""} className="input mt-1" /></label>
        <label className="text-sm">Academic year<input name="academicYear" defaultValue={course.academicYear ?? ""} className="input mt-1" /></label>
        <label className="text-sm md:col-span-2">Description<textarea name="description" defaultValue={course.description ?? ""} rows={3} className="input mt-1" /></label>
        <label className="text-sm md:col-span-2">Objectives<textarea name="objectives" defaultValue={course.objectives ?? ""} rows={4} className="input mt-1" /></label>
        <div className="md:col-span-2"><button type="submit" className="btn">Save course</button></div>
      </ActionForm>

      {scheme && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="text-lg font-semibold">Official Teaching & Examination Scheme</h2>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6 text-xs">
            <div className="rounded-lg bg-bg p-3"><span className="text-muted">Classroom (CI)</span><p className="text-lg font-bold">{scheme.ci} Hrs</p></div>
            <div className="rounded-lg bg-bg p-3"><span className="text-muted">Tutorial (T)</span><p className="text-lg font-bold">{scheme.t} Hrs</p></div>
            <div className="rounded-lg bg-bg p-3"><span className="text-muted">Practical (P)</span><p className="text-lg font-bold">{scheme.p} Hrs</p></div>
            <div className="rounded-lg bg-bg p-3"><span className="text-muted">Credits (C)</span><p className="text-lg font-bold">{scheme.credits}</p></div>
            <div className="rounded-lg bg-bg p-3"><span className="text-muted">SEE + CCE</span><p className="text-lg font-bold">{scheme.seeMarks} + {scheme.cceMarks}</p></div>
            <div className="rounded-lg bg-bg p-3"><span className="text-muted">Total Marks</span><p className="text-lg font-bold">{scheme.totalMarks}</p></div>
          </div>
          {Array.isArray(scheme.bloomWeights) && (
            <div className="flex flex-wrap gap-2 text-xs">
              {scheme.bloomWeights.map((b: any) => (
                <span key={b.level} className="rounded border border-line bg-bg px-2.5 py-1">
                  {b.level}: <strong>{b.weightPct}%</strong>
                </span>
              ))}
            </div>
          )}
        </section>
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold">Course outcomes</h2>
        <ActionForm action={addOutcome} resetOnSuccess successMessage="Course outcome saved!" className="mb-4 grid gap-3 rounded-xl border border-line bg-surface p-5 md:grid-cols-[100px_1fr_160px_auto]">
          <input type="hidden" name="courseId" value={course.id} />
          <input name="code" placeholder="CO1" required className="input" />
          <input name="description" placeholder="Outcome statement" required className="input" />
          <input name="bloomLevel" placeholder="Bloom level" className="input" />
          <button type="submit" className="btn">Add or update</button>
        </ActionForm>
        {course.outcomes.length === 0 ? <Empty title="No outcomes yet" body="Add the course outcomes from your course file." /> : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {course.outcomes.map((o) => (
              <li key={o.id} className="flex flex-wrap items-start justify-between gap-3 p-4">
                <div className="min-w-0 max-w-xl"><p className="font-medium">{o.code} {o.bloomLevel && <span className="text-sm font-normal text-muted">({o.bloomLevel})</span>}</p><p className="text-sm text-muted">{o.description}</p></div>
                <div className="flex flex-col items-end gap-2"><StateBadge state={o.publishState} at={o.publishAt} /><PublishControl model="outcome" id={o.id} state={o.publishState} /><ConfirmButton action={deleteOutcome.bind(null, o.id)} message={`Delete ${o.code}?`}>Delete</ConfirmButton></div>
              </li>))}
          </ul>
        )}
      </section>

      {coPo && Array.isArray(coPo.matrix) && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="text-lg font-semibold">CO–PO Articulation Matrix (3 = High, 2 = Medium, 1 = Low)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-muted">
                <tr>
                  <th className="p-2 text-left">CO</th>
                  {(coPo.pos ?? []).map((p: any) => (
                    <th key={p.code} className="p-2 text-center" title={p.title}>{p.code}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {coPo.matrix.map((row: any) => (
                  <tr key={row.co} className="border-b border-line last:border-0">
                    <td className="p-2 font-semibold">{row.co}</td>
                    {(coPo.pos ?? []).map((p: any) => (
                      <td key={p.code} className="p-2 text-center font-medium">{row[p.code] ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {books.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="text-lg font-semibold">Reference Books</h2>
          <ul className="space-y-1 text-sm text-muted">
            {books.map((b) => (
              <li key={b.sr}>{b.sr}. <strong className="text-ink">{b.title}</strong> — {b.author} ({b.publisher})</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
