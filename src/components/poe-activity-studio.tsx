"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  Lightbulb,
  Link2,
  Lock,
  PauseCircle,
  RotateCw,
  Sparkles,
  Star,
} from "lucide-react";
import type { PlmSessionPlan } from "@/lib/plm-types";
import { savePoeStep, saveActivityEvidence } from "@/actions/student";
import { ActionForm } from "@/components/action-form";
import { InteractiveArenaRouter } from "@/components/activity-arenas/InteractiveArenaRouter";

export interface StudentActivityLogView {
  id: string;
  prediction: string | null;
  predictedAt: string | null;
  observation: string | null;
  observedAt: string | null;
  explanation: string | null;
  explainedAt: string | null;
  activityDone: boolean;
  evidenceUrl: string | null;
  feedbackRating: number | null;
  confidence: string | null;
  muddiestPoint: string | null;
  feedbackText: string | null;
  facultyRemark: string | null;
  reviewedAt: string | null;
  submittedAt: string | null;
}

const CONFIDENCE_OPTS = [
  { value: "Mastered", label: "🤩 Mastered" },
  { value: "Good", label: "🙂 Clear" },
  { value: "Need Practice", label: "🤔 Need Practice" },
  { value: "Confused", label: "😵 Stuck" },
];

export function PoeActivityStudio({
  sessionId,
  plan,
  initialLog,
  compact = false,
}: {
  sessionId: string;
  plan: PlmSessionPlan;
  initialLog: StudentActivityLogView | null;
  compact?: boolean;
}) {
  const router = useRouter();
  const [log, setLog] = useState<StudentActivityLogView | null>(initialLog);

  const hasPredicted = Boolean(log?.prediction && log?.predictedAt);
  const hasObserved = Boolean(log?.observation && log?.observedAt);
  const hasExplained = Boolean(log?.explanation && log?.explainedAt);
  const isVerifiedEvidence = Boolean(log?.submittedAt);

  // Show one focused step at a time (Flashcard Studio flow)
  const [stepTab, setStepTab] = useState<"predict" | "observe" | "explain">(
    hasObserved ? "explain" : hasPredicted ? "observe" : "predict",
  );
  const [showGuide, setShowGuide] = useState(false);
  const [flippedRule, setFlippedRule] = useState(false);
  const [showExtraFeedback, setShowExtraFeedback] = useState(false);

  // Inputs
  const [predictionText, setPredictionText] = useState(initialLog?.prediction ?? "");
  const [observationText, setObservationText] = useState(initialLog?.observation ?? "");
  const [explanationText, setExplanationText] = useState(initialLog?.explanation ?? "");

  // Pause timer
  const [pauseLeft, setPauseLeft] = useState<number | null>(null);
  const [stepMsg, setStepMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  // Feedback
  const [rating, setRating] = useState<number>(initialLog?.feedbackRating ?? 5);
  const [confidence, setConfidence] = useState<string>(initialLog?.confidence ?? "Good");

  useEffect(() => {
    if (pauseLeft === null || pauseLeft <= 0) return;
    const t = setTimeout(() => setPauseLeft((prev) => (prev && prev > 1 ? prev - 1 : 0)), 1000);
    return () => clearTimeout(t);
  }, [pauseLeft]);

  function submitStep(step: "PREDICT" | "OBSERVE" | "EXPLAIN", value: string) {
    setStepMsg(null);
    startTransition(async () => {
      const res = await savePoeStep({ sessionId, step, value });
      if (!res.ok) {
        setStepMsg({ ok: false, text: res.error || "Could not save response." });
        return;
      }
      const saved = (res as { log?: { id?: string } }).log;
      setLog((prev) => ({
        ...(prev ?? {
          id: saved?.id ?? "temp",
          prediction: null,
          predictedAt: null,
          observation: null,
          observedAt: null,
          explanation: null,
          explainedAt: null,
          activityDone: false,
          evidenceUrl: null,
          feedbackRating: null,
          confidence: null,
          muddiestPoint: null,
          feedbackText: null,
          facultyRemark: null,
          reviewedAt: null,
          submittedAt: null,
        }),
        ...(step === "PREDICT" ? { prediction: value, predictedAt: new Date().toISOString() } : {}),
        ...(step === "OBSERVE" ? { observation: value, observedAt: new Date().toISOString() } : {}),
        ...(step === "EXPLAIN" ? { explanation: value, explainedAt: new Date().toISOString() } : {}),
      }));

      if (step === "PREDICT") {
        setStepTab("observe");
        setStepMsg({ ok: true, text: "Prediction saved! Try the live activity below." });
      } else if (step === "OBSERVE") {
        setStepTab("explain");
        setStepMsg({ ok: true, text: "Observation saved! Flip the rule card & submit feedback." });
      } else {
        setStepMsg({ ok: true, text: "Saved to your learning log ✓" });
      }
      router.refresh();
    });
  }

  return (
    <div className="space-y-5">
      {/* Compact Wizard Navigation Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setStepTab("predict")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold transition ${
              stepTab === "predict"
                ? "bg-indigo-600 text-white shadow-sm"
                : hasPredicted
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <PauseCircle className="h-3.5 w-3.5" />
            1. Predict {hasPredicted ? "✓" : ""}
          </button>

          <button
            type="button"
            onClick={() => setStepTab("observe")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold transition ${
              stepTab === "observe"
                ? "bg-indigo-600 text-white shadow-sm"
                : hasObserved
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            2. Interactive Lab {hasObserved ? "✓" : ""}
          </button>

          <button
            type="button"
            onClick={() => setStepTab("explain")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-bold transition ${
              stepTab === "explain"
                ? "bg-indigo-600 text-white shadow-sm"
                : hasExplained || isVerifiedEvidence
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            3. Flashcard &amp; Feedback {isVerifiedEvidence ? "✓" : ""}
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {isVerifiedEvidence && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" /> Completed ✓
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-semibold text-slate-600 hover:bg-slate-100"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {showGuide ? "Hide Reference" : "Reference"}
          </button>
        </div>
      </div>

      {stepMsg && (
        <div
          className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
            stepMsg.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {stepMsg.text}
        </div>
      )}

      {/* STEP 1: CLEAN PREDICT FLASHCARD */}
      {stepTab === "predict" && (
        <div className="mx-auto max-w-3xl rounded-3xl border border-indigo-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
              Step 1 of 3 · Quick Prediction
            </span>
            <button
              type="button"
              onClick={() => setPauseLeft(plan.poe.pauseSeconds)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              <Clock className="h-3.5 w-3.5 text-indigo-600" />
              {pauseLeft === null
                ? `${plan.poe.pauseSeconds}s Pause`
                : pauseLeft > 0
                  ? `${pauseLeft}s...`
                  : "Ready!"}
            </button>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {plan.poe.predictQuestion}
          </h2>

          {/* Visual Tap Option Cards */}
          <div className="grid gap-3 sm:grid-cols-3">
            {plan.poe.predictOptions.map((opt, idx) => {
              const chosen = predictionText === opt;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPredictionText(opt)}
                  className={`flex min-h-[96px] flex-col justify-between rounded-2xl border-2 p-4 text-left text-xs font-semibold transition ${
                    chosen
                      ? "border-indigo-600 bg-indigo-50 text-indigo-950 shadow-sm scale-[1.01]"
                      : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-indigo-300 hover:bg-white"
                  }`}
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-indigo-600 shadow-sm">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="mt-2 leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center pt-2">
            <input
              value={predictionText}
              onChange={(e) => setPredictionText(e.target.value)}
              placeholder="Or type your 1-line guess..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-indigo-500"
            />
            <button
              type="button"
              disabled={pending || predictionText.trim().length < 2}
              onClick={() => submitStep("PREDICT", predictionText)}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-50"
            >
              {pending ? "Saving..." : "Lock Prediction & Open Lab →"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: VISUAL INTERACTIVE ACTIVITY LAB (FULL SPOTLIGHT!) */}
      {stepTab === "observe" && (
        <div className="space-y-4">
          <InteractiveArenaRouter
            sessionNumber={plan.sessionNumber}
            unlockedObserve={hasPredicted}
          />

          <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-800">
                Quick Observation Note
              </span>
              {!hasPredicted && (
                <button
                  type="button"
                  onClick={() => setStepTab("predict")}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800"
                >
                  <Lock className="h-3 w-3" /> Lock Step 1 Prediction first to save
                </button>
              )}
            </div>

            {hasPredicted && (
              <>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Matched my prediction ✓",
                    "Surprised me — fixed my misconception!",
                    "Saw the real behavior live in simulator",
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setObservationText(chip)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                        observationText === chip
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={observationText}
                    onChange={(e) => setObservationText(e.target.value)}
                    placeholder="In 1 short line: what did you see happen?"
                    className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-xs outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    disabled={pending || observationText.trim().length < 2}
                    onClick={() => submitStep("OBSERVE", observationText)}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                  >
                    {pending ? "Saving..." : "Save & Flip Concept Card →"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* STEP 3: INTERACTIVE FLIP FLASHCARD + ULTRA-CLEAN FEEDBACK */}
      {stepTab === "explain" && (
        <div className="mx-auto max-w-3xl space-y-5">
          {/* Interactive Flip Concept Flashcard */}
          <button
            type="button"
            onClick={() => setFlippedRule((f) => !f)}
            className="w-full rounded-3xl border-2 border-violet-200 bg-gradient-to-br from-violet-600 to-indigo-700 p-6 sm:p-8 text-left text-white shadow-md transition hover:scale-[1.005]"
          >
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-violet-200">
              <span>{flippedRule ? "Why It Matters (Real SE Rule)" : "Key Takeaway Flashcard"}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                <RotateCw className="h-3 w-3" /> Tap to flip
              </span>
            </div>
            <p className="mt-4 text-lg sm:text-xl font-bold leading-snug">
              {flippedRule ? plan.poe.explainSummary : plan.poe.explainRule}
            </p>
          </button>

          {/* Compact 1-line Explain save */}
          <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
            <input
              value={explanationText}
              onChange={(e) => setExplanationText(e.target.value)}
              placeholder="Write 1 sentence in your own words to lock in the concept..."
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-xs outline-none focus:border-violet-500"
            />
            <button
              type="button"
              disabled={pending || explanationText.trim().length < 2}
              onClick={() => submitStep("EXPLAIN", explanationText)}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {hasExplained ? "Updated ✓" : "Save Explain ✓"}
            </button>
          </div>

          {/* Clean Compact Evidence & Feedback Card */}
          {!compact && (
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Activity Feedback &amp; Proof
                </h3>
                {log?.facultyRemark && (
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                    Faculty: {log.facultyRemark}
                  </span>
                )}
              </div>

              <ActionForm
                action={saveActivityEvidence}
                successMessage="Activity completed & recorded to your account ✓"
                className="space-y-4 text-xs"
              >
                <input type="hidden" name="sessionId" value={sessionId} />
                <input type="hidden" name="feedbackRating" value={String(rating)} />
                <input type="hidden" name="confidence" value={confidence} />
                <input type="hidden" name="activityDone" value="on" />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {CONFIDENCE_OPTS.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setConfidence(c.value)}
                        className={`rounded-full border px-3 py-1 font-semibold transition ${
                          confidence === c.value
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300"
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className={`rounded-lg p-1.5 transition ${
                          rating >= n ? "text-amber-500" : "text-slate-300"
                        }`}
                      >
                        <Star className={`h-4 w-4 ${rating >= n ? "fill-amber-400" : ""}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  name="feedbackText"
                  rows={2}
                  required
                  minLength={2}
                  defaultValue={log?.feedbackText ?? explanationText}
                  placeholder="Quick reflection: What did you try or build in this lab? *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs outline-none focus:border-emerald-500"
                />

                {showExtraFeedback && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <input
                      name="muddiestPoint"
                      defaultValue={log?.muddiestPoint ?? ""}
                      placeholder="Any remaining question? (optional)"
                      className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                    <input
                      name="evidenceUrl"
                      defaultValue={log?.evidenceUrl ?? ""}
                      placeholder="Deliverable URL (GitHub / Canva / Draw.io — optional)"
                      className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setShowExtraFeedback((e) => !e)}
                    className="text-[11px] font-semibold text-slate-500 hover:text-indigo-600"
                  >
                    {showExtraFeedback ? "− Hide optional fields" : "+ Add optional question or link"}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {isVerifiedEvidence ? "Update Evidence ✓" : "Submit Evidence & Finish ✓"}
                  </button>
                </div>
              </ActionForm>
            </div>
          )}
        </div>
      )}

      {/* Optional Reference Drawer (Hidden unless requested) */}
      {showGuide && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="font-bold text-slate-900">Session Reference &amp; Exam Prep</span>
            <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">{plan.coCode}</span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-3">
              <strong className="text-indigo-700">Expected Exam Question:</strong>
              <p className="mt-1 text-slate-700">{plan.expectedQuestion}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <strong className="text-emerald-700">Creative Homework:</strong>
              <p className="mt-1 text-slate-700">{plan.creativeHomework}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {plan.freeLinks.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-indigo-600 hover:bg-indigo-50"
              >
                <Link2 className="h-3 w-3" /> {lnk.label} ↗
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
