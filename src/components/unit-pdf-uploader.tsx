"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, FileUp, Loader2 } from "lucide-react";

interface UnitOption {
  id: string;
  number: number;
  title: string;
  sessions: Array<{ id: string; number: number; title: string }>;
}

export function UnitPdfUploader({ units }: { units: UnitOption[] }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedUnitId, setSelectedUnitId] = useState(units[0]?.id ?? "");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [selectedType, setSelectedType] = useState<"PPT" | "PDF">("PPT");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const activeUnit = units.find((u) => u.id === selectedUnitId);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const fd = new FormData(e.currentTarget);
      const res = await fetch("/api/upload-pdf", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ ok: false, text: data.error || "Upload failed." });
      } else {
        setMsg({ ok: true, text: `Uploaded "${data.title}" — now visible to students in Chapter PPTs & Materials!` });
        setSelectedFileName("");
        setSelectedType("PPT");
        formRef.current?.reset();
        setSelectedUnitId(units[0]?.id ?? "");
        router.refresh();
      }
    } catch {
      setMsg({ ok: false, text: "Network error while uploading file." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-surface to-emerald-500/10 p-6 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
            <FileUp className="h-3.5 w-3.5" /> Upload Chapter / Unit PPT or PDF for Students
          </span>
          <h2 className="mt-2 text-lg font-bold text-ink">Upload Unit PPT / Slides (Chapter 1, Chapter 2, Chapter 3...)</h2>
          <p className="text-xs text-muted">
            Select a Chapter / Unit and upload your PowerPoint slides (.ppt, .pptx) or PDF file (up to 50 MB). Published files appear directly on Students&apos; Chapter PPTs &amp; Notes page and inside Unit sessions.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <label className="block text-xs font-medium space-y-1">
          <span className="text-muted">Chapter / Unit</span>
          <select
            name="unitId"
            value={selectedUnitId}
            onChange={(e) => setSelectedUnitId(e.target.value)}
            required
            className="input text-sm"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                Chapter / Unit {u.number}: {u.title}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium space-y-1">
          <span className="text-muted">Session (optional)</span>
          <select name="sessionId" className="input text-sm" defaultValue="">
            <option value="">First session of Unit {activeUnit?.number ?? ""}</option>
            {(activeUnit?.sessions ?? []).map((s) => (
              <option key={s.id} value={s.id}>
                Session {s.number}: {s.title}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium space-y-1">
          <span className="text-muted">Presentation / File Title</span>
          <input name="title" placeholder="e.g. Unit 1: Introduction to SE (PPT)" className="input text-sm" />
        </label>

        <label className="block text-xs font-medium space-y-1">
          <span className="text-muted">Student Visibility</span>
          <select name="publishState" className="input text-sm" defaultValue="PUBLISHED">
            <option value="PUBLISHED">Publish to Students Now</option>
            <option value="FACULTY_ONLY">Faculty Only (Keep Draft)</option>
          </select>
        </label>
      </div>

      <input type="hidden" name="type" value={selectedType} />

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex flex-1 min-w-[240px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-indigo-500/40 bg-surface px-4 py-3 text-xs hover:border-indigo-500 transition">
          <span className="truncate font-medium text-ink">
            {selectedFileName ? `Selected: ${selectedFileName}` : "Click to choose a PowerPoint (.ppt, .pptx) or PDF file..."}
          </span>
          <span className="shrink-0 rounded-md bg-indigo-500/10 px-2.5 py-1 font-semibold text-indigo-600 dark:text-indigo-300">
            Browse PPT / PDF
          </span>
          <input
            type="file"
            name="file"
            accept=".ppt,.pptx,.pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf"
            required
            onChange={(e) => {
              const name = e.target.files?.[0]?.name ?? "";
              setSelectedFileName(name);
              setSelectedType(name.toLowerCase().endsWith(".pdf") ? "PDF" : "PPT");
            }}
            className="hidden"
          />
        </label>

        <button type="submit" disabled={busy} className="btn py-3 px-5">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileUp className="h-4 w-4" />}
          {busy ? "Uploading..." : "Upload Unit PPT"}
        </button>
      </div>

      {msg && (
        <div
          className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium ${
            msg.ok
              ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {msg.ok && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{msg.text}</span>
        </div>
      )}
    </form>
  );
}
