"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  HelpCircle,
  Lightbulb,
  Link2,
  Lock,
  PauseCircle,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import type { PlmSessionPlan } from "@/lib/plm-types";
import { savePoeStep, saveActivityEvidence } from "@/actions/student";
import { ActionForm } from "@/components/action-form";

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
  const [tab, setTab] = useState<"poe" | "plan" | "prep">("poe");
  const [log, setLog] = useState<StudentActivityLogView | null>(initialLog);

  // POE inputs
  const [predictionText, setPredictionText] = useState(initialLog?.prediction ?? "");
  const [observationText, setObservationText] = useState(initialLog?.observation ?? "");
  const [explanationText, setExplanationText] = useState(initialLog?.explanation ?? "");

  // Interactive pause timer & step-by-step observation reveal
  const [pauseLeft, setPauseLeft] = useState<number | null>(null);
  const [revealedObsCount, setRevealedObsCount] = useState<number>(
    initialLog?.observedAt ? plan.poe.observePoints.length : 1,
  );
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
      const saved = (res as any).log;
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
            ? "Prediction locked! Step 2 (Observe) is now unlocked."
            : step === "OBSERVE"
              ? "Observation recorded! Step 3 (Explain) is now unlocked."
              : "Explanation saved to your learning log!",
      });
      router.refresh();
    });
  }

  return (
    <section className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/5 via-surface to-emerald-500/5 p-5 sm:p-6 shadow-sm space-y-6">
      {/* Studio Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 font-semibold text-white">
              Session {plan.sessionNumber} Interactive Activity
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
                    ? "Step 2/3: Observe Pending"
                    : "Step 1/3: Predict to Begin"}
          </span>
          {log?.submittedAt && (
            <span className="text-[11px] text-muted">
              Saved {new Date(log.submittedAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Mode Switch Tabs */}
      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setTab("poe")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
            tab === "poe"
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
              : "border border-line bg-surface text-muted hover:text-ink"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" /> 1. Predict → Observe → Explain (Interactive)
        </button>
        <button
          type="button"
          onClick={() => setTab("plan")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
            tab === "plan"
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
              : "border border-line bg-surface text-muted hover:text-ink"
          }`}
        >
          <Clock className="h-3.5 w-3.5" /> 2. In-Class Activity &amp; 2-Hr Flow
        </button>
        <button
          type="button"
          onClick={() => setTab("prep")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
            tab === "prep"
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
              : "border border-line bg-surface text-muted hover:text-ink"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" /> 3. Exam Qs, Homework &amp; Free Links
        </button>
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

      {/* TAB 1: PREDICT -> OBSERVE -> EXPLAIN WITH PAUSES */}
      {tab === "poe" && (
        <div className="space-y-5">
          {/* Progress Rail */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className={`rounded-lg border p-2.5 ${hasPredicted ? "border-emerald-500/40 bg-emerald-500/10" : "border-indigo-500/40 bg-indigo-500/10"}`}>
              <p className="font-bold text-ink">⏸ Step 1: PREDICT</p>
              <p className="text-[11px] text-muted">{hasPredicted ? "Locked & recorded ✓" : "Think first before reveal"}</p>
            </div>
            <div className={`rounded-lg border p-2.5 ${hasObserved ? "border-emerald-500/40 bg-emerald-500/10" : hasPredicted ? "border-indigo-500/40 bg-indigo-500/10" : "border-line bg-bg opacity-70"}`}>
              <p className="font-bold text-ink">{hasPredicted ? "🔬" : "🔒"} Step 2: OBSERVE</p>
              <p className="text-[11px] text-muted">{hasObserved ? "Observation recorded ✓" : hasPredicted ? "Run experiment & record" : "Unlocks after Step 1"}</p>
            </div>
            <div className={`rounded-lg border p-2.5 ${hasExplained ? "border-emerald-500/40 bg-emerald-500/10" : hasObserved ? "border-indigo-500/40 bg-indigo-500/10" : "border-line bg-bg opacity-70"}`}>
              <p className="font-bold text-ink">{hasObserved ? "💡" : "🔒"} Step 3: EXPLAIN</p>
              <p className="text-[11px] text-muted">{hasExplained ? "Explanation recorded ✓" : hasObserved ? "Read concept & summarize" : "Unlocks after Step 2"}</p>
            </div>
          </div>

          {/* STEP 1: PREDICT */}
          <div className="rounded-xl border border-indigo-500/30 bg-surface p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <PauseCircle className="h-3.5 w-3.5" /> STEP 1 · PREDICT (Pause Before Looking!)
              </span>
              <button
                type="button"
                onClick={() => setPauseLeft(plan.poe.pauseSeconds)}
                className="btn-ghost !py-1 !px-2.5 text-xs"
              >
                <Clock className="h-3.5 w-3.5" />
                {pauseLeft === null
                  ? `Start ${plan.poe.pauseSeconds}s Think Pause`
                  : pauseLeft > 0
                    ? `Thinking Pause: ${pauseLeft}s...`
                    : "Pause Complete — Write Prediction!"}
              </button>
            </div>

            <p className="text-sm font-semibold text-ink">{plan.poe.predictQuestion}</p>

            <div className="space-y-1.5">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted">
                Tap a quick hypothesis (or write your own below):
              </p>
              <div className="grid gap-2">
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
            </div>

            <textarea
              rows={2}
              value={predictionText}
              onChange={(e) => setPredictionText(e.target.value)}
              placeholder="Write or refine your prediction & reason before unlocking the experiment..."
              className="input text-xs"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-muted">
                {hasPredicted ? `Saved prediction (${new Date(log!.predictedAt!).toLocaleTimeString()})` : "Your prediction stays recorded as learning evidence."}
              </span>
              <button
                type="button"
                disabled={pending || predictionText.trim().length < 2}
                onClick={() => submitStep("PREDICT", predictionText)}
                className="btn text-xs"
              >
                {pending ? "Saving..." : hasPredicted ? "Update Prediction ✓" : "Lock Prediction & Unlock Observation →"}
              </button>
            </div>
          </div>

          {/* STEP 2: OBSERVE */}
          <div className="rounded-xl border border-emerald-500/30 bg-surface p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {hasPredicted ? <Eye className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                STEP 2 · OBSERVE (Experiment &amp; Case Trace)
              </span>
              {hasPredicted && revealedObsCount < plan.poe.observePoints.length && (
                <button
                  type="button"
                  onClick={() => setRevealedObsCount((c) => Math.min(plan.poe.observePoints.length, c + 1))}
                  className="btn-ghost !py-1 !px-2.5 text-xs text-emerald-700 dark:text-emerald-300"
                >
                  <Play className="h-3 w-3" /> Reveal Next Observation ({revealedObsCount}/{plan.poe.observePoints.length})
                </button>
              )}
            </div>

            {!hasPredicted ? (
              <div className="rounded-lg border border-dashed border-line bg-bg p-5 text-center text-xs text-muted">
                <Lock className="mx-auto mb-1.5 h-5 w-5 opacity-60" />
                Complete <strong>Step 1 (Predict)</strong> above first so we don&apos;t spoil the observation!
              </div>
            ) : (
              <>
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3.5 space-y-2">
                  <p className="font-semibold text-sm text-ink">{plan.poe.observeTitle}</p>
                  <p className="text-xs text-muted">{plan.poe.observeExperiment}</p>
                  <ul className="space-y-1.5 pt-1 text-xs">
                    {plan.poe.observePoints.slice(0, revealedObsCount).map((pt, i) => (
                      <li key={i} className="rounded border border-line bg-surface px-3 py-2 text-ink">
                        <strong className="text-emerald-600 dark:text-emerald-400">Observation {i + 1}:</strong> {pt}
                      </li>
                    ))}
                  </ul>
                  {revealedObsCount < plan.poe.observePoints.length && (
                    <button
                      type="button"
                      onClick={() => setRevealedObsCount(plan.poe.observePoints.length)}
                      className="text-xs font-semibold text-brand hover:underline"
                    >
                      Show all {plan.poe.observePoints.length} observations →
                    </button>
                  )}
                </div>

                <textarea
                  rows={2}
                  value={observationText}
                  onChange={(e) => setObservationText(e.target.value)}
                  placeholder="Record what you observed: Did it match your prediction? What surprised you?"
                  className="input text-xs"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-muted">
                    {hasObserved ? `Observation saved (${new Date(log!.observedAt!).toLocaleTimeString()})` : "Compare your prediction against the experiment."}
                  </span>
                  <button
                    type="button"
                    disabled={pending || observationText.trim().length < 2}
                    onClick={() => submitStep("OBSERVE", observationText)}
                    className="btn text-xs"
                  >
                    {pending ? "Saving..." : hasObserved ? "Update Observation ✓" : "Save Observation & Unlock Explanation →"}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* STEP 3: EXPLAIN */}
          <div className="rounded-xl border border-violet-500/30 bg-surface p-5 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-bold text-violet-700 dark:text-violet-300">
              {hasObserved ? <Lightbulb className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              STEP 3 · EXPLAIN (SE Concept &amp; Own-Words Synthesis)
            </span>

            {!hasObserved ? (
              <div className="rounded-lg border border-dashed border-line bg-bg p-5 text-center text-xs text-muted">
                <Lock className="mx-auto mb-1.5 h-5 w-5 opacity-60" />
                Record your observation in <strong>Step 2</strong> above to unlock the full explanation &amp; key SE rule!
              </div>
            ) : (
              <>
                <div className="rounded-lg border border-violet-500/25 bg-violet-500/5 p-3.5 space-y-2 text-xs">
                  <p className="text-sm text-ink leading-relaxed">{plan.poe.explainSummary}</p>
                  <p className="rounded-md bg-surface px-3 py-2 font-semibold text-violet-700 dark:text-violet-300 border border-violet-500/20">
                    {plan.poe.explainRule}
                  </p>
                </div>

                <textarea
                  rows={2}
                  value={explanationText}
                  onChange={(e) => setExplanationText(e.target.value)}
                  placeholder="In your own words: explain WHY this happens in real software projects..."
                  className="input text-xs"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-muted">
                    {hasExplained ? `Explanation saved (${new Date(log!.explainedAt!).toLocaleTimeString()})` : "Writing it in your own words locks in retention."}
                  </span>
                  <button
                    type="button"
                    disabled={pending || explanationText.trim().length < 2}
                    onClick={() => submitStep("EXPLAIN", explanationText)}
                    className="btn text-xs"
                  >
                    {pending ? "Saving..." : hasExplained ? "Update My Explanation ✓" : "Save Explanation →"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: IN-CLASS ACTIVITY & 2-HOUR FLOW */}
      {tab === "plan" && (
        <div className="space-y-4 text-xs">
          <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
            <h3 className="text-sm font-bold text-ink">How This Session Activity Works ({plan.activityName})</h3>
            <p className="text-sm text-muted">{plan.activityDescription}</p>
            <div className="grid gap-3 pt-2 md:grid-cols-3">
              <div className="rounded-lg bg-bg p-3">
                <p className="font-semibold text-indigo-600 dark:text-indigo-400">Your Role (Student)</p>
                <p className="mt-1 text-muted">{plan.whatStudentsDo}</p>
              </div>
              <div className="rounded-lg bg-bg p-3">
                <p className="font-semibold text-emerald-600 dark:text-emerald-400">Skills Developed</p>
                <p className="mt-1 text-muted">{plan.skills}</p>
              </div>
              <div className="rounded-lg bg-bg p-3">
                <p className="font-semibold text-amber-600 dark:text-amber-400">Booster &amp; Output</p>
                <p className="mt-1 text-muted"><strong>Booster:</strong> {plan.booster}</p>
                <p className="mt-1 text-muted"><strong>Deliverable:</strong> {plan.studentOutput}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
              <span className="rounded bg-indigo-500/15 px-2 py-0.5 font-semibold text-indigo-700 dark:text-indigo-300">
                Hour 1 (0–60 Min) · Hook, Concept &amp; Guided Practice
              </span>
              <pre className="whitespace-pre-wrap font-sans text-xs text-ink leading-relaxed">{plan.hour1}</pre>
            </div>
            <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                Hour 2 (60–120 Min) · Hands-On, Sharing &amp; Exit Ticket
              </span>
              <pre className="whitespace-pre-wrap font-sans text-xs text-ink leading-relaxed">{plan.hour2}</pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EXAM QUESTIONS, CREATIVE HOMEWORK & FREE REFERENCE LINKS */}
      {tab === "prep" && (
        <div className="space-y-4 text-xs">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-4 space-y-1.5">
              <span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400">
                <HelpCircle className="h-3.5 w-3.5" /> Expected Real-Life Exam Question
              </span>
              <p className="text-sm text-ink">{plan.expectedQuestion}</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-4 space-y-1.5">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" /> Open-Book / Creativity Challenge
              </span>
              <p className="text-sm text-ink">{plan.openBookQuestion}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-4 space-y-1.5">
              <p className="font-semibold text-indigo-600 dark:text-indigo-400">Creative Homework</p>
              <p className="text-muted text-sm">{plan.creativeHomework}</p>
              <p className="pt-2 font-semibold text-emerald-600 dark:text-emerald-400">30-Min Home Practice</p>
              <p className="text-muted text-sm">{plan.homePracticeTask}</p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-4 space-y-2">
              <p className="font-semibold text-ink">Free Self-Learning Resources</p>
              <ul className="space-y-1.5">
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
              <div className="mt-2 rounded bg-bg p-2.5 text-muted">
                <strong>Exit-Ticket Quick Check:</strong> {plan.exitTicketQuestion}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STUDENT ACTIVITY FEEDBACK & VERIFIABLE EVIDENCE SECTION */}
      {!compact && (
        <div className="rounded-xl border border-emerald-500/35 bg-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-ink">
                Activity Feedback &amp; Participation Evidence (Saved to Your Student Account)
              </h3>
              <p className="text-xs text-muted">
                Submit your confidence check, activity rating, key takeaway, and deliverable link as proof for faculty review.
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
            successMessage="Activity feedback & evidence recorded! Faculty can view this on the Activity Evidence log."
            className="grid gap-3 md:grid-cols-2 text-xs"
          >
            <input type="hidden" name="sessionId" value={sessionId} />
            <input type="hidden" name="feedbackRating" value={String(rating)} />
            <input type="hidden" name="confidence" value={confidence} />

            <div className="space-y-1.5">
              <span className="font-semibold text-muted block">How confident do you feel now?</span>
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
              <span className="font-semibold text-muted block">Rate Today&apos;s Activity (1–5 Stars)</span>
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
              <span className="font-semibold text-muted">Key Takeaway / What You Learned or Built *</span>
              <textarea
                name="feedbackText"
                rows={2}
                required
                minLength={2}
                defaultValue={log?.feedbackText ?? ""}
                placeholder="Write 1–2 sentences on what you built/learned during this session activity..."
                className="input text-xs"
              />
            </label>

            <label className="block space-y-1">
              <span className="font-semibold text-muted">Muddiest Point / Still Unclear? (optional)</span>
              <textarea
                name="muddiestPoint"
                rows={2}
                defaultValue={log?.muddiestPoint ?? ""}
                placeholder="Any concept you want faculty to clarify at the start of next session..."
                className="input text-xs"
              />
            </label>

            <label className="block space-y-1 md:col-span-2">
              <span className="font-semibold text-muted">Deliverable / Evidence Link (GitHub / Draw.io / Canva / Docs / PDF — optional)</span>
              <input
                name="evidenceUrl"
                defaultValue={log?.evidenceUrl ?? ""}
                placeholder="https://... (paste link to your activity output or GitHub commit)"
                className="input text-xs"
              />
            </label>

            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="flex items-center gap-2 font-semibold text-ink cursor-pointer">
                <input type="checkbox" name="activityDone" defaultChecked={log?.activityDone ?? true} />
                I completed this session activity &amp; Predict-Observe-Explain flow
              </label>
              <button type="submit" className="btn text-xs">
                {isVerifiedEvidence ? "Update Activity Feedback & Evidence" : "Submit Activity Feedback & Evidence"}
              </button>
            </div>
          </ActionForm>
        </div>
      )}
    </section>
  );
}
