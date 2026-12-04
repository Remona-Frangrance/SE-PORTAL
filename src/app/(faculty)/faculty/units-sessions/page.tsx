import { prisma } from "@/lib/prisma";
import { PageTitle, Empty } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { addUnit, updateUnit, deleteUnit, addSession, updateSession, deleteSession, addTopic, deleteTopic } from "@/actions/course";
import { PublishControl, StateBadge } from "@/components/publish-control";
import { ConfirmButton } from "@/components/confirm-button";
export const dynamic = "force-dynamic";

export default async function UnitsSessions() {
  const course = await prisma.course.findFirst({ orderBy: { createdAt: "asc" } });
  if (!course) return <Empty title="No course found" body="Run the seed script first." />;
  const units = await prisma.unit.findMany({
    where: { courseId: course.id }, orderBy: { number: "asc" },
    include: { sessions: { orderBy: { number: "asc" }, include: { topics: { orderBy: { position: "asc" } } } } },
  });
  const nextUnit = (units.at(-1)?.number ?? 0) + 1;
  return (
    <>
      <PageTitle title="Units & Sessions" sub="Subject → Units → Sessions → Topics. Publishing a unit does not publish its sessions; approve each session on its own." />
      <ActionForm action={addUnit} resetOnSuccess successMessage="Unit added!" className="mb-6 grid gap-3 rounded-lg border border-line bg-surface p-5 md:grid-cols-[90px_1fr_auto]">
        <input type="hidden" name="courseId" value={course.id} />
        <input name="number" type="number" min={1} defaultValue={nextUnit} required className="input" aria-label="Unit number" />
        <input name="title" placeholder="Unit title" required className="input" />
        <button type="submit" className="btn">Add unit</button>
      </ActionForm>
      {units.length === 0 && <Empty title="No units yet" body="Add your first unit above, or import the syllabus CSV." />}
      <div className="space-y-5">
        {units.map((u) => {
          const nextSession = Math.max(0, ...units.flatMap((x) => x.sessions.map((s) => s.number))) + 1;
          return (
            <section key={u.id} className="rounded-lg border border-line bg-surface">
              <div className="space-y-3 border-b border-line p-5">
                <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Unit {u.number}</h2><StateBadge state={u.publishState} at={u.publishAt} /></div>
                <ActionForm action={updateUnit} successMessage="Unit updated!" className="flex flex-wrap gap-2"><input type="hidden" name="id" value={u.id} />
                  <input name="title" defaultValue={u.title} required className="input min-w-0 flex-1" /><button type="submit" className="btn-ghost">Save</button></ActionForm>
                <div className="flex flex-wrap items-center justify-between gap-2"><PublishControl model="unit" id={u.id} state={u.publishState} />
                  <ConfirmButton action={deleteUnit.bind(null, u.id)} message={`Delete Unit ${u.number} and all its sessions?`}>Delete unit</ConfirmButton></div>
              </div>
              <div className="divide-y divide-line">
                {u.sessions.map((s) => (
                  <details key={s.id} className="group p-5">
                    <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                      <span className="font-medium">Session {s.number}: {s.title}</span><StateBadge state={s.publishState} at={s.publishAt} />
                    </summary>
                    <div className="mt-4 space-y-4">
                      <ActionForm action={updateSession} successMessage="Session saved!" className="space-y-2"><input type="hidden" name="id" value={s.id} />
                        <input name="title" defaultValue={s.title} required className="input" />
                        <textarea name="overview" defaultValue={s.overview ?? ""} placeholder="Overview" rows={2} className="input" />
                        <textarea name="objectives" defaultValue={s.objectives ?? ""} placeholder="Learning objectives" rows={3} className="input" />
                        <button type="submit" className="btn-ghost">Save session</button></ActionForm>
                      <div><p className="mb-1 text-sm font-medium">Topics</p>
                        {s.topics.length === 0 ? <p className="text-sm text-muted">No topics yet.</p> : (
                          <ul className="space-y-1">{s.topics.map((t) => (
                            <li key={t.id} className="flex items-center justify-between gap-3 text-sm"><span>{t.title}</span><ConfirmButton action={deleteTopic.bind(null, t.id)} message="Delete this topic?">Remove</ConfirmButton></li>))}</ul>)}
                        <ActionForm action={addTopic} resetOnSuccess successMessage="Topic added!" className="mt-2 flex flex-wrap gap-2"><input type="hidden" name="sessionId" value={s.id} /><input name="title" placeholder="Add a topic" required className="input flex-1" /><button type="submit" className="btn-ghost">Add</button></ActionForm>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2"><PublishControl model="session" id={s.id} state={s.publishState} />
                        <ConfirmButton action={deleteSession.bind(null, s.id)} message={`Delete Session ${s.number}?`}>Delete session</ConfirmButton></div>
                    </div>
                  </details>))}
                <ActionForm action={addSession} resetOnSuccess successMessage="Session added!" className="grid gap-2 p-5 md:grid-cols-[90px_1fr_auto]"><input type="hidden" name="unitId" value={u.id} />
                  <input name="number" type="number" min={1} defaultValue={nextSession} required className="input" aria-label="Session number" />
                  <input name="title" placeholder="New session title" required className="input" /><button type="submit" className="btn-ghost">Add session</button></ActionForm>
              </div>
            </section>);
        })}
      </div>
    </>
  );
}
