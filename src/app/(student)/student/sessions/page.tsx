import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function StudentSessionsTree() {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();

  const [units, progress] = await Promise.all([
    prisma.unit.findMany({
      where: vis,
      orderBy: { number: "asc" },
      include: {
        sessions: {
          where: vis,
          orderBy: { number: "asc" },
          include: {
            topics: { orderBy: { position: "asc" } },
            practicals: { where: vis, orderBy: { number: "asc" } },
            alas: { include: { ala: true } },
          },
        },
      },
    }),
    prisma.studentProgress.findMany({ where: { studentId: user.id } }),
  ]);

  const doneBySession = new Set(progress.map((p) => p.sessionId));

  return (
    <div className="space-y-6">
      <PageTitle
        title="Syllabus & Session-Wise Learning"
        sub="Subject (BET1CE12303) → 5 Units → 45 Sessions → Topics → Activities, Practicals & ALAs. Open any session to learn and track progress."
      />

      <div className="space-y-6">
        {units.map((u) => (
          <section key={u.id} className="rounded-xl border border-line bg-surface p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div>
                <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">
                  Unit {u.number} {u.coCode ? `· ${u.coCode}` : ""} {u.weightagePct ? `· ${u.weightagePct}%` : ""}
                </span>
                <h2 className="mt-1 text-lg font-bold">{u.title}</h2>
                {u.description && <p className="text-xs text-muted">{u.description}</p>}
              </div>
              <span className="text-xs text-muted">{u.sessions.length} Sessions</span>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {u.sessions.map((s) => {
                const done = doneBySession.has(s.id);
                return (
                  <Link
                    key={s.id}
                    href={`/student/sessions/${s.id}`}
                    className={`rounded-xl border p-4 transition hover:border-brand ${done ? "border-accent/50 bg-accent/5" : "border-line bg-bg"}`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-brand">Session {s.number}</span>
                      {done && <span className="rounded bg-accent/15 px-1.5 py-0.5 font-medium text-accent">In Progress / Done</span>}
                    </div>
                    <h3 className="font-semibold text-sm line-clamp-2">{s.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-muted">
                      <span>{s.topics.length} topics</span>
                      {s.practicals.length > 0 && (
                        <span className="rounded bg-surface px-1.5 py-0.5 font-medium text-ink">
                          {s.practicals.map((p) => `P${p.number}`).join(", ")}
                        </span>
                      )}
                      {s.alas.length > 0 && (
                        <span className="rounded bg-brand/10 px-1.5 py-0.5 text-brand font-medium">
                          {s.alas.map((a) => `ALA ${a.ala.number}`).join(", ")}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
