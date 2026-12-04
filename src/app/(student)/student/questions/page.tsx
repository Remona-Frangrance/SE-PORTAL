import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { publishedOnlyWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function StudentQuestions({
  searchParams,
}: {
  searchParams: { unit?: string; kind?: string; q?: string; page?: string };
}) {
  await requirePageRole("STUDENT");
  const pub = publishedOnlyWhere();
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;
  const kindFilter = searchParams.kind?.trim();
  const q = searchParams.q?.trim();
  const page = Math.max(1, Number(searchParams.page) || 1);
  const pageSize = 40;

  const where = {
    ...pub,
    ...(unitFilter ? { unitNumber: unitFilter } : {}),
    ...(kindFilter ? { kind: kindFilter as any } : {}),
    ...(q ? { OR: [{ prompt: { contains: q, mode: "insensitive" as const } }, { code: { contains: q, mode: "insensitive" as const } }] } : {}),
  };

  const [totalCount, questions] = await Promise.all([
    prisma.importantQuestion.count({ where }),
    prisma.importantQuestion.findMany({
      where,
      orderBy: [{ unitNumber: "asc" }, { code: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <div className="space-y-6">
      <PageTitle
        title={`Important Questions & Assignment Bank (${totalCount})`}
        sub="Study Real-Life, Case-Based, Open-Book, Short Answer, Assignment & MCQ practice questions organized by unit and Bloom level."
      />

      <form className="flex flex-wrap gap-2 text-xs">
        <input name="q" defaultValue={q} placeholder="Search keyword or question code..." className="input max-w-xs text-xs" />
        <select name="unit" defaultValue={unitFilter ?? ""} className="input w-32 text-xs">
          <option value="">All Units</option>
          {[1, 2, 3, 4, 5].map((u) => <option key={u} value={u}>Unit {u}</option>)}
        </select>
        <select name="kind" defaultValue={kindFilter ?? ""} className="input w-44 text-xs">
          <option value="">All Types</option>
          <option value="SHORT">Short Answer</option>
          <option value="MCQ">MCQ</option>
          <option value="APPLICATION">Case-Based / Application</option>
          <option value="LONG">Real-Life / Open-Book / Unsolved</option>
          <option value="PREVIOUS_EXAM">Assignments (1–4)</option>
        </select>
        <button className="btn-ghost text-xs">Filter</button>
        <Link href="/student/questions" className="btn-ghost text-xs">Reset</Link>
      </form>

      <div className="space-y-3">
        {questions.map((item) => {
          const opts = Array.isArray(item.options) ? (item.options as any[]) : [];
          return (
            <div key={item.id} className="rounded-xl border border-line bg-surface p-4 space-y-2 text-sm">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                {item.code && <span className="rounded bg-brand/10 px-2 py-0.5 font-mono font-semibold text-brand">{item.code}</span>}
                {item.unitNumber && <span className="rounded bg-bg px-2 py-0.5">Unit {item.unitNumber}</span>}
                {item.category && <span className="rounded bg-bg px-2 py-0.5">{item.category}</span>}
                {item.bloomLevel && <span className="rounded bg-bg px-2 py-0.5">Bloom: {item.bloomLevel}</span>}
                <span className="rounded bg-bg px-2 py-0.5">{item.marks ?? 5} marks</span>
              </div>
              <p className="font-medium">{item.prompt}</p>
              {opts.length > 0 && (
                <div className="grid gap-1 sm:grid-cols-2 text-xs text-muted">
                  {opts.map((o: any) => (
                    <div key={o.label} className="rounded bg-bg px-2.5 py-1">{o.label}) {o.text}</div>
                  ))}
                </div>
              )}
              {item.modelAnswer && (
                <details className="text-xs">
                  <summary className="cursor-pointer font-medium text-accent">Show Model Answer / Check Key</summary>
                  <p className="mt-1 rounded bg-bg p-2.5 text-ink">{item.modelAnswer}</p>
                </details>
              )}
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-muted">Page {page} of {totalPages} ({totalCount} questions)</span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={`/student/questions?${new URLSearchParams({ ...(unitFilter ? { unit: String(unitFilter) } : {}), ...(kindFilter ? { kind: kindFilter } : {}), ...(q ? { q } : {}), page: String(page - 1) }).toString()}`}
                prefetch={false}
                className="btn-ghost text-xs"
              >
                ← Previous
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={`/student/questions?${new URLSearchParams({ ...(unitFilter ? { unit: String(unitFilter) } : {}), ...(kindFilter ? { kind: kindFilter } : {}), ...(q ? { q } : {}), page: String(page + 1) }).toString()}`}
                prefetch={false}
                className="btn-ghost text-xs"
              >
                Next →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
