import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, GraduationCap, Grid, ShieldCheck } from "lucide-react";
import { CourseFilePreview, type CourseFilePreviewData } from "@/components/course-file-preview";
import { getSectionPdf } from "@/lib/course-file-pdfs";
import { LazyPdfFrame } from "@/components/lazy-pdf-frame";

export interface ShowcaseDoc {
  id: string;
  sectionCode: string | null;
  category: string;
  title: string;
  description: string | null;
  bodyMarkdown: string | null;
  structuredData: any;
  publishState: string;
  versions: Array<{ id: string; version: number; fileName: string; mimeType: string; storagePath: string; note: string | null }>;
}

const LETTER_COLORS = [
  "text-indigo-600 dark:text-indigo-400",
  "text-purple-600 dark:text-purple-400",
  "text-emerald-600 dark:text-emerald-400",
  "text-rose-600 dark:text-rose-400",
  "text-amber-600 dark:text-amber-400",
  "text-sky-600 dark:text-sky-400",
];

const NO_PDF_HINTS: Record<string, { badge: string; lines: string[]; href: string }> = {
  F: {
    badge: "Live Roster & Attendance",
    lines: ["Enrolled Student Roster", "Sessions Completed Tracking", "Practicals & ALAs Progress"],
    href: "/faculty/students",
  },
  I: {
    badge: "Materials & PPTs Library",
    lines: ["Unit-wise Chapter PDFs", "Session Slides & Notes", "Hands-on Teaching Assets"],
    href: "/faculty/materials",
  },
  J: {
    badge: "303-Question Bank",
    lines: ["225 Session-Wise Questions", "30 Quiz MCQs + 24 Short Qs", "24 Assignment Questions"],
    href: "/faculty/important-questions",
  },
  L: {
    badge: "SEE Practical Tasks (1–5)",
    lines: ["Module 1–5 SEE Tasks (20 Marks each)", "Total 100 Marks SEE Blueprint", "Marking Rubrics & Prep Sessions"],
    href: "/faculty/alas",
  },
};

