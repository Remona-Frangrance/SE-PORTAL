import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCachedUnits } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { StateBadge } from "@/components/publish-control";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionButton, ActionForm } from "@/components/action-form";
import { generateAndApproveSessionFromMicro, updateMicroSessionPlan, updateSessionTracker } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyMicroSessionPlans({ searchParams }: { searchParams: { unit?: string; page?: string } }) {
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;
  const page = Math.max(1, Number(searchParams.page) || 1);
  const pageSize = unitFilter ? 30 : 15;
  const where = unitFilter ? { unit: { number: unitFilter } } : undefined;

  const [units, totalSessions, sessions, conducted, postponed] = await Promise.all([
    getCachedUnits(),
    prisma.session.count({ where }),
    prisma.session.findMany({
      where,
      orderBy: { number: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { unit: { select: { number: true } }, micro: true, tracker: true },
    }),
    prisma.sessionTracker.count({ where: { ...(where ? { session: where } : {}), status: "CONDUCTED" } }),
    prisma.sessionTracker.count({ where: { ...(where ? { session: where } : {}), status: "POSTPONED" } }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalSessions / pageSize));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Micro Session Plans & Execution Tracker"
          sub={`45 micro sessions × 120 min = 90 hrs. Private by default — review and click "Approve & Sync Student Session" before publishing. (${conducted} Conducted, ${postponed} Postponed)`}
        />
        <PrintButton label="Export Session Plan (PDF)" />
      </div>

      {/* Unit Filter */}
      <div className="flex flex-wrap gap-2">
        <Link href="/faculty/micro-session-plans" prefetch={false} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${!unitFilter ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>
          All Modules ({totalSessions})
        </Link>
        {units.map((u) => (
          <a
            key={u.id}
            href={`/faculty/micro-session-plans?unit=${u.number}`}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${unitFilter === u.number ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}
          >
            Module {u.number}
          </a>
        ))}
      </div>

      <div className="space-y-4">
        {sessions.map((s) => {
          const items: any[] = (s.micro?.planItems as any[]) ?? [];
          return (
            <details key={s.id} className="rounded-xl border border-line bg-surface p-5">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-semibold text-brand">Session {s.number}</span>
                    <span>Module {s.unit.number}</span>
                    <span>{s.micro?.durationMins ?? 120} Min</span>
                    {s.micro?.alaMapping && <span className="rounded bg-bg px-1.5 py-0.5">{s.micro.alaMapping}</span>}
                  </div>
                  <p className="font-semibold">{s.title}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${s.tracker?.status === "CONDUCTED" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : s.tracker?.status === "POSTPONED" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" : "bg-bg text-muted"}`}>
                    {s.tracker?.status ?? "PLANNED"}
                  </span>
                  <StateBadge state={s.publishState} at={s.publishAt} />
                </div>
              </summary>

              <div className="mt-4 space-y-5 border-t border-line pt-4 text-sm">
                {/* Selective Publish & Generate Student Session */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-bg p-3">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold">Micro Plan Visibility (Official Faculty Record)</p>
                    {s.micro && <UniversalPublishControl model="microSession" id={s.micro.id} state={s.micro.publishState} publishAt={s.micro.publishAt} compact />}
                  </div>
                  <ActionButton action={generateAndApproveSessionFromMicro.bind(null, s.id)} className="btn text-xs">
                    {s.micro?.approvedAt ? "Re-Sync Approved Student Session" : "Approve & Publish Student Session"}
                  </ActionButton>
                </div>

                {/* Activity Timeline from SE Session Plan */}
                {items.length > 0 && (
                  <div className="overflow-x-auto rounded-lg border border-line">
                    <table className="w-full text-xs">
                      <thead className="border-b border-line bg-bg text-left text-muted">
                        <tr><th className="p-2">Type</th><th className="p-2">Description / Activity</th><th className="p-2">Map Tags</th><th className="p-2">Time</th></tr>
                      </thead>
                      <tbody>
                        {items.map((it, idx) => (
                          <tr key={idx} className="border-b border-line last:border-0">
                            <td className="p-2 font-semibold">{it.kind}</td>
                            <td className="p-2">{it.description}</td>
                            <td className="p-2 text-muted">{it.mapTags || "—"}</td>
                            <td className="p-2 whitespace-nowrap">{it.mins ? `${it.mins} Min` : "Home"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Edit Micro Session Plan */}
                <ActionForm action={updateMicroSessionPlan} successMessage="Micro session plan saved!" className="grid gap-3 md:grid-cols-2">
                  <input type="hidden" name="sessionId" value={s.id} />
                  <label className="text-xs font-medium">
                    Teaching Methodology
                    <textarea name="methodology" rows={2} defaultValue={s.micro?.methodology ?? ""} className="input mt-1 text-xs" />
                  </label>
                  <label className="text-xs font-medium">
                    Expected Outcome / Deliverable
                    <textarea name="outcomes" rows={2} defaultValue={s.micro?.outcomes ?? ""} className="input mt-1 text-xs" />
                  </label>
                  <label className="text-xs font-medium">
                    Hook / Ice-Breaker
                    <input name="hookText" defaultValue={s.micro?.hookText ?? ""} className="input mt-1 text-xs" />
                  </label>
                  <label className="text-xs font-medium">
                    Gamified Element
                    <input name="gameDetails" defaultValue={s.micro?.gameDetails ?? ""} className="input mt-1 text-xs" />
                  </label>
                  <label className="text-xs font-medium">
                    Real-Life Examples
                    <input name="realLifeExamples" defaultValue={s.micro?.realLifeExamples ?? ""} className="input mt-1 text-xs" />
                  </label>
                  <label className="text-xs font-medium">
                    Homework (Creative Home Work & Practice)
                    <input name="homework" defaultValue={s.micro?.homework ?? ""} className="input mt-1 text-xs" />
                  </label>
                  <div className="md:col-span-2"><button type="submit" className="btn-ghost text-xs">Save Micro Plan</button></div>
                </ActionForm>

                {/* Planned vs Conducted Tracker */}
                <ActionForm action={updateSessionTracker} successMessage="Execution record saved!" className="rounded-lg border border-line bg-bg p-4 grid gap-3 md:grid-cols-3 text-xs">
                  <input type="hidden" name="sessionId" value={s.id} />
                  <h4 className="md:col-span-3 font-semibold uppercase tracking-wide text-muted">Planned vs Conducted Session Tracker</h4>
                  <label>
                    Status
                    <select name="status" defaultValue={s.tracker?.status ?? "PLANNED"} className="input mt-1 text-xs">
                      <option value="PLANNED">Planned</option>
                      <option value="CONDUCTED">Conducted</option>
                      <option value="POSTPONED">Postponed</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </label>
                  <label>
                    Planned Date
                    <input type="date" name="plannedOn" defaultValue={s.tracker?.plannedOn ? s.tracker.plannedOn.toISOString().slice(0, 10) : ""} className="input mt-1 text-xs" />
                  </label>
                  <label>
                    Conducted Date
                    <input type="date" name="conductedOn" defaultValue={s.tracker?.conductedOn ? s.tracker.conductedOn.toISOString().slice(0, 10) : ""} className="input mt-1 text-xs" />
                  </label>
                  <label className="md:col-span-2">
                    Topics Covered & Activities Done
                    <input name="topicsCovered" defaultValue={s.tracker?.topicsCovered ?? ""} placeholder="Actual topics & class engagement" className="input mt-1 text-xs" />
                  </label>
                  <label>
                    Faculty Remarks / Postponed Note
                    <input name="remarks" defaultValue={s.tracker?.remarks ?? ""} placeholder="Observations or rescheduled date" className="input mt-1 text-xs" />
                  </label>
                  <div><button type="submit" className="btn-ghost text-xs">Save Execution Record</button></div>
                </ActionForm>
              </div>
            </details>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-muted">Page {page} of {totalPages} ({totalSessions} sessions)</span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link href={`/faculty/micro-session-plans?page=${page - 1}`} prefetch={false} className="btn-ghost text-xs">← Previous</Link>
            )}
            {page < totalPages && (
              <Link href={`/faculty/micro-session-plans?page=${page + 1}`} prefetch={false} className="btn-ghost text-xs">Next →</Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
