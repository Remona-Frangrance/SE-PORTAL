"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Hand,
  ImagePlus,
  Loader2,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { PlmSessionPlan } from "@/lib/plm-types";
import {
  ENGINE_LABELS,
  type ActivityMistakeItem,
  type ActivityPhotoProof,
  type EngineCode,
} from "@/lib/engine-types";
import { SESSION_ENGINE_REGISTRY } from "@/lib/session-engines-data";
import {
  deleteActivityPhotoAction,
  logActivityMistakeAction,
  saveActivityPhotoAction,
} from "@/actions/activity-live";
import { saveActivityEvidence } from "@/actions/student";
import { ActionForm } from "@/components/action-form";
import {
  AnimatedSimulatorEngine,
  DiagramBuilderEngine,
  DragDropMatchEngine,
  LiveQuizPollLeaderboardEngine,
  PredictCommitRevealEngine,
} from "./EnginesAtoE";
import {
  CalculatorWorksheetEngine,
  EscapeRoomEngine,
  PeerReviewGalleryEngine,
  RealtimeVoteAuctionPokerEngine,
  ScenarioRoleplayEngine,
  SpotTheDefectEngine,
} from "./EnginesFtoK";
import {
  CrisisMuseumArena,
  LegoBrickRaceGameArena,
  RequirementAuctionGameArena,
  RuleDetectiveGameArena,
  SortingHatGameArena,
} from "./FlagshipStudios";
import {
  BrowserBugBountyStudio,
  SrsRedPenPaperStudio,
  VsCodeCleanCodeStudio,
  WorstUiSplitStudio,
} from "./EditorialAndIdeStudios";

export interface WorkspaceLogProps {
  id: string;
  mistakes: ActivityMistakeItem[];
  photoProofs?: ActivityPhotoProof[];
  muddiestPoint: string | null;
  feedbackText: string | null;
  feedbackRating: number | null;
  confidence: string | null;
  evidenceUrl: string | null;
  submittedAt: string | null;
  facultyRemark: string | null;
}