export function CourseFileShowcase({
  baseHref,
  manageHref,
  selectedCode,
  docs,
  previewData,
  institutionalMaps,
  isFaculty,
}: {
  baseHref: string;
  manageHref?: string;
  selectedCode: string;
  docs: ShowcaseDoc[];
  previewData: CourseFilePreviewData;
  institutionalMaps?: any;
  isFaculty: boolean;
}) {
  const activeKey = selectedCode.toUpperCase() || "HOME";
  const isHome = activeKey === "HOME";
  const selectedDoc = isHome ? undefined : docs.find((d) => (d.sectionCode ?? "").toUpperCase() === activeKey) ?? docs[0];
  const resolvedCode = isHome ? "HOME" : (selectedDoc?.sectionCode ?? "").toUpperCase();

  const activePdf = getSectionPdf(resolvedCode);
  const homePdf = getSectionPdf("HOME");
  const activeIdx = isHome ? -1 : docs.findIndex((d) => d.id === selectedDoc?.id);
  const prevDoc = activeIdx > 0 ? docs[activeIdx - 1] : null;
  const nextDoc = activeIdx === -1 ? docs[0] ?? null : docs[activeIdx + 1] ?? null;
  const items: any[] = (selectedDoc?.structuredData as any)?.items ?? [];

  return (
    <div className="space-y-6">
      {/* Dark Violet/Indigo Hero Banner inspired by GMIU Subject File (A to Z) */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 p-7 text-white shadow-lg sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-200">
              <GraduationCap className="h-4 w-4" />
              <span>Gyanmanjari Innovative University · Computer Engineering · {previewData.course.code}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {previewData.course.title}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-200/90">
              Course File (A to Z) · AY 2026–27 · Credits: 5 (CI 4 | T 0 | P 2) · SEE 100 + CCE 50 = 150 Marks · Faculty: {previewData.course.facultyName ?? "Remona Frangrance Denny"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {homePdf && (
              <a href={homePdf.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/20 transition">
                <ExternalLink className="h-3.5 w-3.5" /> Cover &amp; Calendar
              </a>
            )}
            <a href="/course-file/complete-course-file.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/20 transition">
              <Download className="h-3.5 w-3.5" /> Full Course File PDF
            </a>
            {isFaculty && manageHref && (
              <Link href={manageHref} prefetch={false} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-400 transition shadow-sm">
                Manage / Upload
              </Link>
            )}
          </div>
        </div>

        {/* Quick A-Z Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-white/15 pt-4">
          <Link
            href={`${baseHref}?section=HOME`}
            prefetch={false}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
              isHome ? "bg-white text-indigo-950 shadow-sm" : "bg-white/10 text-indigo-100 hover:bg-white/20"
            }`}
          >
            <Grid className="h-3 w-3" /> All (A–Z)
          </Link>
          {docs.map((d) => {
            const c = (d.sectionCode ?? "").toUpperCase();
            const isSel = !isHome && resolvedCode === c;
            return (
              <Link
                key={d.id}
                href={`${baseHref}?section=${encodeURIComponent(c || d.id)}`}
                prefetch={false}
                title={d.title}
                className={`rounded-md px-2 py-1 text-xs font-bold transition ${
                  isSel ? "bg-white text-indigo-950 shadow-sm" : "bg-white/10 text-indigo-100 hover:bg-white/20"
                }`}
              >
                {c || "•"}
              </Link>
            );
          })}
        </div>
      </section>

      {isHome ? (
        /* 4-Column A-Z Visual PDF Showcase Grid matching GMIU DBMS Subject File */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {docs.map((doc, idx) => {
            const code = (doc.sectionCode ?? "").toUpperCase();
            const secPdf = getSectionPdf(code);
            const shortTitle = doc.title.replace(/^[A-Z]\.\s*/, "");
            const hint = NO_PDF_HINTS[code];
            const letterColor = LETTER_COLORS[idx % LETTER_COLORS.length];

            return (
              <div
                key={doc.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-sm transition hover:border-brand/50 hover:shadow-md"
              >
                {/* Embedded PDF Thumbnail / Live Portal Frame */}
                <div className="relative h-64 w-full overflow-hidden border-b border-line bg-zinc-900">
                  {secPdf ? (
                    <>
                      <LazyPdfFrame
                        eager={idx < 4}
                        src={`${secPdf.file}#toolbar=0&navpanes=0&scrollbar=0&page=1&view=FitH`}
                        title={doc.title}
                        className="h-full w-full bg-white"
                      />
                      <a
                        href={secPdf.file}
                        target="_blank"
                        rel="noreferrer"
                        title={`Open Section ${code} PDF fullscreen`}
                        className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-black/70 text-white backdrop-blur hover:bg-brand transition"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">
                        {secPdf.pages[1] > secPdf.pages[0]
                          ? `Pages ${secPdf.pages[0]}–${secPdf.pages[1]}`
                          : `Page ${secPdf.pages[0]}`}
                      </span>
                    </>
                  ) : (
                    <div className="flex h-full flex-col justify-between bg-gradient-to-br from-indigo-500/15 via-surface to-emerald-500/15 p-4">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-[10px] font-semibold text-brand">
                          {hint?.badge ?? "Live Portal Record"}
                        </span>
                        <FileText className="h-4 w-4 text-muted" />
                      </div>
                      <ul className="space-y-1.5 text-xs text-ink">
                        {(hint?.lines ?? [doc.description ?? "Structured academic record"]).map((ln, i) => (
                          <li key={i} className="rounded border border-line bg-surface/80 px-2.5 py-1.5 font-medium">
                            {ln}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`${baseHref}?section=${encodeURIComponent(code || doc.id)}`}
                        prefetch={false}
                        className="text-center text-xs font-semibold text-brand hover:underline"
                      >
                        Open Live Data →
                      </Link>
                    </div>
                  )}
                </div>

                {/* Big Centered Letter A–Z + Clean Title underneath */}
                <Link
                  href={`${baseHref}?section=${encodeURIComponent(code || doc.id)}`}
                  prefetch={false}
                  className="flex flex-1 flex-col items-center justify-center px-4 py-4 text-center hover:bg-brand/5 transition"
                >
                  <span className={`text-2xl font-serif font-bold tracking-wide ${letterColor}`}>
                    {code || "•"}
                  </span>
                  <span className="mt-1 text-sm font-medium text-ink group-hover:text-brand line-clamp-2">
                    {shortTitle}
                  </span>
                  {isFaculty && (
                    <span
                      className={`mt-2 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        doc.publishState === "FACULTY_ONLY"
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {doc.publishState === "FACULTY_ONLY" ? "Faculty Only" : "Published"}
                    </span>
                  )}
                </Link>
              </div>
            );
          })}
        </div>
      ) : selectedDoc ? (
        /* Individual Section Read-Only Full Viewer */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href={`${baseHref}?section=HOME`} prefetch={false} className="btn-ghost text-xs">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Course File Grid (A–Z)
            </Link>
            {activePdf && (
              <div className="flex flex-wrap gap-2">
                <a href={activePdf.file} target="_blank" rel="noreferrer" className="btn-ghost text-xs">
                  <ExternalLink className="h-3.5 w-3.5" /> Open Fullscreen PDF
                </a>
                <a href={activePdf.file} download className="btn text-xs">
                  <Download className="h-3.5 w-3.5" /> Download Section {selectedDoc.sectionCode} PDF
                </a>
              </div>
            )}
          </div>

          <section className="rounded-xl border border-line bg-surface p-6 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-brand px-2.5 py-0.5 text-xs font-bold text-white">
                Section {selectedDoc.sectionCode ?? "•"}
              </span>
              <span className="rounded bg-bg px-2 py-0.5 text-xs text-muted">{selectedDoc.category}</span>
              {isFaculty && selectedDoc.publishState === "FACULTY_ONLY" && (
                <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                  <ShieldCheck className="h-3 w-3" /> Faculty Only
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold">{selectedDoc.title}</h2>
            {selectedDoc.description && <p className="text-sm text-muted">{selectedDoc.description}</p>}
            {selectedDoc.bodyMarkdown && (
              <div className="rounded-lg border border-line bg-bg p-4 text-sm whitespace-pre-wrap">
                {selectedDoc.bodyMarkdown}
              </div>
            )}
          </section>

          {activePdf && (
            <section className="rounded-xl border border-line bg-surface p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-sm">
                  {activePdf.label} (Pages {activePdf.pages[0]}
                  {activePdf.pages[1] > activePdf.pages[0] ? `–${activePdf.pages[1]}` : ""})
                </h3>
                <a href={activePdf.file} target="_blank" rel="noreferrer" className="text-xs font-medium text-brand hover:underline">
                  Open Fullscreen ↗
                </a>
              </div>
              <iframe
                src={`${activePdf.file}#view=FitH`}
                title={selectedDoc.title}
                className="h-[740px] w-full rounded-lg border border-line bg-white"
              />
            </section>
          )}

          <section className="rounded-xl border border-line bg-surface p-6 shadow-sm space-y-4">
            <h3 className="font-semibold text-sm">Structured Data — {selectedDoc.title}</h3>
            <CourseFilePreview code={selectedDoc.sectionCode} items={items} data={previewData} isFaculty={isFaculty} />

            {resolvedCode === "G" && institutionalMaps && (
              <div className="grid gap-4 pt-3 lg:grid-cols-2 text-xs">
                <div className="overflow-x-auto rounded-lg border border-line">
                  <table className="w-full">
                    <thead className="border-b border-line bg-bg text-left text-muted">
                      <tr><th className="p-2">ATP Particular</th><th className="p-2">Sessions</th><th className="p-2">Evidence</th></tr>
                    </thead>
                    <tbody>
                      {(institutionalMaps.atp ?? []).map((r: any, i: number) => (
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
                      {(institutionalMaps.sevenM ?? []).map((r: any, i: number) => (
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
            )}

            {selectedDoc.versions.length > 0 && (
              <div className="rounded-lg border border-line bg-bg p-4 space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Uploaded Versions</h4>
                <ul className="space-y-1.5 text-xs">
                  {selectedDoc.versions.map((v) => (
                    <li key={v.id} className="flex items-center justify-between gap-2 rounded bg-surface px-3 py-2">
                      <span>v{v.version} — <strong>{v.fileName}</strong> {v.note ? `· ${v.note}` : ""}</span>
                      <a href={v.storagePath} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                        Open / Download
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-5 py-3 text-xs">
            {prevDoc ? (
              <Link href={`${baseHref}?section=${encodeURIComponent(prevDoc.sectionCode ?? prevDoc.id)}`} prefetch={false} className="btn-ghost text-xs">
                <ChevronLeft className="h-3.5 w-3.5" /> {prevDoc.title}
              </Link>
            ) : (
              <Link href={`${baseHref}?section=HOME`} prefetch={false} className="btn-ghost text-xs">
                <ChevronLeft className="h-3.5 w-3.5" /> Back to All (A–Z)
              </Link>
            )}
            {nextDoc && (
              <Link href={`${baseHref}?section=${encodeURIComponent(nextDoc.sectionCode ?? nextDoc.id)}`} prefetch={false} className="btn-ghost text-xs">
                {nextDoc.title} <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
