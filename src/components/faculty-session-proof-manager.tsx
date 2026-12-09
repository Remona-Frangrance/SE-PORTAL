"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  Download,
  FileText,
  ImagePlus,
  Loader2,
  Trash2,
  Users,
} from "lucide-react";
import type { ActivityPhotoProof } from "@/lib/engine-types";
import {
  deleteFacultySessionPhotoAction,
  saveFacultySessionPhotoAction,
} from "@/actions/sop";

export interface FacultySessionProofRow {
  sessionId: string;
  sessionNumber: number;
  unitNumber: number;
  title: string;
  activityName: string;
  onlineParticipated: number;
  totalStudentsEnrolled: number;
  facultyPhotos: ActivityPhotoProof[];
  sopSigned: boolean;
}

export function FacultySessionProofManager({
  rows,
}: {
  rows: FacultySessionProofRow[];
}) {
  const [unitFilter, setUnitFilter] = useState<number | "ALL">("ALL");
  const [onlyWithProof, setOnlyWithProof] = useState(false);
  const [items, setItems] = useState<FacultySessionProofRow[]>(rows);
  const [busySessionId, setBusySessionId] = useState<string | null>(null);
  const [captionMap, setCaptionMap] = useState<Record<string, string>>({});
  const [statusMap, setStatusMap] = useState<Record<string, string>>({});
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  async function compressJpeg(file: File, maxDim = 1280, quality = 0.78): Promise<string> {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Invalid image file"));
        el.src = url;
      });
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * ratio));
      const h = Math.max(1, Math.round(img.height * ratio));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      return canvas.toDataURL("image/jpeg", quality);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function handlePhotoUpload(row: FacultySessionProofRow, file: File | null) {
    if (!file) return;
    setBusySessionId(row.sessionId);
    setStatusMap((prev) => ({ ...prev, [row.sessionId]: "Uploading photo..." }));
    try {
      const signRes = await fetch("/api/cloudinary-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionNumber: row.sessionNumber }),
      });
      const signData = signRes.ok
        ? ((await signRes.json()) as {
            configured: boolean;
            cloudName?: string;
            apiKey?: string;
            timestamp?: number;
            folder?: string;
            signature?: string;
          })
        : { configured: false };

      let finalUrl = "";
      let publicId: string | undefined;

      if (signData.configured && signData.cloudName && signData.apiKey && signData.signature) {
        const compressed = await compressJpeg(file, 1280, 0.78);
        const fd = new FormData();
        fd.append("file", compressed);
        fd.append("api_key", signData.apiKey);
        fd.append("timestamp", String(signData.timestamp));
        fd.append("folder", signData.folder ?? `se-portal/faculty-session-${row.sessionNumber}`);
        fd.append("signature", signData.signature);

        const upRes = await fetch(`https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`, {
          method: "POST",
          body: fd,
        });
        const upJson = (await upRes.json()) as {
          secure_url?: string;
          public_id?: string;
          error?: { message?: string };
        };
        if (!upRes.ok || !upJson.secure_url) {
          throw new Error(upJson.error?.message || "Cloudinary upload failed");
        }
        finalUrl = upJson.secure_url;
        publicId = upJson.public_id;
      } else {
        finalUrl = await compressJpeg(file, 720, 0.6);
      }

      const caption = captionMap[row.sessionId]?.trim() || `Session ${row.sessionNumber} Class Photo`;
      const res = await saveFacultySessionPhotoAction({
        sessionId: row.sessionId,
        caption,
        dataUrl: finalUrl,
        publicId,
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((it) => (it.sessionId === row.sessionId ? { ...it, facultyPhotos: res.photos } : it)),
        );
        setCaptionMap((prev) => ({ ...prev, [row.sessionId]: "" }));
        setStatusMap((prev) => ({ ...prev, [row.sessionId]: "Photo added ✓" }));
      } else {
        setStatusMap((prev) => ({ ...prev, [row.sessionId]: res.error }));
      }
    } catch (err) {
      setStatusMap((prev) => ({
        ...prev,
        [row.sessionId]: err instanceof Error ? err.message : "Upload failed",
      }));
    } finally {
      setBusySessionId(null);
      const ref = fileRefs.current[row.sessionId];
      if (ref) ref.value = "";
    }
  }

  async function handleDeletePhoto(row: FacultySessionProofRow, photoId: string) {
    setBusySessionId(row.sessionId);
    try {
      const res = await deleteFacultySessionPhotoAction({
        sessionId: row.sessionId,
        photoId,
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((it) => (it.sessionId === row.sessionId ? { ...it, facultyPhotos: res.photos } : it)),
        );
      }
    } finally {
      setBusySessionId(null);
    }
  }

  const visible = items.filter((r) => {
    if (unitFilter !== "ALL" && r.unitNumber !== unitFilter) return false;
    if (onlyWithProof && r.facultyPhotos.length === 0 && r.onlineParticipated === 0) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          {(["ALL", 1, 2, 3, 4, 5] as const).map((u) => (
            <button
              key={String(u)}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`rounded-xl px-3.5 py-2 font-bold transition ${
                unitFilter === u
                  ? "bg-indigo-600 text-white"
                  : "border border-line bg-bg text-ink hover:bg-indigo-50"
              }`}
            >
              {u === "ALL" ? "All 45 Sessions" : `Unit ${u}`}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyWithProof((v) => !v)}
            className={`rounded-xl border px-3.5 py-2 font-bold transition ${
              onlyWithProof
                ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                : "border-line bg-bg text-muted hover:text-ink"
            }`}
          >
            {onlyWithProof ? "Active Sessions Only ✓" : "Filter Active Sessions"}
          </button>
        </div>

        <a
          href={unitFilter === "ALL" ? "/api/faculty/plm-dossier-pdf" : `/api/faculty/plm-dossier-pdf?unit=${unitFilter}`}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 font-bold text-white shadow-sm hover:bg-indigo-700"
        >
          <Download className="h-4 w-4" />
          Download {unitFilter === "ALL" ? "Full Proof PDF" : `Unit ${unitFilter} Proof PDF`}
        </a>
      </div>

      <div className="space-y-4">
        {visible.map((row) => {
          const isBusy = busySessionId === row.sessionId;
          return (
            <div key={row.sessionId} className="rounded-2xl border border-line bg-surface p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-extrabold text-white">
                      Unit {row.unitNumber} · S{row.sessionNumber}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-800">
                      <Users className="h-4 w-4" />
                      Participated: {row.onlineParticipated}
                      {row.totalStudentsEnrolled > 0 ? ` / ${row.totalStudentsEnrolled}` : ""}
                    </span>
                    {row.facultyPhotos.length > 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-sm font-bold text-sky-800">
                        <Camera className="h-4 w-4" />
                        {row.facultyPhotos.length} Photo{row.facultyPhotos.length === 1 ? "" : "s"}
                      </span>
                    )}
                    {row.sopSigned && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-800">
                        <CheckCircle2 className="h-4 w-4" /> SOP Signed
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-ink break-words">{row.activityName}</h3>
                  {row.title !== row.activityName && (
                    <p className="text-sm text-muted break-words">{row.title}</p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 text-sm">
                  <Link
                    href={`/faculty/sop?s=${row.sessionNumber}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 py-2 font-bold text-ink hover:bg-indigo-50"
                  >
                    <FileText className="h-4 w-4" /> Daily SOP
                  </Link>
                  <a
                    href={`/api/faculty/plm-dossier-pdf?session=${row.sessionNumber}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 font-bold text-white hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" /> Session PDF
                  </a>
                </div>
              </div>

              {/* Clean Single-Row Faculty Classroom Photo Upload Bar */}
              <div className="flex flex-col gap-3 rounded-xl border border-line bg-bg/60 p-3.5 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={captionMap[row.sessionId] ?? ""}
                  onChange={(e) =>
                    setCaptionMap((p) => ({ ...p, [row.sessionId]: e.target.value }))
                  }
                  placeholder={`Photo caption (optional, e.g. "S${row.sessionNumber} classroom activity")`}
                  className="input flex-1"
                />
                <input
                  ref={(el) => {
                    fileRefs.current[row.sessionId] = el;
                  }}
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handlePhotoUpload(row, e.target.files?.[0] ?? null)}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => fileRefs.current[row.sessionId]?.click()}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {isBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                  Upload Class Photo ({row.facultyPhotos.length}/6)
                </button>
              </div>

              {statusMap[row.sessionId] && (
                <div className="text-sm font-bold text-emerald-700">{statusMap[row.sessionId]}</div>
              )}

              {row.facultyPhotos.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {row.facultyPhotos.map((ph) => (
                    <div key={ph.id} className="overflow-hidden rounded-xl border border-line bg-bg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ph.dataUrl} alt={ph.caption} loading="lazy" className="h-44 w-full object-cover" />
                      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-ink">{ph.caption}</div>
                          <div className="text-xs text-muted">
                            {ph.uploadedAt ? new Date(ph.uploadedAt).toLocaleDateString() : ""}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDeletePhoto(row, ph.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          title="Delete photo"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
