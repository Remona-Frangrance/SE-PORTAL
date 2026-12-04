import Link from "next/link";
import { Download, ExternalLink, FileText } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle, Empty } from "@/components/ui";

export const dynamic = "force-dynamic";

const UNIT_STYLES = [
  "border-t-4 border-t-indigo-500 from-indigo-500/10",
  "border-t-4 border-t-emerald-500 from-emerald-500/10",
  "border-t-4 border-t-violet-500 from-violet-500/10",
  "border-t-4 border-t-amber-500 from-amber-500/10",
  "border-t-4 border-t-rose-500 from-rose-500/10",
];

const UNIT_BADGES = [
  "bg-indigo-600 text-white",
  "bg-emerald-600 text-white",
  "bg-violet-600 text-white",
  "bg-amber-600 text-white",
  "bg-rose-600 text-white",
];

export default async function StudentMaterials({ searchParams }: { searchParams: { tab?: string; unit?: string; view?: string } }) {
  await requirePageRole("STUDENT");
  const vis = visibleWhere();
  const tab = searchParams.tab ?? "pdf";
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;

  const units = await prisma.unit.findMany({
    where: vis,
    orderBy: { number: "asc" },
    include: {
      sessions: {
        where: vis,
        orderBy: { number: "asc" },
        include: {
          materials: {
            where: {
              ...vis,
              ...(tab === "pdf" ? { type: { in: ["PDF", "PPT"] } } : {}),
            },
            orderBy: { position: "asc" },
          },
        },
      },
    },
  });

  const allMaterials = units.flatMap((u) =>
    u.sessions.flatMap((s) => s.materials.map((m) => ({ ...m, unitNumber: u.number, unitTitle: u.title, sessionNumber: s.number, sessionTitle: s.title }))),
  );
  const viewing = searchParams.view ? allMaterials.find((m) => m.id === searchParams.view) : allMaterials.find((m) => m.type === "PDF" && m.url && m.url.toLowerCase().includes(".pdf"));
  const viewingIsPdf = Boolean(viewing?.url && (viewing.type === "PDF" || viewing.url.toLowerCase().includes(".pdf")));

  const visibleUnits = unitFilter ? units.filter((u) => u.number === unitFilter) : units;

  return (
    <div className="space-y-6">
      <PageTitle
        title="Chapter PPTs, PDFs & Study Notes"
        sub="Download or view Chapter 1, Chapter 2, Chapter 3 PowerPoint slides (.ppt/.pptx), PDFs, and study notes shared by your faculty."
      />

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 text-xs shadow-sm">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/student/materials?tab=pdf"
            prefetch={false}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              tab === "pdf" ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm" : "bg-bg text-muted hover:text-ink"
            }`}
          >
            Chapter PPTs &amp; PDFs
          </Link>
          <Link
            href="/student/materials?tab=all"
            prefetch={false}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              tab === "all" ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm" : "bg-bg text-muted hover:text-ink"
            }`}
          >
            All Study Notes &amp; Code
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Link
            href={`/student/materials?tab=${tab}`}
            prefetch={false}
            className={`rounded-md px-2.5 py-1 font-medium ${!unitFilter ? "bg-emerald-600 text-white" : "bg-bg text-muted hover:text-ink"}`}
          >
            All Chapters
          </Link>
          {units.map((u) => (
            <Link
              key={u.id}
              href={`/student/materials?tab=${tab}&unit=${u.number}`}
              prefetch={false}
              className={`rounded-md px-2.5 py-1 font-medium ${unitFilter === u.number ? "bg-emerald-600 text-white" : "bg-bg text-muted hover:text-ink"}`}
            >
              Ch {u.number}
            </Link>
          ))}
        </div>
      </div>

      {/* Inline File Viewer */}
      {viewing && viewing.url && (
        <section className="rounded-2xl border border-indigo-500/30 bg-surface p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                Chapter {viewing.unitNumber} · {viewing.type}
              </span>
              <h2 className="mt-1 font-bold text-base">{viewing.title}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={viewing.url} target="_blank" rel="noreferrer" className="btn-ghost text-xs">
                <ExternalLink className="h-3.5 w-3.5" /> Open Fullscreen
              </a>
              <a href={viewing.url} download className="btn text-xs">
                <Download className="h-3.5 w-3.5" /> Download {viewing.type === "PPT" ? "PPT" : "File"}
              </a>
            </div>
          </div>
          {viewingIsPdf ? (
            <iframe
              src={`${viewing.url}#view=FitH`}
              title={viewing.title}
              className="h-[640px] w-full rounded-xl border border-line bg-white"
            />
          ) : (
            <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-6 text-center space-y-2">
              <p className="text-sm font-semibold text-ink">PowerPoint Presentation ({viewing.title})</p>
              <p className="text-xs text-muted">Click Download PPT above to open these slides in Microsoft PowerPoint or WPS/LibreOffice.</p>
            </div>
          )}
        </section>
      )}

      {/* Chapter / Unit Cards */}
      {visibleUnits.length === 0 ? (
        <Empty title="No materials published yet" body="Your faculty has not uploaded chapter PDFs for this unit yet." />
      ) : (
        <div className="space-y-5">
          {visibleUnits.map((u) => {
            const items = u.sessions.flatMap((s) => s.materials.map((m) => ({ ...m, sessionNumber: s.number, sessionTitle: s.title, sessionId: s.id })));
            const idx = (u.number - 1) % UNIT_STYLES.length;
            return (
              <section key={u.id} className={`rounded-2xl border border-line bg-gradient-to-br ${UNIT_STYLES[idx]} via-surface to-surface p-5 shadow-sm space-y-4`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`rounded-lg px-3 py-1 text-xs font-bold ${UNIT_BADGES[idx]}`}>Chapter {u.number}</span>
                    <h2 className="text-lg font-bold text-ink">{u.title}</h2>
                  </div>
                  <span className="text-xs font-medium text-muted">{items.length} file(s)</span>
                </div>

                {items.length === 0 ? (
                  <p className="text-xs text-muted">No {tab === "pdf" ? "PDFs uploaded" : "materials published"} for Chapter {u.number} yet.</p>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {items.map((m) => (
                      <div key={m.id} className="rounded-xl border border-line bg-surface p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-2 py-0.5 font-semibold text-rose-600 dark:text-rose-300">
                            <FileText className="h-3 w-3" /> {m.type}
                          </span>
                          <Link href={`/student/sessions/${m.sessionId}`} prefetch={false} className="text-brand hover:underline">
                            Session {m.sessionNumber} →
                          </Link>
                        </div>
                        <p className="font-semibold text-sm text-ink">{m.title}</p>
                        {m.url && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {m.type === "PDF" ? (
                              <Link href={`/student/materials?tab=${tab}&view=${m.id}`} prefetch={false} className="btn !py-1.5 !px-3 text-xs">
                                Preview PDF
                              </Link>
                            ) : (
                              <a href={m.url} download className="btn !py-1.5 !px-3 text-xs">
                                <Download className="h-3 w-3" /> Download PPT
                              </a>
                            )}
                            <a href={m.url} target="_blank" rel="noreferrer" className="btn-ghost !py-1.5 !px-3 text-xs">
                              <ExternalLink className="h-3 w-3" /> Open
                            </a>
                          </div>
                        )}
                        {m.body && !m.url && (
                          <pre className="max-h-32 overflow-auto rounded-lg bg-bg p-2.5 text-xs whitespace-pre-wrap">{m.body}</pre>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