export function SessionEngineWorkspace({
  sessionId,
  sessionNumber,
  plan,
  initialLog,
}: {
  sessionId: string;
  sessionNumber: number;
  plan?: PlmSessionPlan;
  initialLog: WorkspaceLogProps | null;
}) {
  const meta = SESSION_ENGINE_REGISTRY[sessionNumber] ?? {
    sessionNumber,
    title: plan?.activityName ?? `Session ${sessionNumber} Activity`,
    engines: ["A"] as EngineCode[],
    engineSummary: plan?.learningOutcome ?? "Interactive Software Engineering Activity",
  };

  const [mistakes, setMistakes] = useState<ActivityMistakeItem[]>(initialLog?.mistakes ?? []);
  const [photos, setPhotos] = useState<ActivityPhotoProof[]>(initialLog?.photoProofs ?? []);
  const [showMistakes, setShowMistakes] = useState(false);
  const [showPhotos, setShowPhotos] = useState(false);
  const [showSubmit, setShowSubmit] = useState(false);
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [unlockedGate, setUnlockedGate] = useState(sessionNumber !== 31);
  const [sentiment, setSentiment] = useState<string>(
    initialLog?.confidence && ["Excellent", "Good", "Needs Improvement", "Bad"].includes(initialLog.confidence)
      ? initialLog.confidence
      : "Good",
  );
  const ratingForSentiment =
    sentiment === "Excellent" ? 5 : sentiment === "Good" ? 4 : sentiment === "Needs Improvement" ? 2 : 1;

  function handleMistake(m: Omit<ActivityMistakeItem, "at">) {
    const item: ActivityMistakeItem = { ...m, at: new Date().toISOString() };
    setMistakes((prev) => {
      const next = prev.filter((x) => !(x.prompt === item.prompt && x.picked === item.picked));
      return [...next, item].slice(-25);
    });
    void logActivityMistakeAction({ sessionId, ...m });
  }

  async function compressImageToJpeg(file: File, maxDim = 1280, quality = 0.78): Promise<string> {
    const imgUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Could not decode image"));
        el.src = imgUrl;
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
      URL.revokeObjectURL(imgUrl);
    }
  }

  async function handlePhotoSelected(file: File | null) {
    if (!file) return;
    setPhotoError("");
    setPhotoBusy(true);
    try {
      // 1. Check if Cloudinary signed direct upload is configured
      const signRes = await fetch("/api/cloudinary-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionNumber }),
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
        const compressed = await compressImageToJpeg(file, 1280, 0.78);
        const fd = new FormData();
        fd.append("file", compressed);
        fd.append("api_key", signData.apiKey);
        fd.append("timestamp", String(signData.timestamp));
        fd.append("folder", signData.folder ?? `se-portal/session-${sessionNumber}`);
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
        // Fallback: tighter inline JPEG if Cloudinary isn't configured in env
        finalUrl = await compressImageToJpeg(file, 720, 0.6);
      }

      const res = await saveActivityPhotoAction({
        sessionId,
        caption: photoCaption.trim() || `${meta.title} Photo Proof`,
        dataUrl: finalUrl,
        publicId,
      });
      if (!res.ok) {
        setPhotoError(res.error);
      } else {
        setPhotos(res.photos);
        setPhotoCaption("");
      }
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setPhotoBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleRemovePhoto(photoId: string) {
    setPhotoBusy(true);
    try {
      const res = await deleteActivityPhotoAction({ sessionId, photoId });
      if (res.ok) setPhotos(res.photos);
    } finally {
      setPhotoBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Engine Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {meta.engines.map((code) => (
              <span
                key={code}
                className={`rounded-full border px-3 py-1 text-xs sm:text-sm font-bold ${ENGINE_LABELS[code].color}`}
              >
                {code}. {ENGINE_LABELS[code].name}
              </span>
            ))}
            {meta.physicalCompanion && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs sm:text-sm font-bold text-amber-900">
                <Hand className="h-4 w-4" /> Physical Class Companion
              </span>
            )}
          </div>
          <p className="text-base text-slate-600">{meta.engineSummary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowPhotos((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
              photos.length > 0
                ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Camera className="h-4 w-4" />
            Photo Proof ({photos.length})
          </button>

          <button
            type="button"
            onClick={() => setShowMistakes((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
              mistakes.length > 0
                ? "border-rose-300 bg-rose-50 text-rose-800"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            <AlertCircle className="h-4 w-4" />
            Learning Log ({mistakes.length} Mistakes)
          </button>

          <button
            type="button"
            onClick={() => setShowSubmit((s) => !s)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            {initialLog?.submittedAt ? "Submitted ✓ (Update)" : "Finish & Log Evidence"}
            {showSubmit ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Photo Proof Upload Drawer for Hands-on / Physical Activity Artifacts */}
      {showPhotos && (
        <div className="rounded-3xl border-2 border-indigo-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Upload Activity Photo Proof (Class Model / Poster / Worksheet / Output)
              </h3>
              <p className="text-sm text-slate-600">
                Take or upload a clear photo of what you prepared in class (e.g., Crisis Court poster, News Kit, Paper Plane, Sticky-Note board). Up to 4 photos per session.
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              {photos.length} / 4 Uploaded
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={photoCaption}
              onChange={(e) => setPhotoCaption(e.target.value)}
              placeholder={`Caption (optional, e.g., "${meta.title.slice(0, 32)} team output")`}
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => void handlePhotoSelected(e.target.files?.[0] ?? null)}
              className="hidden"
            />
            <button
              type="button"
              disabled={photoBusy}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
            >
              {photoBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              {photoBusy ? "Uploading..." : "Choose / Take Photo"}
            </button>
          </div>

          {photoError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700">
              {photoError}
            </div>
          )}

          {photos.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {photos.map((ph) => (
                <div key={ph.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ph.dataUrl} alt={ph.caption} className="h-40 w-full object-cover" />
                  <div className="flex items-center justify-between gap-2 p-3">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-slate-900">{ph.caption}</div>
                      <div className="text-[11px] text-slate-500">
                        {new Date(ph.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleRemovePhoto(ph.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      title="Remove photo"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Expandable Mistake Learning Log (feeds Provost Report & Next Class Muddiest Point) */}
      {showMistakes && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50/60 p-5 space-y-3">
          <div className="text-base font-extrabold text-rose-950">
            Auto-Logged Mistakes (Saved to Your Learning Log for Next Class Review)
          </div>
          {mistakes.length === 0 ? (
            <p className="text-sm font-medium text-slate-700">Zero mistakes recorded yet — keep experimenting cleanly!</p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {mistakes.map((m, idx) => (
                <div key={idx} className="rounded-2xl border border-rose-200 bg-white p-4 space-y-1 text-sm">
                  <div className="font-bold text-slate-900">{m.prompt}</div>
                  <div className="text-rose-700 font-semibold">Picked: {m.picked} → Expected: {m.expected}</div>
                  <div className="text-slate-600">{m.reason}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Minimal 4-Option Activity Feedback Drawer */}
      {showSubmit && (
        <div className="rounded-3xl border-2 border-emerald-300 bg-white p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-slate-900">How was this activity?</h3>
            {initialLog?.facultyRemark && (
              <span className="rounded-xl bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-800">
                Faculty Remark: {initialLog.facultyRemark}
              </span>
            )}
          </div>
          <ActionForm action={saveActivityEvidence} successMessage="Submitted ✓" className="space-y-4">
            <input type="hidden" name="sessionId" value={sessionId} />
            <input type="hidden" name="feedbackRating" value={String(ratingForSentiment)} />
            <input type="hidden" name="confidence" value={sentiment} />
            <input type="hidden" name="activityDone" value="on" />
            {mistakes[0] && !initialLog?.muddiestPoint && (
              <input type="hidden" name="muddiestPoint" value={`Mistake on "${mistakes[0].prompt}"`} />
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Excellent", style: "border-emerald-500 bg-emerald-600 text-white" },
                { label: "Good", style: "border-indigo-500 bg-indigo-600 text-white" },
                { label: "Needs Improvement", style: "border-amber-500 bg-amber-500 text-white" },
                { label: "Bad", style: "border-rose-500 bg-rose-600 text-white" },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSentiment(opt.label)}
                  className={`rounded-2xl border-2 px-4 py-3 text-base font-bold transition ${
                    sentiment === opt.label ? opt.style : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                name="feedbackText"
                defaultValue={initialLog?.feedbackText ?? ""}
                placeholder="Optional note (if required)..."
                className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-emerald-500"
              />
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-base font-bold text-white hover:bg-emerald-700 shrink-0">
                <Sparkles className="h-4 w-4" /> Submit ✓
              </button>
            </div>
          </ActionForm>
        </div>
      )}

      {/* Render Bespoke Flagship Experience when available, else clean Reusable Engines */}
      <div className="space-y-6">
        {sessionNumber === 1 ? (
          <SortingHatGameArena sessionId={sessionId} onMistake={handleMistake} />
        ) : sessionNumber === 2 ? (
          <CrisisMuseumArena sessionId={sessionId} onMistake={handleMistake} />
        ) : sessionNumber === 13 ? (
          <RuleDetectiveGameArena sessionId={sessionId} onMistake={handleMistake} />
        ) : sessionNumber === 14 ? (
          <RequirementAuctionGameArena sessionId={sessionId} onMistake={handleMistake} />
        ) : sessionNumber === 16 || sessionNumber === 17 ? (
          <>
            <SrsRedPenPaperStudio sessionNumber={sessionNumber} onMistake={handleMistake} />
            {sessionNumber === 17 && (
              <CalculatorWorksheetEngine sessionNumber={17} onMistake={handleMistake} />
            )}
          </>
        ) : sessionNumber === 19 ? (
          <>
            <LegoBrickRaceGameArena sessionId={sessionId} />
            <AnimatedSimulatorEngine sessionNumber={19} onMistake={handleMistake} />
          </>
        ) : sessionNumber === 22 ? (
          <WorstUiSplitStudio onMistake={handleMistake} />
        ) : sessionNumber === 29 ? (
          <VsCodeCleanCodeStudio onMistake={handleMistake} />
        ) : sessionNumber === 31 ? (
          <BrowserBugBountyStudio sessionId={sessionId} onMistake={handleMistake} />
        ) : (
          <>
            {meta.engines.includes("A") && (
              <PredictCommitRevealEngine sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
            {meta.engines.includes("B") && (
              <DragDropMatchEngine sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
            {meta.engines.includes("H") && (
              <CalculatorWorksheetEngine
                sessionNumber={sessionNumber}
                onUnlockGate={() => setUnlockedGate(true)}
                onMistake={handleMistake}
              />
            )}
            {meta.engines.includes("I") && (
              <EscapeRoomEngine sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
            {meta.engines.includes("D") && (
              <DiagramBuilderEngine sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
            {meta.engines.includes("E") && (
              <AnimatedSimulatorEngine sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
            {meta.engines.includes("F") && (
              <ScenarioRoleplayEngine sessionId={sessionId} sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
            {meta.engines.includes("G") && (
              <SpotTheDefectEngine sessionNumber={sessionNumber} unlockedGate={unlockedGate} onMistake={handleMistake} />
            )}
            {meta.engines.includes("J") && (
              <PeerReviewGalleryEngine sessionId={sessionId} sessionNumber={sessionNumber} />
            )}
            {meta.engines.includes("K") && (
              <RealtimeVoteAuctionPokerEngine sessionId={sessionId} sessionNumber={sessionNumber} />
            )}
            {meta.engines.includes("C") && (
              <LiveQuizPollLeaderboardEngine sessionId={sessionId} sessionNumber={sessionNumber} onMistake={handleMistake} />
            )}
          </>
        )}
      </div>

      {/* Optional Slim Reference Footer */}
      {plan && (
        <details className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
          <summary className="cursor-pointer font-bold inline-flex items-center gap-2 text-slate-900">
            <BookOpen className="h-4 w-4 text-indigo-600" />
            Session {sessionNumber} Teaching Goal &amp; Exam Question ({plan.coCode})
          </summary>
          <div className="mt-3 grid gap-3 md:grid-cols-2 pt-3 border-t border-slate-100">
            <div><strong>Expected Exam Question:</strong> {plan.expectedQuestion}</div>
            <div><strong>Homework / Practice:</strong> {plan.creativeHomework}</div>
          </div>
        </details>
      )}
    </div>
  );
}
