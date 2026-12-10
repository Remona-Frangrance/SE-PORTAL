"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Hand,
  Sparkles,
} from "lucide-react";
import type { PlmSessionPlan } from "@/lib/plm-types";
import type { ActivityMistakeItem } from "@/lib/engine-types";
import { SESSION_ENGINE_REGISTRY } from "@/lib/session-engines-data";
import { logActivityMistakeAction } from "@/actions/activity-live";
import { saveActivityEvidence } from "@/actions/student";
import { ActionForm } from "@/components/action-form";

function EngineSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm animate-pulse space-y-4">
      <div className="h-6 w-56 rounded-lg bg-slate-200" />
      <div className="h-4 w-80 max-w-full rounded bg-slate-100" />
      <div className="h-64 rounded-2xl bg-slate-100" />
    </div>
  );
}

const AnimatedSimulatorEngine = dynamic(
  () => import("./EnginesAtoE").then((m) => m.AnimatedSimulatorEngine),
  { loading: () => <EngineSkeleton /> },
);
const DiagramBuilderEngine = dynamic(
  () => import("./EnginesAtoE").then((m) => m.DiagramBuilderEngine),
  { loading: () => <EngineSkeleton /> },
);
const DragDropMatchEngine = dynamic(
  () => import("./EnginesAtoE").then((m) => m.DragDropMatchEngine),
  { loading: () => <EngineSkeleton /> },
);
const LiveQuizPollLeaderboardEngine = dynamic(
  () => import("./EnginesAtoE").then((m) => m.LiveQuizPollLeaderboardEngine),
  { loading: () => <EngineSkeleton /> },
);
const PredictCommitRevealEngine = dynamic(
  () => import("./EnginesAtoE").then((m) => m.PredictCommitRevealEngine),
  { loading: () => <EngineSkeleton /> },
);

const CalculatorWorksheetEngine = dynamic(
  () => import("./EnginesFtoK").then((m) => m.CalculatorWorksheetEngine),
  { loading: () => <EngineSkeleton /> },
);
const EscapeRoomEngine = dynamic(
  () => import("./EnginesFtoK").then((m) => m.EscapeRoomEngine),
  { loading: () => <EngineSkeleton /> },
);
const PeerReviewGalleryEngine = dynamic(
  () => import("./EnginesFtoK").then((m) => m.PeerReviewGalleryEngine),
  { loading: () => <EngineSkeleton /> },
);
const RealtimeVoteAuctionPokerEngine = dynamic(
  () => import("./EnginesFtoK").then((m) => m.RealtimeVoteAuctionPokerEngine),
  { loading: () => <EngineSkeleton /> },
);
const ScenarioRoleplayEngine = dynamic(
  () => import("./EnginesFtoK").then((m) => m.ScenarioRoleplayEngine),
  { loading: () => <EngineSkeleton /> },
);
const SpotTheDefectEngine = dynamic(
  () => import("./EnginesFtoK").then((m) => m.SpotTheDefectEngine),
  { loading: () => <EngineSkeleton /> },
);

const CrisisMuseumArena = dynamic(
  () => import("./FlagshipStudios").then((m) => m.CrisisMuseumArena),
  { loading: () => <EngineSkeleton /> },
);
const LegoBrickRaceGameArena = dynamic(
  () => import("./FlagshipStudios").then((m) => m.LegoBrickRaceGameArena),
  { loading: () => <EngineSkeleton /> },
);
const RequirementAuctionGameArena = dynamic(
  () => import("./FlagshipStudios").then((m) => m.RequirementAuctionGameArena),
  { loading: () => <EngineSkeleton /> },
);
const RuleDetectiveGameArena = dynamic(
  () => import("./FlagshipStudios").then((m) => m.RuleDetectiveGameArena),
  { loading: () => <EngineSkeleton /> },
);
const SortingHatGameArena = dynamic(
  () => import("./FlagshipStudios").then((m) => m.SortingHatGameArena),
  { loading: () => <EngineSkeleton /> },
);

const BrowserBugBountyStudio = dynamic(
  () => import("./EditorialAndIdeStudios").then((m) => m.BrowserBugBountyStudio),
  { loading: () => <EngineSkeleton /> },
);
const SrsRedPenPaperStudio = dynamic(
  () => import("./EditorialAndIdeStudios").then((m) => m.SrsRedPenPaperStudio),
  { loading: () => <EngineSkeleton /> },
);
const VsCodeCleanCodeStudio = dynamic(
  () => import("./EditorialAndIdeStudios").then((m) => m.VsCodeCleanCodeStudio),
  { loading: () => <EngineSkeleton /> },
);
const WorstUiSplitStudio = dynamic(
  () => import("./EditorialAndIdeStudios").then((m) => m.WorstUiSplitStudio),
  { loading: () => <EngineSkeleton /> },
);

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
    engines: ["A"],
    engineSummary: plan?.learningOutcome ?? "Interactive Software Engineering Activity",
  };

  const [mistakes, setMistakes] = useState<ActivityMistakeItem[]>(initialLog?.mistakes ?? []);
  const [showMistakes, setShowMistakes] = useState(false);
  const [showSubmit, setShowSubmit] = useState(false);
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

  return (
    <div className="space-y-6">
      {/* Clean Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-base font-bold text-slate-800">
            Session {sessionNumber} Interactive Workspace
          </span>
          {meta.physicalCompanion && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-sm font-bold text-amber-900">
              <Hand className="h-4 w-4" /> Classroom Companion
            </span>
          )}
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
