import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageTitle } from "@/components/ui";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ConfirmButton } from "@/components/confirm-button";
import { ActionForm } from "@/components/action-form";
import { UnitPdfUploader } from "@/components/unit-pdf-uploader";
import { addLearningMaterial, deleteLearningMaterial } from "@/actions/portal";

export const dynamic = "force-dynamic";

const TYPE_COLORS: Record<string, string> = {
  PDF: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
  PPT: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  NOTES: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
  CODE_SPECIMEN: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  SELF_STUDY: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
  EXAMPLE: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
};

export default async function FacultyMaterials({ searchParams }: { searchParams: { type?: string } }) {
  const [units, sessions] = await Promise.all([
    prisma.unit.findMany({
      orderBy: { number: "asc" },
      include: { sessions: { orderBy: { number: "asc" }, select: { id: true, number: true, title: true } } },
    }),
    prisma.session.findMany({ orderBy: { number: "asc" }, select: { id: true, number: true, title: true } }),
  ]);

  const typeFilter = searchParams.type?.trim();
  const materials = await prisma.learningMaterial.findMany({
    where: typeFilter ? { type: typeFilter as any } : undefined,
    orderBy: [{ session: { unit: { number: "asc" } } }, { session: { number: "asc" } }, { position: "asc" }],
    include: { session: { include: { unit: { select: { number: true, title: true } } } } },
  });

  return (
    <div className="space-y-6">
      <PageTitle
        title="Unit PPTs, PDFs & Learning Materials"
        sub="Upload Chapter / Unit PowerPoint slides (.ppt, .pptx) or PDF files directly for students, or add lecture notes, Java code specimens, and examples."
      />

      {/* Primary Chapter / Unit PDF File Uploader */}
      {units.length > 0 && <UnitPdfUploader units={units} />}

      {/* Manual Text / External URL Material Form */}
      <details className="rounded-xl border border-line bg-surface p-5">
        <summary className="cursor-pointer text-sm font-semibold text-ink">
          + Add Notes, External Link, PPT URL, or Java Code Specimen
        </summary>
        <ActionForm action={addLearningMaterial} resetOnSuccess successMessage="Learning material added!" className="mt-4 grid gap-3 md:grid-cols-3">
          <select name="sessionId" required className="input text-sm">
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>Session {s.number}: {s.title}</option>
            ))}
          </select>
          <select name="type" className="input text-sm" defaultValue="NOTES">
            <option value="PPT">PPT / Slides</option>
            <option value="NOTES">Detailed Notes</option>
            <option value="PDF">PDF Resource (URL)</option>
            <option value="CODE_SPECIMEN">Java Code Specimen</option>
            <option value="SELF_STUDY">Self-Study Note</option>
            <option value="EXAMPLE">Real-World Example</option>
            <option value="INTERACTIVE">Interactive Tool</option>
            <option value="LINK">External Link</option>
          </select>
          <input name="title" placeholder="Material title" required className="input text-sm" />
          <input name="url" placeholder="External URL / Slides link (optional)" className="input text-sm md:col-span-2" />
          <select name="publishState" className="input text-sm" defaultValue="PUBLISHED">
            <option value="PUBLISHED">Publish Immediately</option>
            <option value="FACULTY_ONLY">Faculty Only</option>
          </select>
          <textarea name="body" rows={3} placeholder="Markdown / notes / code content (optional)" className="input text-sm md:col-span-3" />
          <div><button type="submit" className="btn text-xs">+ Add Learning Material</button></div>
        </ActionForm>
      </details>

      {/* Colorful Filter Pills */}
      <div className="flex flex-wrap gap-2 text-xs">
        {["ALL", "PPT", "PDF", "NOTES", "CODE_SPECIMEN", "SELF_STUDY", "EXAMPLE"].map((t) => (
          <Link
            key={t}
            href={t === "ALL" ? "/faculty/materials" : `/faculty/materials?type=${t}`}
            prefetch={false}
            className={`rounded-lg border px-3 py-1.5 font-medium transition ${
              (t === "ALL" && !typeFilter) || typeFilter === t
                ? "border-transparent bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
                : "border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {t === "PPT" ? "Chapter / Unit PPTs" : t === "PDF" ? "Chapter PDFs" : t}
          </Link>
        ))}
      </div>

      {/* Materials List */}
      <div className="divide-y divide-line rounded-xl border border-line bg-surface shadow-sm">
        {materials.map((m) => (
          <div key={m.id} className="flex flex-wrap items-start justify-between gap-3 p-4">
            <div className="min-w-0 max-w-2xl space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded-md border px-2 py-0.5 font-semibold ${TYPE_COLORS[m.type] ?? "bg-brand/10 text-brand border-brand/20"}`}>
                  {m.type}
                </span>
                <span className="rounded bg-bg px-2 py-0.5 font-medium text-ink">
                  Unit {m.session.unit.number} · Session {m.session.number}
                </span>
                <span className="text-muted truncate">{m.session.title}</span>
              </div>
              <p className="text-sm font-semibold text-ink">{m.title}</p>
              {m.url && (
                <div className="flex flex-wrap gap-2 pt-0.5">
                  <a href={m.url} target="_blank" rel="noreferrer" className="btn-ghost !py-1 !px-2.5 text-xs text-brand">
                    {m.type === "PPT" ? "Open / Download PPT ↗" : "Open / View File ↗"}
                  </a>
                </div>
              )}
              {m.body && <pre className="mt-1 max-h-28 overflow-auto rounded-lg bg-bg p-2.5 text-xs whitespace-pre-wrap">{m.body}</pre>}
            </div>
            <div className="flex flex-col items-end gap-2">
              <UniversalPublishControl model="learningMaterial" id={m.id} state={m.publishState} publishAt={m.publishAt} compact />
              <ConfirmButton action={deleteLearningMaterial.bind(null, m.id)} message={`Delete "${m.title}"?`}>Remove</ConfirmButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
