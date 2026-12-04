import { prisma } from "@/lib/prisma";
import { PageTitle, Empty } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { importSyllabus } from "@/actions/course";
import { StateBadge } from "@/components/publish-control";
export const dynamic = "force-dynamic";

export default async function Syllabus() {
  const units = await prisma.unit.findMany({ orderBy: { number: "asc" }, include: { sessions: { orderBy: { number: "asc" }, include: { topics: { orderBy: { position: "asc" } } } } } });
  return (
    <>
      <PageTitle title="Syllabus" sub="The same units and sessions you manage under Units & Sessions. There is no separate copy." />
      <ActionForm action={importSyllabus} resetOnSuccess successMessage="Syllabus imported!" className="mb-6 flex flex-wrap items-end gap-3 rounded-lg border border-line bg-surface p-5">
        <label className="text-sm">Import from CSV
          <input name="file" type="file" accept=".csv,text/csv" required className="input mt-1" />
        </label>
        <button type="submit" className="btn">Import syllabus</button>
        <p className="w-full text-xs text-muted">Columns: unit, unitTitle, session, sessionTitle, topics (separate topics with ;). Existing numbers are updated, and everything imported stays Faculty only. The import is all-or-nothing.</p>
      </ActionForm>
      {units.length === 0 ? <Empty title="No units yet" body="Import your syllabus CSV above, or add units by hand under Units & Sessions." /> : (
        <div className="space-y-4">
          {units.map((u) => (
            <section key={u.id} className="rounded-lg border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-3"><h2 className="font-semibold">Unit {u.number}: {u.title}</h2><StateBadge state={u.publishState} at={u.publishAt} /></div>
              <ol className="mt-3 space-y-3">
                {u.sessions.map((s) => (
                  <li key={s.id} className="text-sm"><p className="font-medium">Session {s.number}: {s.title}</p>
                    {s.topics.length > 0 && <ul className="ml-5 mt-1 list-disc text-muted">{s.topics.map((t) => <li key={t.id}>{t.title}</li>)}</ul>}</li>))}
              </ol>
            </section>))}
        </div>
      )}
    </>
  );
}
