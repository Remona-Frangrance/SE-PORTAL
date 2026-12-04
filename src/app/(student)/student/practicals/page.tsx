import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function StudentPracticalsList({
  searchParams,
}: {
  searchParams: { unit?: string; q?: string; tool?: string };
}) {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;
  const q = searchParams.q?.trim();
  const toolFilter = searchParams.tool?.trim();

  const [practicals, subs] = await Promise.all([
    prisma.practical.findMany({
      where: {
        ...vis,
        ...(unitFilter ? { unitNumber: unitFilter } : {}),
        ...(toolFilter ? { toolType: toolFilter } : {}),
        ...(q
          ? {
              OR: [
                { title: { contains: q, mode: "insensitive" } },
                { aim: { contains: q, mode: "insensitive" } },
                { toolsUsed: { contains: q, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: { number: "asc" },
    }),
    prisma.practicalSubmission.findMany({
      where: { studentId: user.id },
      include: { feedback: { orderBy: { createdAt: "desc" }, take: 1 } },
    }),
  ]);

  const subMap = new Map(subs.map((s) => [s.practicalId, s]));

  return (
    <div className="space-y-6">
      <PageTitle
        title={`Interactive Practical Workspace (${practicals.length} Practicals)`}
        sub="Perform practicals directly inside the portal workbench (UML, ER, WBS, CPM, Gantt, Kanban, IEEE SRS, Risk & Test Suites) and launch recommended external tools."
      />

      <form className="flex flex-wrap gap-2 text-xs">
        <input name="q" defaultValue={q} placeholder="Search P#, title, aim or software (e.g. Draw.io, Excel, Selenium)..." className="input max-w-sm text-xs" />
        <select name="unit" defaultValue={unitFilter ?? ""} className="input w-32 text-xs">
          <option value="">All Units</option>
          {[1, 2, 3, 4, 5].map((u) => <option key={u} value={u}>Unit {u}</option>)}
        </select>
        <select name="tool" defaultValue={toolFilter ?? ""} className="input w-40 text-xs">
          <option value="">All Workbench Types</option>
          {["FLOWCHART", "UML", "CLASS", "ER", "SEQUENCE", "ACTIVITY", "WBS", "CPM", "GANTT", "KANBAN", "WIREFRAME", "MATRIX", "SRS", "REPORT", "CODE", "TESTCASE", "BUGREPORT"].map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <button className="btn-ghost text-xs">Filter</button>
        <Link href="/student/practicals" className="btn-ghost text-xs">Reset</Link>
      </form>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {practicals.map((p) => {
          const sub = subMap.get(p.id);
          const status = sub?.status ?? "NOT_STARTED";
          return (
            <Link
              key={p.id}
              href={`/student/practicals/${p.id}`}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-4 transition hover:border-brand space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">P{p.number} · Unit {p.unitNumber ?? "—"}</span>
                  <span className={`rounded px-2 py-0.5 font-medium ${status === "SUBMITTED" || status === "REVIEWED" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : status === "IN_PROGRESS" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" : "bg-bg text-muted"}`}>
                    {status}
                  </span>
                </div>
                <h3 className="font-semibold text-sm line-clamp-2">{p.title}</h3>
                <p className="text-xs text-muted line-clamp-2">{p.aim ?? p.description}</p>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted">
                <span className="truncate">{p.toolsUsed ?? "Workbench"}</span>
                <span className="font-semibold text-brand shrink-0">{p.toolType} →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
