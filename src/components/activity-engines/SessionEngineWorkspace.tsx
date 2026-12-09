"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Hand,
  Sparkles,
  Star,
} from "lucide-react";
import type { PlmSessionPlan } from "@/lib/plm-types";
import { ENGINE_LABELS, type ActivityMistakeItem, type EngineCode } from "@/lib/engine-types";
import { SESSION_ENGINE_REGISTRY } from "@/lib/session-engines-data";
import { logActivityMistakeAction } from "@/actions/activity-live";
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
  const [showMistakes, setShowMistakes] = useState(false);
  const [showSubmit, setShowSubmit] = useState(false);
  const [unlockedGate, setUnlockedGate] = useState(sessionNumber !== 31);
  const [rating, setRating] = useState(initialLog?.feedbackRating ?? 5);
  const [confidence, setConfidence] = useState(initialLog?.confidence ?? "Good");

  function handleMistake(m: Omit<ActivityMistakeItem, "at">) {
    const item: ActivityMistakeItem = { ...m, at: new Date().toISOString() };
    setMistakes((prev) => {
      const next = prev.filter((x) => !(x.prompt === item.prompt && x.picked === item.picked));
      return [...next, item].slice(-25);
    });
    void logActivityMistakeAction({ sessionId, ...m });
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

      {/* Expandable Completion & Muddiest-Point Evidence Drawer */}
      {showSubmit && (
        <div className="rounded-3xl border-2 border-emerald-300 bg-white p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-slate-900">Record Session Completion &amp; Next-Class Question</h3>
            {initialLog?.facultyRemark && (
              <span className="rounded-xl bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-800">
                Faculty Remark: {initialLog.facultyRemark}
              </span>
            )}
          </div>
          <ActionForm action={saveActivityEvidence} successMessage="Activity progress, feedback & mistakes saved ✓" className="grid gap-4 md:grid-cols-2 text-sm">
            <input type="hidden" name="sessionId" value={sessionId} />
            <input type="hidden" name="feedbackRating" value={String(rating)} />
            <input type="hidden" name="confidence" value={confidence} />
            <input type="hidden" name="activityDone" value="on" />

            <div className="flex flex-wrap gap-2">
              {["Mastered", "Good", "Need Practice", "Confused"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setConfidence(c)}
                  className={`rounded-full border px-4 py-1.5 font-bold ${confidence === c ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-slate-50"}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-bold text-slate-700 mr-2">Rate:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setRating(n)} className="p-1">
                  <Star className={`h-6 w-6 ${rating >= n ? "fill-amber-400 text-amber-500" : "text-slate-300"}`} />
                </button>
              ))}
            </div>

            <textarea
              name="feedbackText"
              rows={2}
              required
              minLength={2}
              defaultValue={initialLog?.feedbackText ?? ""}
              placeholder="1–2 sentences: What did you discover or build today? *"
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-base"
            />
            <textarea
              name="muddiestPoint"
              rows={2}
              defaultValue={initialLog?.muddiestPoint ?? (mistakes[0] ? `Clarify: ${mistakes[0].prompt}` : "")}
              placeholder="Muddiest point for next class? (auto-filled from your mistakes if any)"
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-base"
            />
            <input
              name="evidenceUrl"
              defaultValue={initialLog?.evidenceUrl ?? ""}
              placeholder="Optional proof URL (Photo / Draw.io / GitHub link)..."
              className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-2.5 text-base"
            />
            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-base font-bold text-white hover:bg-emerald-700">
                <Sparkles className="h-4 w-4" /> Save Activity &amp; Feedback ✓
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
