import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getPrimaryCourseSummary, getCachedSessionsSummary } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionForm } from "@/components/action-form";
import { ConfirmButton } from "@/components/confirm-button";
import { addImportantQuestion, deleteImportantQuestion } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyImportantQuestions({
  searchParams,
}: {
  searchParams: { unit?: string; kind?: string; q?: string; page?: string };
}) {
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;
  const kindFilter = searchParams.kind?.trim();
  const q = searchParams.q?.trim();
  const page = Math.max(1, Number(searchParams.page) || 1);
  const pageSize = 40;

  const where = {
    ...(unitFilter ? { unitNumber: unitFilter } : {}),
    ...(kindFilter ? { kind: kindFilter as any } : {}),
    ...(q ? { OR: [{ prompt: { contains: q, mode: "insensitive" as const } }, { code: { contains: q, mode: "insensitive" as const } }] } : {}),
  };

  const [course, sessions, totalCount, questions] = await Promise.all([
    getPrimaryCourseSummary(),
    getCachedSessionsSummary(),
    prisma.importantQuestion.count({ where }),
    prisma.importantQuestion.findMany({
      where,
      orderBy: [{ unitNumber: "asc" }, { code: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { session: { select: { number: true } } },
    }),
  ]);
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <div className="space-y-6">
      <PageTitle
        title={`Important Questions & Assignment Bank (${totalCount})`}
        sub="Includes 225 session-wise questions, 30 MCQs, 24 Short Answer revision questions, and 4 Assignments (24 questions)."
      />

      {course && (
        <details className="rounded-xl border border-line bg-surface p-4">
          <summary className="cursor-pointer font-semibold text-sm">+ Add Important Question</summary>
          <ActionForm action={addImportantQuestion} resetOnSuccess successMessage="Question saved to bank!" className="mt-3 grid gap-2.5 md:grid-cols-4 text-xs">
            <input type="hidden" name="courseId" value={course.id} />
            <input name="unitNumber" type="number" min={1} max={5} defaultValue={1} className="input" placeholder="Unit 1-5" />
            <select name="sessionId" className="input">
              <option value="">General Unit Question</option>
              {sessions.map((s) => <option key={s.id} value={s.id}>Session {s.number}</option>)}
            </select>
            <select name="kind" className="input" defaultValue="SHORT">
              <option value="SHORT">Short Answer</option>
              <option value="LONG">Long Answer</option>
              <option value="MCQ">MCQ</option>
              <option value="DIAGRAM">Diagram-Based</option>
              <option value="APPLICATION">Case / Application</option>
              <option value="PREVIOUS_EXAM">Previous Exam / Assignment</option>
            </select>
            <select name="difficulty" className="input" defaultValue="MEDIUM">
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
            <input name="marks" type="number" defaultValue={5} className="input" placeholder="Marks" />
            <input name="bloomLevel" placeholder="Bloom (e.g. Apply)" className="input" />
            <input name="category" placeholder="Category (e.g. Real-Life)" className="input" />
            <input name="examYear" placeholder="Exam Year (optional)" className="input" />
            <textarea name="prompt" rows={2} required placeholder="Question statement" className="input md:col-span-4" />
            <textarea name="modelAnswer" rows={2} placeholder="Model answer / Faculty key (optional)" className="input md:col-span-4" />
            <div><button type="submit" className="btn text-xs">Save Question</button></div>
          </ActionForm>
        </details>
      )}

      <form className="flex flex-wrap gap-2 text-xs">
        <input name="q" defaultValue={q} placeholder="Search prompt or code (e.g. S01, MCQ, ASGN)..." className="input max-w-xs text-xs" />
        <select name="unit" defaultValue={unitFilter ?? ""} className="input w-32 text-xs">
          <option value="">All Units</option>
          {[1, 2, 3, 4, 5].map((u) => <option key={u} value={u}>Unit {u}</option>)}
        </select>
        <select name="kind" defaultValue={kindFilter ?? ""} className="input w-40 text-xs">
          <option value="">All Kinds</option>
          <option value="SHORT">Short Answer</option>
          <option value="MCQ">MCQ</option>
          <option value="APPLICATION">Case / Application</option>
          <option value="LONG">Real-Life / Open-Book / Long</option>
          <option value="PREVIOUS_EXAM">Assignment / Exam</option>
        </select>
        <button className="btn-ghost text-xs">Filter</button>
        <Link href="/faculty/important-questions" className="btn-ghost text-xs">Reset</Link>
      </form>

      <div className="divide-y divide-line rounded-xl border border-line bg-surface">
        {questions.map((item) => (
          <div key={item.id} className="p-4 flex flex-wrap items-start justify-between gap-3 text-sm">
            <div className="min-w-0 max-w-3xl space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {item.code && <span className="rounded bg-brand/10 px-2 py-0.5 font-mono font-semibold text-brand">{item.code}</span>}
                {item.unitNumber && <span className="rounded bg-bg px-2 py-0.5 text-muted">Unit {item.unitNumber}</span>}
                {item.category && <span className="rounded bg-bg px-2 py-0.5 text-muted">{item.category}</span>}
                {item.bloomLevel && <span className="rounded bg-bg px-2 py-0.5 text-muted">{item.bloomLevel}</span>}
                <span className="rounded bg-bg px-2 py-0.5 text-muted">{item.difficulty} · {item.marks ?? 5}m</span>
              </div>
              <p className="font-medium">{item.prompt}</p>
              {item.modelAnswer && (
                <p className="rounded bg-bg p-2 text-xs text-accent">
                  <strong>Faculty Key / Model Answer:</strong> {item.modelAnswer}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end gap-2">
              <UniversalPublishControl model="importantQuestion" id={item.id} state={item.publishState} compact />
              <ConfirmButton action={deleteImportantQuestion.bind(null, item.id)} message="Delete this question?">Remove</ConfirmButton>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-muted">Page {page} of {totalPages} ({totalCount} questions)</span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link
                href={`/faculty/important-questions?${new URLSearchParams({ ...(unitFilter ? { unit: String(unitFilter) } : {}), ...(kindFilter ? { kind: kindFilter } : {}), ...(q ? { q } : {}), page: String(page - 1) }).toString()}`}
                prefetch={false}
                className="btn-ghost text-xs"
              >
                ← Previous
              </Link>
            )}
            {page < totalPages && (
              <Link
                href={`/faculty/important-questions?${new URLSearchParams({ ...(unitFilter ? { unit: String(unitFilter) } : {}), ...(kindFilter ? { kind: kindFilter } : {}), ...(q ? { q } : {}), page: String(page + 1) }).toString()}`}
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
