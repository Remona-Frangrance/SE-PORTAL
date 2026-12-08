"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  HelpCircle,
  Lightbulb,
  Link2,
  Lock,
  PauseCircle,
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
  { value: "Good", label: "🙂 Understood" },
  { value: "Need Practice", label: "🤔 Need Practice" },
  { value: "Confused", label: "😵 Stuck / Need Help" },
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

  // POE inputs
  const [predictionText, setPredictionText] = useState(initialLog?.prediction ?? "");
  const [observationText, setObservationText] = useState(initialLog?.observation ?? "");
  const [explanationText, setExplanationText] = useState(initialLog?.explanation ?? "");

  // Interactive pause timer
  const [pauseLeft, setPauseLeft] = useState<number | null>(null);
  const [stepMsg, setStepMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  // Feedback state
  const [rating, setRating] = useState<number>(initialLog?.feedbackRating ?? 5);
  const [confidence, setConfidence] = useState<string>(initialLog?.confidence ?? "Good");

  useEffect(() => {
    if (pauseLeft === null || pauseLeft <= 0) return;
    const t = setTimeout(() => setPauseLeft((prev) => (prev && prev > 1 ? prev - 1 : 0)), 1000);
    return () => clearTimeout(t);
  }, [pauseLeft]);

  const hasPredicted = Boolean(log?.prediction && log?.predictedAt);
  const hasObserved = Boolean(log?.observation && log?.observedAt);
  const hasExplained = Boolean(log?.explanation && log?.explainedAt);
  const isVerifiedEvidence = Boolean(log?.submittedAt);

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
      setStepMsg({
        ok: true,
        text:
          step === "PREDICT"
            ? "Prediction locked! Perform the live experiment below and record your observation."
            : step === "OBSERVE"
              ? "Observation saved! Step 3 (Explain) is now unlocked."
              : "Explanation saved to your learning log!",
      });
      router.refresh();
    });
  }

  return (
    <section className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/5 via-surface to-emerald-500/5 p-5 sm:p-6 shadow-sm space-y-5">
      {/* Studio Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 font-semibold text-white">
              Session {plan.sessionNumber} Interactive Lab
            </span>
            <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 font-semibold text-violet-700 dark:text-violet-300">
              {plan.sessionType}
            </span>
            <span className="rounded bg-bg px-2 py-0.5 font-medium text-muted">{plan.coCode}</span>
            {plan.ehmTag !== "-" && (
              <span className="rounded bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
                {plan.ehmTag}
              </span>
            )}
            {plan.alaTag !== "-" && (
              <span className="rounded bg-sky-500/15 px-2 py-0.5 font-semibold text-sky-700 dark:text-sky-300">
                {plan.alaTag}
              </span>
            )}
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-ink">{plan.activityName}</h2>
          <p className="text-xs sm:text-sm text-muted">{plan.learningOutcome}</p>
        </div>

        <div className="flex flex-col items-end gap-1.5 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
              isVerifiedEvidence
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                : hasPredicted
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                  : "bg-bg text-muted border border-line"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isVerifiedEvidence
              ? "Evidence & Feedback Recorded"
              : hasExplained
                ? "POE Done — Submit Feedback Below"
                : hasObserved
                  ? "Step 3/3: Explain Pending"
                  : hasPredicted
                    ? "Step 2/3: Run Lab & Observe"
                    : "Step 1/3: Predict to Begin"}
          </span>
          {log?.submittedAt && (
            <span className="text-[11px] text-muted">
              Saved {new Date(log.submittedAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {stepMsg && (
        <div
          className={`rounded-lg border px-3.5 py-2 text-xs font-medium ${
            stepMsg.ok
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {stepMsg.text}
        </div>
      )}

      {/* Progress Rail */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className={`rounded-lg border p-2.5 ${hasPredicted ? "border-emerald-500/40 bg-emerald-500/10" : "border-indigo-500/40 bg-indigo-500/10"}`}>
          <p className="font-bold text-ink">⏸ 1. PREDICT</p>
          <p className="text-[11px] text-muted">{hasPredicted ? "Hypothesis locked ✓" : "Pick hypothesis + pause"}</p>
        </div>
        <div className={`rounded-lg border p-2.5 ${hasObserved ? "border-emerald-500/40 bg-emerald-500/10" : hasPredicted ? "border-indigo-500/40 bg-indigo-500/10" : "border-line bg-bg opacity-80"}`}>
          <p className="font-bold text-ink">{hasPredicted ? "🎮" : "🔒"} 2. RUN &amp; OBSERVE</p>
          <p className="text-[11px] text-muted">{hasObserved ? "Observed in simulator ✓" : "Perform visual activity"}</p>
        </div>
        <div className={`rounded-lg border p-2.5 ${hasExplained ? "border-emerald-500/40 bg-emerald-500/10" : hasObserved ? "border-indigo-500/40 bg-indigo-500/10" : "border-line bg-bg opacity-80"}`}>
          <p className="font-bold text-ink">{hasObserved ? "💡" : "🔒"} 3. EXPLAIN</p>
          <p className="text-[11px] text-muted">{hasExplained ? "Core rule saved ✓" : "Capture key takeaway"}</p>
        </div>
      </div>

      {/* STEP 1: COMPACT PREDICT */}
      <div className="rounded-xl border border-indigo-500/30 bg-surface p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <PauseCircle className="h-3.5 w-3.5" /> STEP 1 · PREDICT (Pause Before Testing!)
          </span>
          <button
            type="button"
            onClick={() => setPauseLeft(plan.poe.pauseSeconds)}
            className="btn-ghost !py-1 !px-2.5 text-xs"
          >
            <Clock className="h-3.5 w-3.5" />
            {pauseLeft === null
              ? `Start ${plan.poe.pauseSeconds}s Pause`
              : pauseLeft > 0
                ? `Thinking Pause: ${pauseLeft}s...`
                : "Pause Complete!"}
          </button>
        </div>

        <p className="text-sm font-semibold text-ink">{plan.poe.predictQuestion}</p>

        <div className="grid gap-1.5 sm:grid-cols-3">
          {plan.poe.predictOptions.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPredictionText(opt)}
              className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                predictionText === opt
                  ? "border-indigo-600 bg-indigo-500/10 font-semibold text-ink"
                  : "border-line bg-bg text-muted hover:border-indigo-400 hover:text-ink"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            value={predictionText}
            onChange={(e) => setPredictionText(e.target.value)}
            placeholder="Or write your quick prediction before testing in the visual lab..."
            className="input flex-1 text-xs"
          />
          <button
            type="button"
            disabled={pending || predictionText.trim().length < 2}
            onClick={() => submitStep("PREDICT", predictionText)}
            className="btn shrink-0 text-xs"
          >
            {pending ? "Saving..." : hasPredicted ? "Update Prediction ✓" : "Lock Prediction & Start Lab →"}
          </button>
        </div>
      </div>

      {/* STEP 2: VISUAL INTERACTIVE ACTIVITY ARENA + OBSERVATION */}
      <div className="rounded-xl border border-emerald-500/30 bg-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <Eye className="h-3.5 w-3.5" /> STEP 2 · PERFORM ACTIVITY &amp; OBSERVE
          </span>
          <span className="text-xs font-semibold text-muted">{plan.poe.observeTitle}</span>
        </div>

        {/* Visual Interactive Simulator for This Session */}
        <InteractiveArenaRouter
          sessionNumber={plan.sessionNumber}
          unlockedObserve={hasPredicted}
        />

        {!hasPredicted ? (
          <div className="rounded-lg border border-dashed border-amber-400/50 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-800 dark:text-amber-200">
            <Lock className="mr-1.5 inline h-3.5 w-3.5" />
            Preview the interactive simulator above, then lock your quick hypothesis in <strong>Step 1</strong> to unlock official Observation logging!
          </div>
        ) : (
          <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center">
            <input
              value={observationText}
              onChange={(e) => setObservationText(e.target.value)}
              placeholder="What did you observe in the simulator above? Did it match your prediction?"
              className="input flex-1 text-xs"
            />
            <button
              type="button"
              disabled={pending || observationText.trim().length < 2}
              onClick={() => submitStep("OBSERVE", observationText)}
              className="btn shrink-0 text-xs"
            >
              {pending ? "Saving..." : hasObserved ? "Update Observation ✓" : "Record Observation & Unlock Explain →"}
            </button>
          </div>
        )}
      </div>

      {/* STEP 3: CONCISE EXPLAIN & KEY SE RULE */}
      <div className="rounded-xl border border-violet-500/30 bg-surface p-4 sm:p-5 space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-bold text-violet-700 dark:text-violet-300">
          {hasObserved ? <Lightbulb className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
          STEP 3 · EXPLAIN (Key Engineering Takeaway)
        </span>

        {!hasObserved ? (
          <div className="rounded-lg border border-dashed border-line bg-bg p-4 text-center text-xs text-muted">
            Record what happened in <strong>Step 2</strong> above to reveal the engineering principle!
          </div>
        ) : (
          <>
            <div className="rounded-lg border border-violet-500/25 bg-violet-500/5 p-3.5 space-y-2 text-xs">
              <p className="text-sm text-ink leading-relaxed">{plan.poe.explainSummary}</p>
              <p className="rounded-md bg-surface px-3 py-2 font-semibold text-violet-700 dark:text-violet-300 border border-violet-500/20">
                {plan.poe.explainRule}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                value={explanationText}
                onChange={(e) => setExplanationText(e.target.value)}
                placeholder="In 1 line: explain WHY this happens in real software engineering..."
                className="input flex-1 text-xs"
              />
              <button
                type="button"
                disabled={pending || explanationText.trim().length < 2}
                onClick={() => submitStep("EXPLAIN", explanationText)}
                className="btn shrink-0 text-xs"
              >
                {pending ? "Saving..." : hasExplained ? "Update Explanation ✓" : "Save Explanation ✓"}
              </button>
            </div>
          </>
        )}
      </div>

      {/* STUDENT ACTIVITY FEEDBACK & VERIFIABLE EVIDENCE SECTION */}
      {!compact && (
        <div className="rounded-xl border border-emerald-500/35 bg-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-ink">
                Activity Feedback &amp; Participation Evidence
              </h3>
              <p className="text-xs text-muted">
                Saved directly to your account as proof that you completed this interactive lab.
              </p>
            </div>
            {log?.facultyRemark && (
              <span className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
                Faculty Remark: {log.facultyRemark}
              </span>
            )}
          </div>

          <ActionForm
            action={saveActivityEvidence}
            successMessage="Activity feedback & evidence recorded! Faculty can inspect this on the Activity Evidence log."
            className="grid gap-3 md:grid-cols-2 text-xs"
          >
            <input type="hidden" name="sessionId" value={sessionId} />
            <input type="hidden" name="feedbackRating" value={String(rating)} />
            <input type="hidden" name="confidence" value={confidence} />

            <div className="space-y-1.5">
              <span className="font-semibold text-muted block">Confidence After Doing This Lab</span>
              <div className="flex flex-wrap gap-1.5">
                {CONFIDENCE_OPTS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setConfidence(c.value)}
                    className={`rounded-lg border px-2.5 py-1 font-medium transition ${
                      confidence === c.value
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-line bg-bg text-ink hover:border-indigo-400"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="font-semibold text-muted block">Rate This Interactive Lab (1–5 Stars)</span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold transition ${
                      rating >= n
                        ? "border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-300"
                        : "border-line bg-bg text-muted"
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${rating >= n ? "fill-amber-500 text-amber-500" : ""}`} /> {n}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <span className="font-semibold text-muted">Key Takeaway / What You Did *</span>
              <textarea
                name="feedbackText"
                rows={2}
                required
                minLength={2}
                defaultValue={log?.feedbackText ?? ""}
                placeholder="Write 1 sentence on what you observed or fixed in this lab..."
                className="input text-xs"
              />
            </label>

            <label className="block space-y-1">
              <span className="font-semibold text-muted">Muddiest Point (optional)</span>
              <textarea
                name="muddiestPoint"
                rows={2}
                defaultValue={log?.muddiestPoint ?? ""}
                placeholder="Anything still unclear for faculty review..."
                className="input text-xs"
              />
            </label>

            <label className="block space-y-1 md:col-span-2">
              <span className="font-semibold text-muted">Deliverable / Proof Link (optional)</span>
              <input
                name="evidenceUrl"
                defaultValue={log?.evidenceUrl ?? ""}
                placeholder="https://... (GitHub commit, Draw.io, Canva, PDF)"
                className="input text-xs"
              />
            </label>

            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="flex items-center gap-2 font-semibold text-ink cursor-pointer">
                <input type="checkbox" name="activityDone" defaultChecked={log?.activityDone ?? true} />
                I completed this interactive simulator &amp; POE flow
              </label>
              <button type="submit" className="btn text-xs">
                {isVerifiedEvidence ? "Update Feedback & Evidence" : "Submit Activity Feedback & Evidence"}
              </button>
            </div>
          </ActionForm>
        </div>
      )}

      {/* COLLAPSIBLE SESSION REFERENCE, EXAM PREP & FREE LINKS */}
      <details className="group rounded-xl border border-line bg-surface p-4 text-xs">
        <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-ink">
          <span className="inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-indigo-600" />
            Session Reference, 2-Hour Plan, Exam Questions &amp; Free Links
          </span>
          <ChevronDown className="h-4 w-4 text-muted transition group-open:rotate-180" />
        </summary>
        <div className="mt-4 space-y-4 border-t border-line pt-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-lg bg-bg p-3">
              <p className="font-semibold text-indigo-600 dark:text-indigo-400">Your Role</p>
              <p className="mt-1 text-muted">{plan.whatStudentsDo}</p>
            </div>
            <div className="rounded-lg bg-bg p-3">
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">Skills</p>
              <p className="mt-1 text-muted">{plan.skills}</p>
            </div>
            <div className="rounded-lg bg-bg p-3">
              <p className="font-semibold text-amber-600 dark:text-amber-400">Output</p>
              <p className="mt-1 text-muted">{plan.studentOutput}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line p-3 space-y-1">
              <span className="font-semibold text-indigo-700 dark:text-indigo-300">Hour 1 (0–60 Min)</span>
              <pre className="whitespace-pre-wrap font-sans text-xs text-muted leading-relaxed">{plan.hour1}</pre>
            </div>
            <div className="rounded-lg border border-line p-3 space-y-1">
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">Hour 2 (60–120 Min)</span>
              <pre className="whitespace-pre-wrap font-sans text-xs text-muted leading-relaxed">{plan.hour2}</pre>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line p-3 space-y-1.5">
              <div className="inline-flex items-center gap-1 font-semibold text-rose-600">
                <HelpCircle className="h-3.5 w-3.5" /> Exam Question
              </div>
              <p className="text-ink">{plan.expectedQuestion}</p>
              <div className="pt-2 inline-flex items-center gap-1 font-semibold text-amber-600">
                <Sparkles className="h-3.5 w-3.5" /> Open-Book Challenge
              </div>
              <p className="text-muted">{plan.openBookQuestion}</p>
            </div>
            <div className="rounded-lg border border-line p-3 space-y-2">
              <p className="font-semibold text-ink">Free Study Links &amp; Homework</p>
              <p className="text-muted">{plan.creativeHomework}</p>
              <ul className="space-y-1 pt-1">
                {plan.freeLinks.map((lnk) => (
                  <li key={lnk.url}>
                    <a
                      href={lnk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand font-medium hover:underline"
                    >
                      <Link2 className="h-3.5 w-3.5 shrink-0" /> {lnk.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
