import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageTitle, Empty } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { StateBadge } from "@/components/publish-control";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ConfirmButton } from "@/components/confirm-button";
import { ActionForm } from "@/components/action-form";
import { CourseFilePreview } from "@/components/course-file-preview";
import { getCourseFilePreviewData } from "@/lib/course-file-context";
import { getPrimaryCourse } from "@/lib/queries";
import { addCourseDocument, updateCourseDocument, addDocumentVersionRecord, deleteCourseDocument } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyCourseFile({ searchParams }: { searchParams: { q?: string; cat?: string; vis?: string; expand?: string } }) {
  const course = await getPrimaryCourse();
  if (!course) return <Empty title="No course found" body="Run npm run db:seed first." />;

  const q = searchParams.q?.trim();
  const cat = searchParams.cat?.trim();
  const vis = searchParams.vis?.trim();
  const expandAll = searchParams.expand === "1";

  const [allDocsCount, docs, previewData] = await Promise.all([
    prisma.courseDocument.groupBy({ by: ["publishState"], where: { courseId: course.id }, _count: true }),
    prisma.courseDocument.findMany({
      where: {
        courseId: course.id,
        ...(cat ? { category: cat as any } : {}),
        ...(vis ? { publishState: vis as any } : {}),
        ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }, { sectionCode: { contains: q, mode: "insensitive" } }] } : {}),
      },
      orderBy: [{ srNo: "asc" }, { createdAt: "asc" }],
      include: { versions: { orderBy: { version: "desc" } } },
    }),
    expandAll ? getCourseFilePreviewData(course.id, true, undefined, course) : Promise.resolve(null),
  ]);

  const facOnlyCount = allDocsCount.find((g) => g.publishState === "FACULTY_ONLY")?._count ?? 0;
  const pubCount = allDocsCount.find((g) => g.publishState === "PUBLISHED")?._count ?? 0;
  const totalCount = allDocsCount.reduce((s, g) => s + g._count, 0);
  const maps = (course.courseFileMeta as any)?.institutionalMaps;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Course File (A–Z) — Official Faculty & Department Record"
          sub="All 26 Sections (A–Z) are always visible to Faculty below. Badges show Student visibility (Faculty only = hidden from Students until published)."
        />
        <div className="flex flex-wrap gap-2">
          <Link href="/faculty/course-file/showcase" className="btn text-xs">
            Open Read-Only Showcase (A–Z)
          </Link>
          <Link href={expandAll ? "/faculty/course-file" : "/faculty/course-file?expand=1"} className="btn-ghost text-xs">
            {expandAll ? "Collapse All" : "Open Complete Binder (A–Z)"}
          </Link>
          <PrintButton label="Department PDF Export" />
        </div>
      </div>

      {/* Visibility Legend & Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 text-xs">
        <div className="flex flex-wrap gap-2">
          <Link href="/faculty/course-file" className={`rounded-lg px-3 py-1.5 font-medium ${!vis ? "bg-brand text-white" : "bg-bg text-muted hover:text-ink"}`}>
            All Sections ({totalCount})
          </Link>
          <Link href="/faculty/course-file?vis=FACULTY_ONLY&expand=1" className={`rounded-lg px-3 py-1.5 font-medium ${vis === "FACULTY_ONLY" ? "bg-brand text-white" : "bg-bg text-muted hover:text-ink"}`}>
            Faculty Only ({facOnlyCount})
          </Link>
          <Link href="/faculty/course-file?vis=PUBLISHED&expand=1" className={`rounded-lg px-3 py-1.5 font-medium ${vis === "PUBLISHED" ? "bg-brand text-white" : "bg-bg text-muted hover:text-ink"}`}>
            Published to Students ({pubCount})
          </Link>
        </div>
        <span className="text-muted">Click any section below (or Open Complete Binder) to inspect content, add notes/files, or publish to students.</span>
      </div>

      {/* Add New Course File Item */}
      <details className="rounded-xl border border-line bg-surface p-5">
        <summary className="cursor-pointer font-semibold text-sm">+ Add New Course Document / Department Evidence</summary>
        <ActionForm action={addCourseDocument} resetOnSuccess successMessage="Document saved as Faculty Only!" className="mt-4 grid gap-3 md:grid-cols-3">
          <input type="hidden" name="courseId" value={course.id} />
          <input name="sectionCode" placeholder="Section Code (e.g. G, H, L)" className="input text-sm" />
          <select name="category" className="input text-sm" defaultValue="COURSE_FILE">
            <option value="COURSE_FILE">Course File</option>
            <option value="COURSE_INFO">Course Information</option>
            <option value="OUTCOMES">Outcomes & CO-PO</option>
            <option value="TEACHING_PLAN">Teaching Plan</option>
            <option value="SYLLABUS">Syllabus</option>
            <option value="SCHEDULE">Academic Schedule</option>
            <option value="ALA_DOC">ALA Documentation</option>
            <option value="ASSESSMENT_RECORD">Assessment Records</option>
            <option value="METHODOLOGY">Teaching Methodologies</option>
            <option value="PERFORMANCE">Performance Records</option>
            <option value="EVIDENCE">Academic Evidence</option>
            <option value="OBSERVATION">Faculty Observations</option>
            <option value="COMPLETION_REPORT">Completion Report</option>
            <option value="DEPARTMENT">Department Document</option>
            <option value="OTHER">Other</option>
          </select>
          <input name="title" placeholder="Document title" required className="input text-sm" />
          <input name="description" placeholder="Short description" className="input text-sm md:col-span-3" />
          <textarea name="bodyMarkdown" rows={3} placeholder="Document content, notes, or faculty observations..." className="input text-sm md:col-span-3" />
          <div><button type="submit" className="btn text-xs">Save as Faculty Only</button></div>
        </ActionForm>
      </details>

      {/* Filter */}
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Filter sections (A-Z, title, topic...)" className="input max-w-xs text-sm" />
        <button className="btn-ghost text-sm">Filter</button>
      </form>

      {/* Course File List */}
      <div className="space-y-4">
        {docs.map((doc) => {
          const items: any[] = (doc.structuredData as any)?.items ?? [];
          return (
            <details key={doc.id} open={expandAll || undefined} className="rounded-xl border border-line bg-surface p-5">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-semibold">{doc.title}</span>
                  <p className="text-xs text-muted">{doc.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-bg px-2 py-0.5 text-xs text-muted">{doc.category}</span>
                  <StateBadge state={doc.publishState} at={doc.publishAt} />
                </div>
              </summary>

              <div className="mt-4 space-y-4 border-t border-line pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <UniversalPublishControl model="courseDocument" id={doc.id} state={doc.publishState} publishAt={doc.publishAt} />
                  <ConfirmButton action={deleteCourseDocument.bind(null, doc.id)} message={`Delete "${doc.title}"?`}>
                    Delete Document
                  </ConfirmButton>
                </div>

                {/* Edit Metadata & Body */}
                <ActionForm action={updateCourseDocument} successMessage="Document content updated!" className="grid gap-2.5">
                  <input type="hidden" name="id" value={doc.id} />
                  <input name="title" defaultValue={doc.title} required className="input text-sm font-medium" />
                  <input name="description" defaultValue={doc.description ?? ""} placeholder="Description" className="input text-sm" />
                  <textarea
                    name="bodyMarkdown"
                    rows={3}
                    defaultValue={doc.bodyMarkdown ?? ""}
                    placeholder="Faculty notes, observation details, or completion report summary..."
                    className="input text-sm"
                  />
                  <div><button type="submit" className="btn-ghost text-xs">Update Document Content</button></div>
                </ActionForm>

                {/* Live Course File Content Preview (Sections A-Z) */}
                {previewData ? (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Document Content Preview</h4>
                    <CourseFilePreview code={doc.sectionCode} items={items} data={previewData} isFaculty={true} />
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg px-3 py-2 text-xs">
                    <span className="text-muted">Live table &amp; PDF preview loads on demand for fast performance.</span>
                    <div className="flex gap-3">
                      <Link
                        href={`/faculty/course-file/showcase?section=${encodeURIComponent(doc.sectionCode ?? doc.id)}`}
                        prefetch={false}
                        className="font-semibold text-brand hover:underline"
                      >
                        Open Section {doc.sectionCode ?? ""} Showcase →
                      </Link>
                      <Link href="/faculty/course-file?expand=1" prefetch={false} className="font-medium text-muted hover:text-ink underline">
                        Load All Previews
                      </Link>
                    </div>
                  </div>
                )}

                {/* Document Versions */}
                <div className="rounded-lg border border-line bg-bg p-3 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Version History ({doc.versions.length})</h4>
                  {doc.versions.length > 0 && (
                    <ul className="space-y-1 text-xs">
                      {doc.versions.map((v) => (
                        <li key={v.id} className="flex flex-wrap items-center justify-between gap-2 rounded bg-surface px-2.5 py-1.5">
                          <span>v{v.version} — <strong>{v.fileName}</strong> ({v.mimeType}) {v.note ? `· ${v.note}` : ""}</span>
                          <a href={v.storagePath} target="_blank" rel="noreferrer" className="text-brand hover:underline">Open / Download</a>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ActionForm action={addDocumentVersionRecord} resetOnSuccess successMessage="Version added!" className="grid gap-2 pt-1 md:grid-cols-[1fr_1fr_1fr_auto]">
                    <input type="hidden" name="documentId" value={doc.id} />
                    <input name="fileName" placeholder="File name (e.g. CourseFile_v2.pdf)" required className="input !py-1 text-xs" />
                    <input name="storagePath" placeholder="Storage / Drive / PDF URL" required className="input !py-1 text-xs" />
                    <input name="note" placeholder="Version note" className="input !py-1 text-xs" />
                    <button type="submit" className="btn-ghost !py-1 text-xs">+ Add Version</button>
                  </ActionForm>
                </div>
              </div>
            </details>
          );
        })}
      </div>

      {/* Institutional Academic Maps (ATP / TPA / 7M) from Excel */}
      {maps && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-4">
          <h2 className="font-semibold">Department Alignment Maps (ATP, Institutional TPA & 7M Evidence)</h2>
          <div className="grid gap-4 lg:grid-cols-2 text-xs">
            <div className="overflow-x-auto rounded-lg border border-line">
              <table className="w-full">
                <thead className="border-b border-line bg-bg text-left text-muted">
                  <tr><th className="p-2">ATP Particular</th><th className="p-2">Sessions</th><th className="p-2">Evidence</th></tr>
                </thead>
                <tbody>
                  {(maps.atp ?? []).map((r: any, i: number) => (
                    <tr key={i} className="border-b border-line last:border-0">
                      <td className="p-2 font-medium">{r.B}</td>
                      <td className="p-2">{r.C}</td>
                      <td className="p-2 text-muted">{r.D}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto rounded-lg border border-line">
              <table className="w-full">
                <thead className="border-b border-line bg-bg text-left text-muted">
                  <tr><th className="p-2">7M Target</th><th className="p-2">Sessions</th><th className="p-2">Subject Evidence</th></tr>
                </thead>
                <tbody>
                  {(maps.sevenM ?? []).map((r: any, i: number) => (
                    <tr key={i} className="border-b border-line last:border-0">
                      <td className="p-2 font-medium">{r.B}</td>
                      <td className="p-2">{r.C ?? "—"}</td>
                      <td className="p-2 text-muted">{r.D}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
