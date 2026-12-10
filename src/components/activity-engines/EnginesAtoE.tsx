"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  GitCommit,
  GripVertical,
  Lock,
  Plus,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import {
  ArchitectureLaserSvg,
  DisasterDioramaSvg,
  SdlcTelemetryConveyor,
  ServerLoadStreamSvg,
  SoftwareCardIllustration,
  VendingAutomatonSvg,
} from "./MotionIllustrations";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { EngineMistakeHandler } from "@/lib/engine-types";
import {
  S1_SORTING_CARDS,
  S2_FAILURE_CARDS,
  S3_MYTH_CARDS,
  S4_DRAG_DATA,
  S11_QUESTION_CARDS,
  S15_DRAG_DATA,
  S19_DRAG_DATA,
  S20_TUG_CARDS,
  S42_DRAG_DATA,
  S44_DRAG_DATA,
} from "@/lib/session-engines-data";

/* ============================================================================
   ENGINE A: PREDICT -> COMMIT -> REVEAL
   Used in S1 (20 Software Cards), S2 (6 Crisis Cards), S3 (Myths), S11 (Bad Qs), S20 (Coupling/Cohesion)
============================================================================ */
export function PredictCommitRevealEngine({
  sessionNumber,
  onMistake,
}: { sessionNumber: number } & EngineMistakeHandler) {
  const [idx, setIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string>("");
  const [domainGuess, setDomainGuess] = useState<string>("");
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState({ right: 0, total: 0 });

  // Build normalized deck per session
  const deck = (() => {
    if (sessionNumber === 1) {
      return S1_SORTING_CARDS.map((c) => ({
        id: c.id,
        badge: `Card ${c.emoji}`,
        title: c.name,
        clue: c.clue,
        choices: ["System Software", "Application / Web", "Embedded Firmware", "AI / Engineering", "Hardware (Not Software!)"],
        expected: c.type,
        extraDomain: c.domain,
        reason: `${c.domain} — ${c.explanation}`,
      }));
    }
    if (sessionNumber === 2) {
      return S2_FAILURE_CARDS.map((f) => ({
        id: f.id,
        badge: f.metric,
        title: f.title,
        clue: f.clue,
        choices: f.options,
        expected: f.expected,
        extraDomain: null,
        reason: f.reason,
      }));
    }
    if (sessionNumber === 3) {
      return S3_MYTH_CARDS.map((m) => ({
        id: m.id,
        badge: "Industry Claim",
        title: m.myth,
        clue: "Swipe / Predict whether this statement is TRUE or a DANGEROUS MYTH.",
        choices: ["TRUE (Reality)", "FALSE (Myth)"],
        expected: m.expected,
        extraDomain: null,
        reason: m.reason,
      }));
    }
    if (sessionNumber === 11) {
      return S11_QUESTION_CARDS.map((q) => ({
        id: q.id,
        badge: "Interview Prompt",
        title: q.question,
        clue: "Would you ask this during client discovery?",
        choices: ["GOOD (Open Probing)", "GOOD (Exception Probe)", "BAD (Leading Question)", "BAD (Premature UI Bike-Shedding)"],
        expected: q.expected,
        extraDomain: null,
        reason: q.reason,
      }));
    }
    return S20_TUG_CARDS.map((k) => ({
      id: k.id,
      badge: "Architecture Snippet",
      title: k.snippet,
      clue: "Predict quality and exact Coupling / Cohesion match!",
      choices: [
        "GOOD · Data Coupling + Functional Cohesion",
        "BAD · Common Coupling + Coincidental Cohesion",
        "BAD · Content Coupling (Worst!)",
        "GOOD · Sequential Cohesion",
      ],
      expected: k.expected,
      extraDomain: null,
      reason: k.reason,
    }));
  })();

  const card = deck[idx] ?? deck[0];
  const isCorrect = locked && selectedChoice === card.expected;

  function commitPrediction() {
    if (!selectedChoice || locked) return;
    setLocked(true);
    const right = selectedChoice === card.expected;
    setScore((s) => ({ right: s.right + (right ? 1 : 0), total: s.total + 1 }));
    if (!right) {
      onMistake({
        engine: "Engine A · Predict→Reveal",
        prompt: card.title,
        picked: selectedChoice,
        expected: card.expected,
        reason: card.reason,
      });
    }
  }

  function nextCard() {
    setIdx((prev) => (prev + 1) % deck.length);
    setSelectedChoice("");
    setDomainGuess("");
    setLocked(false);
  }

  return (
    <div className="rounded-3xl border border-indigo-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-800">
            Engine A · Predict → Commit → Reveal ({idx + 1} / {deck.length})
          </span>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
            Lock your prediction BEFORE revealing the answer
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-base font-bold text-emerald-800">
            Score: {score.right} / {score.total}
          </div>
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              setSelectedChoice("");
              setLocked(false);
              setScore({ right: 0, total: 0 });
            }}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            title="Restart deck"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Big Visual Illustrated Prompt Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.28 }}
          className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-lg"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            {sessionNumber === 1 && <SoftwareCardIllustration cardId={card.id} />}
            {sessionNumber === 2 && <DisasterDioramaSvg id={card.id} />}
            <div className="flex-1 space-y-3">
              <span className="inline-block rounded-xl bg-white/10 border border-white/15 px-3.5 py-1 text-sm font-bold text-sky-300">
                {card.badge}
              </span>
              <div className={`text-2xl sm:text-3xl font-extrabold text-white leading-snug ${sessionNumber === 20 ? "font-mono text-lg sm:text-xl bg-black/50 text-sky-300 p-4 rounded-2xl overflow-x-auto" : ""}`}>
                {card.title}
              </div>
              <p className="text-base sm:text-lg text-slate-300">{card.clue}</p>

              {sessionNumber === 1 && !locked && (
                <input
                  value={domainGuess}
                  onChange={(e) => setDomainGuess(e.target.value)}
                  placeholder="Optional: Predict domain (e.g., FinTech, Kernel, Medical)..."
                  className="w-full max-w-md rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm sm:text-base text-white placeholder:text-slate-400 outline-none focus:border-sky-400"
                />
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Choice Buttons */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {card.choices.map((ch) => {
          const isPicked = selectedChoice === ch;
          const isExpected = ch === card.expected;
          return (
            <button
              key={ch}
              type="button"
              disabled={locked}
              onClick={() => setSelectedChoice(ch)}
              className={`rounded-2xl border-2 px-5 py-4 text-left text-base font-bold transition ${
                locked
                  ? isExpected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                    : isPicked
                      ? "border-rose-500 bg-rose-50 text-rose-900"
                      : "border-slate-200 bg-slate-50 text-slate-400"
                  : isPicked
                    ? "border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-300"
                    : "border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40"
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>

      {/* Action / Reveal Feedback Banner */}
      {!locked ? (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!selectedChoice}
            onClick={commitPrediction}
            className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-40"
          >
            <Lock className="h-5 w-5" /> Commit Prediction & Reveal Answer
          </button>
        </div>
      ) : (
        <motion.div
          initial={isCorrect ? { scale: 0.96, opacity: 0 } : { x: 0 }}
          animate={isCorrect ? { scale: 1, opacity: 1 } : { x: [0, -12, 12, -8, 8, 0] }}
          transition={{ duration: 0.4 }}
          className={`rounded-2xl border-2 p-5 space-y-3 ${isCorrect ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-lg font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  <span className="text-emerald-900">You were RIGHT! ✓</span>
                </>
              ) : (
                <>
                  <XCircle className="h-6 w-6 text-rose-600" />
                  <span className="text-rose-900">You were WRONG · Saved to Learning Log</span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={nextCard}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Next Card ({idx + 1 < deck.length ? idx + 2 : 1}/{deck.length}) <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <p className="text-base text-slate-800 leading-relaxed">
            <strong>Answer:</strong> {card.expected}
            {domainGuess && card.extraDomain ? ` · Your Domain Guess: "${domainGuess}" vs Actual: "${card.extraDomain}"` : ""}
            <br />
            {card.reason}
          </p>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
   ENGINE B: TIMED DRAG-AND-DROP MATCH (Wrong placement bounces back!)
   Used in S4 (SDLC), S15 (Req Jigsaw), S19 (Lego Blueprint), S42 (Pre-Mortem), S44 (CMMI)
============================================================================ */
export function DragDropMatchEngine({
  sessionNumber,
  onMistake,
}: { sessionNumber: number } & EngineMistakeHandler) {
  const cfg =
    sessionNumber === 4
      ? S4_DRAG_DATA
      : sessionNumber === 15
        ? S15_DRAG_DATA
        : sessionNumber === 19
          ? S19_DRAG_DATA
          : sessionNumber === 42
            ? S42_DRAG_DATA
            : S44_DRAG_DATA;

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [bounceFeedback, setBounceFeedback] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(cfg.timerSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  // Extra feature for S19: With vs Without Blueprint toggle
  const [blueprintVisible, setBlueprintVisible] = useState(true);
  // Extra feature for S42: If/Then/Consequence sentence builder
  const [riskIf, setRiskIf] = useState("a cloud database connection pool saturates during exam peak");
  const [riskThen, setRiskThen] = useState("student submissions fail with 504 timeout");
  const [riskConseq, setRiskConseq] = useState("40% delay in grading & support ticket flood");

  useEffect(() => {
    if (!timerRunning || timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timerRunning, timeLeft]);

  const unplaced = cfg.items.filter((it) => !placed[it.id]);

  function handleDrop(bucketId: string, itemIdOverride?: string) {
    const itemId = itemIdOverride ?? draggingId;
    if (!itemId) return;
    const item = cfg.items.find((x) => x.id === itemId);
    if (!item) return;

    if (!timerRunning) setTimerRunning(true);

    if (item.bucket === bucketId) {
      setPlaced((prev) => ({ ...prev, [item.id]: bucketId }));
      setBounceFeedback(null);
      setDraggingId(null);
    } else {
      // Wrong drop bounces back with explicit reason & logs mistake!
      setBounceFeedback(`Bounced Back: "${item.label}" does NOT belong there. Hint: ${item.wrongHint}`);
      onMistake({
        engine: "Engine B · Timed Drag-Drop",
        prompt: item.label,
        picked: cfg.buckets.find((b) => b.id === bucketId)?.label ?? bucketId,
        expected: cfg.buckets.find((b) => b.id === item.bucket)?.label ?? item.bucket,
        reason: item.wrongHint,
      });
      setDraggingId(null);
    }
  }

  const mm = Math.floor(timeLeft / 60);
  const ss = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
            Engine B · Timed Drag-and-Drop Match
          </span>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
            Drag items (or tap item → tap target box). Wrong drops bounce back!
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {sessionNumber === 19 && (
            <button
              type="button"
              onClick={() => setBlueprintVisible((v) => !v)}
              className={`rounded-xl px-4 py-2 text-sm font-bold ${blueprintVisible ? "bg-indigo-600 text-white" : "bg-rose-600 text-white"}`}
            >
              {blueprintVisible ? "Blueprint: VISIBLE ✓" : "Blind Build (No Blueprint!)"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-base font-bold text-white"
          >
            <Clock className="h-4 w-4 text-emerald-400" />
            {mm}:{ss} {timerRunning ? "⏸" : "▶ Start"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaced({});
              setBounceFeedback(null);
              setTimeLeft(cfg.timerSeconds);
              setTimerRunning(false);
            }}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
      </div>

      {bounceFeedback && (
        <motion.div
          key={bounceFeedback}
          initial={{ x: 0 }}
          animate={{ x: [0, -14, 14, -10, 10, 0] }}
          transition={{ duration: 0.4 }}
          className="flex items-start gap-3 rounded-2xl border-2 border-rose-400 bg-rose-50 p-4 text-base font-bold text-rose-900"
        >
          <AlertTriangle className="h-6 w-6 shrink-0 text-rose-600" />
          <span>{bounceFeedback}</span>
        </motion.div>
      )}

      {/* Draggable / Tappable Source Tray */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex items-center justify-between text-sm font-bold text-slate-700">
          <span>Remaining Items to Place ({unplaced.length} left):</span>
          {draggingId && <span className="text-indigo-600">Selected: Drop or tap target bucket below ↓</span>}
        </div>
        {unplaced.length === 0 ? (
          <div className="rounded-2xl bg-emerald-600 p-4 text-center text-lg font-bold text-white">
            🎉 All {cfg.items.length} placed cleanly with {mm}:{ss} left on the clock!
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {unplaced.map((item) => {
              const selected = draggingId === item.id;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDraggingId(item.id)}
                  onClick={() => setDraggingId(selected ? null : item.id)}
                  className={`flex cursor-grab items-center gap-3 rounded-2xl border-2 p-4 text-base font-bold shadow-sm transition ${
                    selected
                      ? "border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-300"
                      : "border-slate-200 bg-white text-slate-800 hover:border-emerald-400"
                  }`}
                >
                  <GripVertical className="h-5 w-5 shrink-0 text-slate-400" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Drop Target Buckets */}
      <div className={`grid gap-4 ${cfg.buckets.length >= 5 ? "md:grid-cols-3 lg:grid-cols-5" : cfg.buckets.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {cfg.buckets.map((b, bIdx) => {
          const matchedItems = cfg.items.filter((it) => placed[it.id] === b.id);
          const displayLabel = sessionNumber === 19 && !blueprintVisible ? `Mystery Box #${bIdx + 1}` : b.label;
          return (
            <div
              key={b.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(b.id)}
              onClick={() => { if (draggingId) handleDrop(b.id, draggingId); }}
              className={`min-h-[150px] cursor-pointer rounded-2xl border-2 border-dashed p-4 transition hover:scale-[1.01] ${b.tone}`}
            >
              <div className="text-base font-extrabold">{displayLabel}</div>
              <div className="mt-3 space-y-2">
                {matchedItems.map((m) => (
                  <div key={m.id} className="rounded-xl bg-white/95 px-3 py-2 text-sm font-bold text-slate-900 shadow-sm">
                    ✓ {m.label}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* S42 If / Then / Consequence Structured Risk Builder */}
      {sessionNumber === 42 && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 space-y-3">
          <div className="text-base font-bold text-indigo-950">
            Risk Statement Builder: &quot;IF → THEN → CONSEQUENCE&quot;
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <input value={riskIf} onChange={(e) => setRiskIf(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium" placeholder="IF trigger happens..." />
            <input value={riskThen} onChange={(e) => setRiskThen(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium" placeholder="THEN failure occurs..." />
            <input value={riskConseq} onChange={(e) => setRiskConseq(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium" placeholder="CONSEQUENCE to project..." />
          </div>
          <p className="rounded-xl bg-white p-3.5 text-base font-semibold text-slate-800 shadow-sm">
            <strong>Risk Card:</strong> IF {riskIf}, THEN {riskThen}, resulting in {riskConseq}.
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   ENGINE C: LIVE QUIZ, POLL & LEADERBOARD (DB Backed + Live Jeopardy S45!)
   Used in S30 ("Bug or Feature?" Poll) and S45 (SE Jeopardy + Leaderboard)
============================================================================ */
interface BoardRow {
  id: string;
  title: string | null;
  votes: number;
  payload: Record<string, unknown>;
  student?: { name: string; rollNo: string | null };
}

export function LiveQuizPollLeaderboardEngine({
  sessionId,
  sessionNumber,
  onMistake,
}: { sessionId: string; sessionNumber: number } & EngineMistakeHandler) {
  const [entries, setEntries] = useState<BoardRow[]>([]);
  const [jeopardyScore, setJeopardyScore] = useState(0);
  const [answeredCells, setAnsweredCells] = useState<Record<string, boolean>>({});
  const [activeTile, setActiveTile] = useState<{
    id: string;
    cat: string;
    pts: number;
    q: string;
    opts: string[];
    ans: string;
  } | null>(null);
  const [pollChoice, setPollChoice] = useState<string>("");

  const kind = sessionNumber === 45 ? "JEOPARDY_SCORE" : "BUG_FEATURE_POLL";

  async function refreshBoard() {
    if (typeof document !== "undefined" && document.hidden) return;
    const res = await fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=${kind}`);
    if (res.ok) {
      const json = await res.json();
      setEntries(json.entries ?? []);
    }
  }

  useEffect(() => {
    refreshBoard();
    const id = setInterval(refreshBoard, 12000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, kind]);

  async function submitToBoard(scoreVal: number, label: string) {
    const { postSharedEntryAction } = await import("@/actions/activity-live");
    await postSharedEntryAction({
      sessionId,
      kind,
      title: label,
      payload: { score: scoreVal, label },
    });
    refreshBoard();
  }

  const jeopardyTiles = [
    { id: "j1", cat: "SDLC & Agile", pts: 100, q: "Which model delivers working slices early every 2–4 weeks?", opts: ["Big Bang Waterfall", "Incremental / Scrum", "Ad-hoc"], ans: "Incremental / Scrum" },
    { id: "j2", cat: "SDLC & Agile", pts: 200, q: "Adding developers to a late software project makes it...", opts: ["Finish faster", "Later (Brooks' Law)", "Bug-free"], ans: "Later (Brooks' Law)" },
    { id: "j3", cat: "Design & UML", pts: 100, q: "Composition diamond (◆) means if Parent dies, Child...", opts: ["Lives independently", "Also dies with Parent", "Turns abstract"], ans: "Also dies with Parent" },
    { id: "j4", cat: "Design & UML", pts: 200, q: "Strongest healthy module coupling type is...", opts: ["Content Coupling", "Data Coupling", "Common Global Coupling"], ans: "Data Coupling" },
    { id: "j5", cat: "Testing & QA", pts: 100, q: "Exact BVA boundary values for valid age [18..60] are...", opts: ["17, 18, 60, 61", "10, 30, 90", "0, 100"], ans: "17, 18, 60, 61" },
    { id: "j6", cat: "Testing & QA", pts: 200, q: "Cyclomatic Complexity V(G) with 4 decision nodes =", opts: ["4", "5", "8"], ans: "5" },
  ];

  // Leaderboard sorted by score desc
  const leaderboard = [...entries].sort((a, b) => Number(b.payload?.score ?? b.votes) - Number(a.payload?.score ?? a.votes));

  return (
    <div className="rounded-3xl border border-amber-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
            Engine C · Live Class Quiz &amp; Leaderboard
          </span>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
            {sessionNumber === 45 ? "SE Jeopardy Challenge Board" : "\"Bug or Feature?\" Live Class Poll + Leaderboard"}
          </h3>
        </div>
        {sessionNumber === 45 && (
          <div className="flex items-center gap-3">
            <span className="rounded-2xl bg-indigo-600 px-4 py-2 text-base font-bold text-white">
              Your Score: {jeopardyScore} pts
            </span>
            <button
              type="button"
              onClick={() => submitToBoard(jeopardyScore, `${jeopardyScore} pts`)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Post to Live Leaderboard ↑
            </button>
          </div>
        )}
      </div>

      {sessionNumber === 30 ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
            <div className="text-lg font-bold text-slate-900">
              Scenario: &quot;User clicks Submit twice fast and the app silently creates two duplicate doubts instead of blocking or showing a warning.&quot;
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Definitely a BUG (Missing Idempotency)", score: 100 },
                { label: "Intended Feature", score: 0 },
                { label: "Undocumented Spec Gap", score: 80 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setPollChoice(opt.label);
                    if (opt.score === 0) {
                      onMistake({
                        engine: "Engine C · Live Poll",
                        prompt: "Double submit creating duplicate DB rows",
                        picked: opt.label,
                        expected: "Definitely a BUG (Missing Idempotency)",
                        reason: "Silent duplicate mutations violate reliability & form idempotency.",
                      });
                    }
                    submitToBoard(opt.score, opt.label);
                  }}
                  className={`rounded-2xl border-2 p-4 text-left text-base font-bold transition ${
                    pollChoice === opt.label ? "border-indigo-600 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-400"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {jeopardyTiles.map((tile) => {
              const done = answeredCells[tile.id];
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={done}
                  onClick={() => setActiveTile(tile)}
                  className={`rounded-2xl border-2 p-5 text-center transition ${
                    done
                      ? "border-slate-200 bg-slate-100 text-slate-400"
                      : "border-indigo-300 bg-gradient-to-br from-indigo-600 to-violet-700 text-white hover:scale-[1.02] shadow-sm"
                  }`}
                >
                  <div className="text-xs font-bold uppercase tracking-wider opacity-80">{tile.cat}</div>
                  <div className="mt-1 text-2xl font-extrabold">{done ? "✓ Answered" : `${tile.pts} pts`}</div>
                </button>
              );
            })}
          </div>

          {activeTile && (
            <div className="rounded-2xl border-2 border-indigo-400 bg-indigo-50 p-5 space-y-4">
              <div className="text-lg font-bold text-slate-900">
                [{activeTile.cat} · {activeTile.pts} pts] {activeTile.q}
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {activeTile.opts.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => {
                      const right = o === activeTile.ans;
                      if (right) setJeopardyScore((s) => s + activeTile.pts);
                      else {
                        onMistake({
                          engine: "Engine C · SE Jeopardy",
                          prompt: activeTile.q,
                          picked: o,
                          expected: activeTile.ans,
                          reason: `Review ${activeTile.cat}: "${activeTile.ans}" is correct.`,
                        });
                      }
                      setAnsweredCells((p) => ({ ...p, [activeTile.id]: true }));
                      setActiveTile(null);
                    }}
                    className="rounded-xl border-2 border-indigo-200 bg-white p-3.5 text-base font-bold text-slate-800 hover:border-indigo-600"
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live DB Leaderboard */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Trophy className="h-5 w-5 text-amber-500" />
          Live Classroom Feed &amp; Standings ({entries.length} responses synced)
        </div>
        {leaderboard.length === 0 ? (
          <p className="text-sm text-slate-500">Be the first student to post on the live leaderboard above!</p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {leaderboard.slice(0, 9).map((e, i) => (
              <div key={e.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold">
                <span className="truncate">
                  #{i + 1} {e.student?.name ?? "Student"}
                </span>
                <span className="rounded-lg bg-indigo-100 px-2.5 py-0.5 font-bold text-indigo-800">
                  {String(e.payload?.label ?? e.title ?? "Voted")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   ENGINE D: DIAGRAM BUILDER WITH AUTO-CHECKER & CODE GENERATOR
   Used in S7 (Wireframe), S18 (ER), S24 (Use Case), S25 (Class->Java/Py), S27 (Sequence), S28 (CRC), S38 (WBS)
============================================================================ */
export function DiagramBuilderEngine({
  sessionNumber,
  onMistake,
}: { sessionNumber: number } & EngineMistakeHandler) {
  // S25 Class Diagram -> Code generator state
  const [className, setClassName] = useState("Order");
  const [attrName, setAttrName] = useState("totalAmount: double");
  const [methodName, setMethodName] = useState("calculateTax(): double");
  const [relType, setRelType] = useState<"composition" | "aggregation" | "inheritance">("composition");
  const [lang, setLang] = useState<"java" | "python">("java");

  // S18 ER Builder
  const [erCard, setErCard] = useState<"M:N" | "1:N_junction">("M:N");

  // S24 Use Case Builder
  const [ucActor, setUcActor] = useState("Student");
  const [ucRel, setUcRel] = useState<"include" | "extend">("include");
  const [showCompare, setShowCompare] = useState(false);

  // S38 WBS 100%-rule tree
  const [wbsPcts, setWbsPcts] = useState<number[]>([25, 30, 30, 15]);

  // S7 3-screen wireframe builder
  const [wfScreen, setWfScreen] = useState<"s1" | "s2" | "s3">("s1");
  const [wfCta, setWfCta] = useState("Order Now");
  const [testTimer, setTestTimer] = useState(30);
  const [timerOn, setTimerOn] = useState(false);

  // S27 Sequence steps & S28 CRC
  const [seqSteps, setSeqSteps] = useState(["Student -> UI: submitForm()", "UI -> ServerAction: POST /save", "ServerAction -> DB: INSERT row"]);

  useEffect(() => {
    if (!timerOn || testTimer <= 0) return;
    const t = setTimeout(() => setTestTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timerOn, testTimer]);

  const wbsSum = wbsPcts.reduce((a, b) => a + b, 0);

  return (
    <div className="rounded-3xl border border-violet-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-sm font-bold text-violet-800">
            Engine D · Diagram Builder &amp; Auto-Checker
          </span>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
            {sessionNumber === 18 && "ER Diagram Cardinality Builder (Resolve M:N!)"}
            {sessionNumber === 24 && "Story → Use-Case Diagram Builder & Notation Validator"}
            {sessionNumber === 25 && "Class Diagram Builder → Live Java / Python Generator"}
            {sessionNumber === 27 && "Sequence Diagram Studio & Lifeline Checker"}
            {sessionNumber === 28 && "CRC Card Builder (Class-Responsibility-Collaborator)"}
            {sessionNumber === 38 && "Work Breakdown Structure (WBS) + 100%-Rule Auto-Checker"}
            {sessionNumber === 7 && "Clickable 3-Screen Wireframe Builder + User-Test Timer"}
          </h3>
        </div>
      </div>

      {/* S18 ER BUILDER */}
      {sessionNumber === 18 && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setErCard("M:N")} className={`rounded-xl px-4 py-2.5 text-base font-bold ${erCard === "M:N" ? "bg-rose-600 text-white" : "border border-slate-300"}`}>
              Raw Unresolved M:N
            </button>
            <button type="button" onClick={() => setErCard("1:N_junction")} className={`rounded-xl px-4 py-2.5 text-base font-bold ${erCard === "1:N_junction" ? "bg-emerald-600 text-white" : "border border-slate-300"}`}>
              Insert Junction Entity (3NF Fix)
            </button>
          </div>

          <div className="rounded-2xl border-2 border-slate-200 bg-slate-950 p-6 overflow-x-auto">
            <svg viewBox="0 0 740 160" className="w-full min-w-[540px] h-40">
              <rect x="20" y="45" width="160" height="70" rx="12" fill="#4f46e5" />
              <text x="100" y="75" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">STUDENT</text>
              <text x="100" y="98" textAnchor="middle" fill="#c7d2fe" fontSize="13">PK: student_id</text>

              {erCard === "1:N_junction" ? (
                <>
                  <line x1="180" y1="80" x2="270" y2="80" stroke="#34d399" strokeWidth="4" />
                  <text x="225" y="68" textAnchor="middle" fill="#34d399" fontSize="15" fontWeight="bold">1 : N</text>
                  <rect x="270" y="38" width="200" height="84" rx="12" fill="#059669" />
                  <text x="370" y="68" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="bold">ENROLLMENT</text>
                  <text x="370" y="92" textAnchor="middle" fill="#d1fae5" fontSize="12">FK: student_id, course_id</text>
                  <line x1="470" y1="80" x2="560" y2="80" stroke="#34d399" strokeWidth="4" />
                  <text x="515" y="68" textAnchor="middle" fill="#34d399" fontSize="15" fontWeight="bold">N : 1</text>
                </>
              ) : (
                <>
                  <line x1="180" y1="80" x2="560" y2="80" stroke="#f43f5e" strokeWidth="4" strokeDasharray="8 6" />
                  <text x="370" y="66" textAnchor="middle" fill="#fda4af" fontSize="16" fontWeight="bold">M ◄──── Unnormalized M:N ────► N</text>
                </>
              )}

              <rect x="560" y="45" width="160" height="70" rx="12" fill="#4f46e5" />
              <text x="640" y="75" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">COURSE</text>
              <text x="640" y="98" textAnchor="middle" fill="#c7d2fe" fontSize="13">PK: course_id</text>
            </svg>
          </div>

          <button
            type="button"
            onClick={() => {
              if (erCard === "M:N") {
                onMistake({
                  engine: "Engine D · ER Builder",
                  prompt: "Student <-> Course Cardinality Check",
                  picked: "M:N",
                  expected: "1:N via Enrollment Junction",
                  reason: "Relational DBs cannot natively join M:N without an associative junction table.",
                });
              }
            }}
            className={`rounded-xl px-5 py-3 text-base font-bold ${erCard === "1:N_junction" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}
          >
            {erCard === "1:N_junction"
              ? "Auto-Check PASSED ✓ Valid 3NF ER Diagram with foreign keys!"
              : "Auto-Check FAILED ✗ Click to validate: M:N requires a Junction Entity (or log this mistake)."}
          </button>
        </div>
      )}

      {/* S25 CLASS DIAGRAM -> JAVA/PYTHON CODE */}
      {sessionNumber === 25 && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-bold text-slate-700">
                Class Name
                <input value={className} onChange={(e) => setClassName(e.target.value || "Order")} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-base" />
              </label>
              <label className="text-sm font-bold text-slate-700">
                Relationship Type
                <select value={relType} onChange={(e) => setRelType(e.target.value as "composition" | "aggregation" | "inheritance")} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-base">
                  <option value="composition">Composition (◆ Owned)</option>
                  <option value="aggregation">Aggregation (◇ Shared)</option>
                  <option value="inheritance">Inheritance (▷ Extends)</option>
                </select>
              </label>
            </div>
            <label className="block text-sm font-bold text-slate-700">
              Attribute
              <input value={attrName} onChange={(e) => setAttrName(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-base font-mono" />
            </label>
            <label className="block text-sm font-bold text-slate-700">
              Method
              <input value={methodName} onChange={(e) => setMethodName(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-base font-mono" />
            </label>
            {/* Visual UML Box */}
            <div className="rounded-2xl border-2 border-indigo-600 bg-indigo-50/40 overflow-hidden text-base">
              <div className="bg-indigo-600 px-4 py-2 font-extrabold text-white text-center">{className}</div>
              <div className="border-b border-indigo-200 px-4 py-2 font-mono text-slate-800">- {attrName}</div>
              <div className="px-4 py-2 font-mono text-slate-800">+ {methodName}</div>
              <div className="bg-indigo-100 px-4 py-1.5 text-sm font-bold text-indigo-800">
                {relType === "composition" ? "◆──── OrderItem (Strong ownership)" : relType === "aggregation" ? "◇──── Customer (Independent)" : "────▷ BaseEntity (Is-A)"}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 p-5 text-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-sky-400">
                <Code2 className="h-4 w-4" /> Auto-Generated Code Skeleton
              </span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setLang("java")} className={`rounded-lg px-3 py-1 text-xs font-bold ${lang === "java" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"}`}>Java</button>
                <button type="button" onClick={() => setLang("python")} className={`rounded-lg px-3 py-1 text-xs font-bold ${lang === "python" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"}`}>Python</button>
              </div>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-emerald-300">
              {lang === "java"
                ? `public class ${className}${relType === "inheritance" ? " extends BaseEntity" : ""} {\n  private ${attrName.split(":")[1]?.trim() || "double"} ${attrName.split(":")[0].trim()};\n  ${relType === "composition" ? "private final List<OrderItem> items = new ArrayList<>();" : "// " + relType + " link"}\n\n  public void ${methodName.split("(")[0].trim()}() {\n    // TODO: implement behavior\n  }\n}`
                : `class ${className}${relType === "inheritance" ? "(BaseEntity)" : ""}:\n  def __init__(self, ${attrName.split(":")[0].trim()}):\n    self.${attrName.split(":")[0].trim()} = ${attrName.split(":")[0].trim()}\n    ${relType === "composition" ? "self._items = []  # owned lifecycle" : ""}\n\n  def ${methodName.split("(")[0].trim()}(self):\n    pass`}
            </pre>
          </div>
        </div>
      )}

      {/* S38 WBS 100%-RULE BUILDER */}
      {sessionNumber === 38 && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-4">
            {["1.1 SRS Scope", "1.2 UI & Wireframes", "1.3 API & Database", "1.4 QA & Deploy"].map((lbl, i) => (
              <label key={lbl} className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 text-base font-bold text-slate-800">
                {lbl} ({wbsPcts[i]}%)
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={wbsPcts[i]}
                  onChange={(e) => {
                    const next = [...wbsPcts];
                    next[i] = Number(e.target.value);
                    setWbsPcts(next);
                  }}
                  className="mt-2 w-full accent-indigo-600"
                />
              </label>
            ))}
          </div>
          <div className={`rounded-2xl p-4 text-lg font-extrabold ${wbsSum === 100 ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
            100%-Rule Check: Current Sum = {wbsSum}% {wbsSum === 100 ? "✓ VALID WBS TREE!" : `✗ Adjust branches by ${100 - wbsSum > 0 ? `+${100 - wbsSum}%` : `${100 - wbsSum}%`} to obey the 100% Rule!`}
          </div>
        </div>
      )}

      {/* S24 USE-CASE NOTATION */}
      {sessionNumber === 24 && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <select value={ucActor} onChange={(e) => setUcActor(e.target.value)} className="rounded-xl border border-slate-300 px-4 py-2 text-base font-bold">
              <option value="Student">Actor: Student</option>
              <option value="System Database (Wrong!)">Actor: System Database (Trap!)</option>
              <option value="Faculty">Actor: Faculty</option>
            </select>
            <button type="button" onClick={() => setUcRel("include")} className={`rounded-xl px-4 py-2 text-base font-bold ${ucRel === "include" ? "bg-indigo-600 text-white" : "border"}`}>«include» (Mandatory)</button>
            <button type="button" onClick={() => setUcRel("extend")} className={`rounded-xl px-4 py-2 text-base font-bold ${ucRel === "extend" ? "bg-indigo-600 text-white" : "border"}`}>«extend» (Optional)</button>
            <button type="button" onClick={() => setShowCompare((s) => !s)} className="rounded-xl border border-slate-300 px-4 py-2 text-base font-bold">
              {showCompare ? "Hide Expert Comparison" : "Compare Against Expert UML"}
            </button>
          </div>
          <div className="rounded-2xl bg-slate-950 p-6 text-center text-lg font-bold text-sky-300">
            👤 {ucActor} ─── (Submit Assignment) {ucRel === "include" ? "── «include» ──► (Verify Login)" : "◄── «extend» ── (Attach Late Note)"}
          </div>
          {ucActor.includes("Database") && (
            <div className="rounded-xl bg-rose-100 p-4 text-base font-bold text-rose-900">
              ✗ UML Trap: The internal database lives INSIDE the system boundary — it is NEVER an external Actor!
            </div>
          )}
          {showCompare && (
            <div className="rounded-xl bg-emerald-50 p-4 text-base text-emerald-900 font-semibold">
              Expert Key: External Actors stay outside the box (`Student`, `Faculty`, `Payment Gateway`). `«include»` arrow points FROM Base TO Mandatory step; `«extend»` arrow points FROM Extension TO Base.
            </div>
          )}
        </div>
      )}

      {/* S7 / S27 / S28 WIREFRAME, SEQUENCE & CRC */}
      {(sessionNumber === 7 || sessionNumber === 27 || sessionNumber === 28) && (
        <div className="space-y-4">
          {sessionNumber === 7 && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  {(["s1", "s2", "s3"] as const).map((s, i) => (
                    <button key={s} type="button" onClick={() => setWfScreen(s)} className={`rounded-xl px-4 py-2 text-base font-bold ${wfScreen === s ? "bg-indigo-600 text-white" : "border"}`}>
                      Screen {i + 1}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setTimerOn((t) => !t)} className="rounded-xl bg-amber-500 px-4 py-2 text-base font-bold text-white">
                  User-Test Timer: {testTimer}s {timerOn ? "⏸" : "▶"}
                </button>
              </div>
              <div className="rounded-2xl border-2 border-dashed border-indigo-400 bg-slate-50 p-6 space-y-3">
                <input value={wfCta} onChange={(e) => setWfCta(e.target.value)} className="rounded-lg border px-3 py-1.5 text-sm font-bold" placeholder="Edit CTA Label" />
                <div className="rounded-xl bg-white p-6 shadow-sm text-center text-lg font-bold">
                  {wfScreen === "s1" ? `Wireframe 1: Home → [${wfCta}]` : wfScreen === "s2" ? "Wireframe 2: Live Cart & Qty Picker" : "Wireframe 3: Instant QR Receipt ✓"}
                </div>
              </div>
            </>
          )}
          {(sessionNumber === 27 || sessionNumber === 28) && (
            <div className="space-y-3">
              {seqSteps.map((st, idx) => (
                <div key={idx} className="rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3 text-base font-mono font-bold text-indigo-950">
                  {idx + 1}. {st}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setSeqSteps((s) => [...s, `DB -> Student: Confirm Response #${s.length + 1}`])}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                <Plus className="h-4 w-4" /> Add Return Arrow Step
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   ENGINE E: ANIMATED SIMULATOR & RECHARTS LABS
   Used in S3 (Quality Radar), S4 (Receipt Loop), S5 (Mini Git), S6 (Paper Bridge),
   S7 (Spiral Loop), S8 (Draw Cost Curve), S9 (Scrum Burndown), S19 (Black Box),
   S21 (Architecture Hops), S26 (Vending State), S32 (CFG Debug), S33 (Stub Theatre),
   S35 (JMeter 1-1000 Load), S40 (Gantt Delay), S41 (CPM Pass)
============================================================================ */
export function AnimatedSimulatorEngine({
  sessionNumber,
  onMistake,
}: { sessionNumber: number } & EngineMistakeHandler) {
  // S3 Quality Radar
  const [radar, setRadar] = useState([
    { metric: "Usability", value: 8 },
    { metric: "Reliability", value: 9 },
    { metric: "Security", value: 9 },
    { metric: "Efficiency", value: 8 },
    { metric: "Maintainability", value: 7 },
    { metric: "Portability", value: 8 },
    { metric: "Functionality", value: 9 },
  ]);

  // S4 Receipt travel
  const [receiptStep, setReceiptStep] = useState(0);
  const receiptPhases = ["Comm: Scope Receipt", "Plan: SLA Estimate", "Model: PDF Schema", "Code: Generate PDF", "Deploy: Student Download", "Maintain: GST Update"];

  // S5 Mini Git Simulator
  const [gitLog, setGitLog] = useState<{ hash: string; msg: string; healthy: boolean }[]>([
    { hash: "a1b2c", msg: "init: setup portal + auth", healthy: true },
    { hash: "c3d4e", msg: "feat: upload unit PPTs", healthy: true },
  ]);

  // S6 Bridge satisfaction chart
  const [bridgeTick, setBridgeTick] = useState(4);

  // S8 Interactive Draw-Curve points + Reveal real curve
  const [drawnPts, setDrawnPts] = useState<number[]>([20, 40, 60, 75, 90]);
  const [revealCurve, setRevealCurve] = useState(false);

  // S9 Scrum Paper-Plane Sprint
  const [sprintSecs, setSprintSecs] = useState(60);
  const [sprintOn, setSprintOn] = useState(false);
  const [doneStories, setDoneStories] = useState(2);

  // S19 Black-Box Machine (rule = 2*x + 3)
  const [bbInput, setBbInput] = useState(5);
  const [bbGuess, setBbGuess] = useState("");
  const [bbResult, setBbResult] = useState<string | null>(null);

  // S21 Architecture packet
  const [archKind, setArchKind] = useState<"mvc" | "layered" | "micro">("mvc");
  const [archHop, setArchHop] = useState(0);

  // S26 Vending Machine SVG State Chart
  const [vmState, setVmState] = useState<"IDLE" | "HAS_COIN" | "DISPENSING" | "OUT_OF_STOCK">("IDLE");
  const [vmStock, setVmStock] = useState(2);

  // S32 Debug Detective CFG
  const [dbgInput, setDbgInput] = useState(75);

  // S33 Stub & Driver Theatre
  const [stubPlugged, setStubPlugged] = useState(false);
  const [driverPlugged, setDriverPlugged] = useState(false);

  // S35 JMeter Load 1-1000
  const [vUsers, setVUsers] = useState(180);

  // S40 Gantt Delay
  const [ganttDelay, setGanttDelay] = useState(false);

  useEffect(() => {
    if (!sprintOn || sprintSecs <= 0) return;
    const t = setTimeout(() => setSprintSecs((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sprintOn, sprintSecs]);

  return (
    <div className="rounded-3xl border border-sky-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-900">
            Engine E · Interactive Animated Simulator
          </span>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
            {sessionNumber === 3 && "7-Slider ISO 25010 Quality Radar Chart"}
            {sessionNumber === 4 && "Live SDLC Journey: Online Fee Receipt"}
            {sessionNumber === 5 && "Browser Mini-Git Simulator (Commit, Break, Rollback)"}
            {sessionNumber === 6 && "Paper Bridge: Waterfall vs Incremental Client Satisfaction"}
            {sessionNumber === 7 && "Spiral Model 4-Quadrant Interactive Loop"}
            {sessionNumber === 8 && "Draw Your Cost-of-Change Curve → Reveal Real Curve"}
            {sessionNumber === 9 && "Scrum Paper-Plane Sprint Simulator + Live Burndown"}
            {sessionNumber === 19 && "Black-Box Machine: Test Inputs & Deduce Hidden Function"}
            {sessionNumber === 21 && "Act-the-Architecture: Click Every Request Packet Hop"}
            {sessionNumber === 26 && "Animated Vending-Machine State Chart"}
            {sessionNumber === 32 && "Debug Detective · Control Flow Path & Cyclomatic Complexity"}
            {sessionNumber === 33 && "Stub & Driver Integration Theatre"}
            {sessionNumber === 35 && "Load-It-Yourself: 1 → 1000 Users Latency Knee Simulator"}
            {sessionNumber === 40 && "Gantt Delay Cascade Simulator"}
            {sessionNumber === 41 && "CPM Forward & Backward Pass Animator"}
          </h3>
        </div>
      </div>

      {/* S3 QUALITY RADAR */}
      {sessionNumber === 3 && (
        <div className="grid gap-6 lg:grid-cols-2 items-center">
          <div className="space-y-2.5">
            {radar.map((r, i) => (
              <label key={r.metric} className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-2 text-sm font-bold">
                <span className="w-36 text-slate-800">{r.metric}</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={r.value}
                  onChange={(e) => {
                    const next = [...radar];
                    next[i] = { ...next[i], value: Number(e.target.value) };
                    setRadar(next);
                  }}
                  className="flex-1 accent-indigo-600"
                />
                <span className="w-8 text-right text-indigo-700">{r.value}</span>
              </label>
            ))}
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 13, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} />
                <Radar dataKey="value" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* S4 RECEIPT SDLC JOURNEY */}
      {sessionNumber === 4 && (
        <div className="space-y-4">
          <SdlcTelemetryConveyor activeStep={receiptStep} />
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {receiptPhases.map((p, i) => (
              <button
                key={p}
                type="button"
                onClick={() => setReceiptStep(i)}
                className={`rounded-2xl border-2 p-4 text-left text-sm font-bold transition ${
                  i === receiptStep ? "border-indigo-600 bg-indigo-600 text-white scale-105 shadow-md" : i < receiptStep ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-slate-200 bg-slate-50"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setReceiptStep((s) => (s + 1) % receiptPhases.length)} className="rounded-xl bg-indigo-600 px-5 py-3 text-base font-bold text-white shadow hover:bg-indigo-700">
            Advance 🧾 Fee Receipt to Next Phase →
          </button>
        </div>
      )}

      {/* S5 MINI GIT SIMULATOR */}
      {sessionNumber === 5 && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setGitLog((g) => [...g, { hash: Math.random().toString(16).slice(2, 7), msg: "feat: add PDF viewer", healthy: true }])}
              className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              + git commit (Good Feature)
            </button>
            <button
              type="button"
              onClick={() => setGitLog((g) => [...g, { hash: Math.random().toString(16).slice(2, 7), msg: "bug: accidentally broke login!", healthy: false }])}
              className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
            >
              + git commit (Broken Code!)
            </button>
            <button
              type="button"
              disabled={gitLog.length <= 1}
              onClick={() => setGitLog((g) => g.slice(0, -1))}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-40 hover:bg-indigo-700"
            >
              ↺ git revert HEAD (Instant Rollback)
            </button>
          </div>
          <div className="space-y-2.5 rounded-2xl bg-slate-950 p-5 border border-slate-800">
            <AnimatePresence>
              {gitLog.map((c, idx) => (
                <motion.div
                  key={c.hash + idx}
                  initial={{ opacity: 0, x: -24, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 30, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 font-mono text-sm border border-slate-800"
                >
                  <GitCommit className={`h-5 w-5 ${c.healthy ? "text-emerald-400" : "text-rose-400"}`} />
                  <span className="text-sky-400 font-bold">{c.hash}</span>
                  <span className={c.healthy ? "text-slate-100" : "text-rose-300 font-bold"}>{c.msg}</span>
                  {idx === gitLog.length - 1 && <span className="ml-auto rounded bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">HEAD</span>}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* S6 PAPER BRIDGE CLIENT SATISFACTION CHART */}
      {sessionNumber === 6 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-base font-bold text-slate-800">Timeline Progress: Minute {bridgeTick} / 12</span>
            <input type="range" min={1} max={12} value={bridgeTick} onChange={(e) => setBridgeTick(Number(e.target.value))} className="w-64 accent-indigo-600" />
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={[1, 2, 4, 6, 8, 10, 12].filter((m) => m <= bridgeTick || m === 1).map((m) => ({
                  min: `Min ${m}`,
                  Waterfall: m < 12 ? 10 : 80,
                  Incremental: m >= 12 ? 95 : m >= 8 ? 75 : m >= 4 ? 50 : 15,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="min" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="Waterfall" stroke="#e11d48" strokeWidth={3} />
                <Line type="monotone" dataKey="Incremental" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* S8 DRAW COST OF CHANGE CURVE */}
      {sessionNumber === 8 && (
        <div className="space-y-4">
          <p className="text-base text-slate-600">Adjust the 5 sliders below to draw YOUR prediction of defect cost across phases, then reveal reality!</p>
          <div className="grid grid-cols-5 gap-3">
            {["Req", "Design", "Code", "Test", "Prod"].map((ph, i) => (
              <label key={ph} className="rounded-xl bg-slate-50 p-3 text-center text-sm font-bold">
                {ph}: {drawnPts[i]}×
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={drawnPts[i]}
                  onChange={(e) => {
                    const n = [...drawnPts];
                    n[i] = Number(e.target.value);
                    setDrawnPts(n);
                  }}
                  className="mt-2 w-full accent-indigo-600"
                />
              </label>
            ))}
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={["Req", "Design", "Code", "Test", "Prod"].map((p, i) => ({
                  phase: p,
                  YourGuess: drawnPts[i],
                  ...(revealCurve ? { TraditionalCost: [1, 5, 15, 40, 100][i], AgileCost: [1, 2, 4, 8, 14][i] } : {}),
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="phase" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line dataKey="YourGuess" stroke="#6366f1" strokeWidth={3} />
                {revealCurve && <Line dataKey="TraditionalCost" stroke="#e11d48" strokeWidth={3} />}
                {revealCurve && <Line dataKey="AgileCost" stroke="#10b981" strokeWidth={3} />}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <button type="button" onClick={() => setRevealCurve(true)} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white">
            {revealCurve ? "Real Traditional (100×) vs Agile (14×) Curves Revealed ✓" : "Reveal Real Cost Curves →"}
          </button>
        </div>
      )}

      {/* S9 SCRUM SPRINT + BURNDOWN */}
      {sessionNumber === 9 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => setSprintOn((s) => !s)} className="rounded-xl bg-slate-900 px-4 py-2 text-base font-bold text-white">
              Sprint Timer: {sprintSecs}s {sprintOn ? "⏸" : "▶ Start Sprint"}
            </button>
            <div className="flex gap-2">
              <button type="button" onClick={() => setDoneStories((d) => Math.min(6, d + 1))} className="rounded-xl bg-emerald-600 px-4 py-2 text-base font-bold text-white">
                + Complete Story ({doneStories}/6 Done)
              </button>
            </div>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[0, 1, 2, 3, 4, 5, 6].map((d) => ({
                  day: `Day ${d}`,
                  Ideal: Math.max(0, 30 - d * 5),
                  Actual: d <= doneStories ? Math.max(0, 30 - d * 5) : undefined,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[0, 30]} />
                <Tooltip />
                <Area type="monotone" dataKey="Ideal" stroke="#94a3b8" fill="#e2e8f0" />
                <Area type="monotone" dataKey="Actual" stroke="#4f46e5" fill="#c7d2fe" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* S19 BLACK BOX MACHINE */}
      {sessionNumber === 19 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-slate-950 p-6 text-white">
            <label className="text-base font-bold">
              Input X:
              <input type="number" value={bbInput} onChange={(e) => setBbInput(Number(e.target.value))} className="ml-2 w-24 rounded-xl bg-slate-800 px-3 py-2 text-white font-mono" />
            </label>
            <ArrowRight className="h-6 w-6 text-sky-400" />
            <div className="rounded-2xl bg-indigo-600 px-6 py-3 text-lg font-extrabold">BLACK BOX (?)</div>
            <ArrowRight className="h-6 w-6 text-sky-400" />
            <div className="rounded-2xl bg-emerald-500 px-6 py-3 text-xl font-extrabold text-slate-950">
              Output Y = {2 * bbInput + 3}
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <input value={bbGuess} onChange={(e) => setBbGuess(e.target.value)} placeholder="Guess the hidden formula (e.g. 2x + 3)..." className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-base" />
            <button
              type="button"
              onClick={() => {
                const norm = bbGuess.replace(/\s+/g, "").toLowerCase();
                if (norm.includes("2x+3") || norm.includes("2*x+3")) setBbResult("✓ Exact! Y = 2x + 3 — you discovered the behavior purely via inputs & outputs!");
                else {
                  setBbResult("✗ Not quite! Test X = 0 (Y=3) and X = 1 (Y=5) to find slope + intercept.");
                  onMistake({ engine: "Engine E · Black-Box", prompt: "Guess formula from X->Y", picked: bbGuess || "blank", expected: "2x + 3", reason: "Observe Y(0)=3 and Y(1)=5." });
                }
              }}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white"
            >
              Check Hidden Rule
            </button>
          </div>
          {bbResult && <p className="text-base font-bold text-indigo-800">{bbResult}</p>}
        </div>
      )}

      {/* S21 ACT-THE-ARCHITECTURE */}
      {sessionNumber === 21 && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(["mvc", "layered", "micro"] as const).map((k) => (
              <button key={k} type="button" onClick={() => { setArchKind(k); setArchHop(0); }} className={`rounded-xl px-4 py-2 text-base font-bold uppercase ${archKind === k ? "bg-indigo-600 text-white" : "border"}`}>
                {k}
              </button>
            ))}
          </div>
          <ArchitectureLaserSvg arch={archKind} hop={archHop} />
          <div className="grid gap-3 sm:grid-cols-4">
            {(archKind === "mvc"
              ? ["User Action", "Controller", "Model + DB", "View Render"]
              : archKind === "layered"
                ? ["Presentation UI", "Application API", "Business Domain", "Persistence DB"]
                : ["API Gateway", "Auth Service", "Order Service", "Event Bus"]
            ).map((node, i) => (
              <button
                key={node}
                type="button"
                onClick={() => setArchHop(i)}
                className={`rounded-2xl border-2 p-4 text-base font-extrabold transition ${
                  i === archHop ? "border-sky-400 bg-sky-600 text-white scale-105 shadow-md" : "border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                {i + 1}. {node}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* S26 VENDING MACHINE STATE CHART */}
      {sessionNumber === 26 && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={() => vmStock > 0 ? setVmState("HAS_COIN") : setVmState("OUT_OF_STOCK")} className="rounded-xl bg-indigo-600 px-4 py-2.5 text-base font-bold text-white shadow hover:bg-indigo-700">Insert ₹20 Coin</button>
            <button type="button" onClick={() => { if (vmState === "HAS_COIN") { setVmState("DISPENSING"); setVmStock((s) => Math.max(0, s - 1)); } }} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-base font-bold text-white shadow hover:bg-emerald-700">Select Drink</button>
            <button type="button" onClick={() => setVmState(vmStock > 0 ? "IDLE" : "OUT_OF_STOCK")} className="rounded-xl bg-slate-800 px-4 py-2.5 text-base font-bold text-white">Complete / Cancel</button>
            <button type="button" onClick={() => { setVmStock(3); setVmState("IDLE"); }} className="rounded-xl border border-slate-300 px-4 py-2.5 text-base font-bold">Restock (3)</button>
          </div>
          <VendingAutomatonSvg state={vmState} />
          <p className="text-base font-bold text-slate-700">Stock Remaining: {vmStock} cans</p>
        </div>
      )}

      {/* S32 DEBUG DETECTIVE / S33 STUB THEATRE */}
      {(sessionNumber === 32 || sessionNumber === 33) && (
        <div className="space-y-4">
          {sessionNumber === 32 ? (
            <>
              <label className="block text-base font-bold">
                Score Input = {dbgInput}
                <input type="range" min={0} max={100} value={dbgInput} onChange={(e) => setDbgInput(Number(e.target.value))} className="mt-2 w-full accent-indigo-600" />
              </label>
              <div className="grid gap-3 sm:grid-cols-3 text-base font-bold">
                <div className={`rounded-2xl p-4 ${dbgInput >= 80 ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-400"}`}>Branch 1: if (score &gt;= 80) → Grade A</div>
                <div className={`rounded-2xl p-4 ${dbgInput < 80 && dbgInput >= 40 ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-400"}`}>Branch 2: else if (&gt;= 40) → Pass</div>
                <div className={`rounded-2xl p-4 ${dbgInput < 40 ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-400"}`}>Branch 3: else → Retest</div>
              </div>
              <p className="text-base font-bold text-indigo-800">Cyclomatic Complexity V(G) = P + 1 = 2 decisions + 1 = 3 independent basis paths.</p>
            </>
          ) : (
            <div className="grid gap-4 md:grid-cols-3 text-center text-base font-bold">
              <button type="button" onClick={() => setDriverPlugged((d) => !d)} className={`rounded-2xl border-2 p-5 ${driverPlugged ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-dashed border-amber-400 bg-amber-50"}`}>
                {driverPlugged ? "✓ DRIVER Plugged: Fake Caller()" : "+ Click to Plug Test DRIVER"}
              </button>
              <div className="rounded-2xl border-2 border-indigo-500 bg-indigo-50 p-5 text-indigo-950">Module Under Test: Checkout()</div>
              <button type="button" onClick={() => setStubPlugged((s) => !s)} className={`rounded-2xl border-2 p-5 ${stubPlugged ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-dashed border-amber-400 bg-amber-50"}`}>
                {stubPlugged ? "✓ STUB Plugged: return ₹500 OK" : "+ Click to Plug Payment STUB"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* S35 LOAD-IT-YOURSELF 1-1000 VUSERS */}
      {sessionNumber === 35 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-lg font-bold text-slate-900">Concurrent Virtual Users: {vUsers}</span>
            <span className={`rounded-xl px-4 py-1.5 text-base font-bold text-white ${vUsers > 650 ? "bg-rose-600" : vUsers > 320 ? "bg-amber-500" : "bg-emerald-600"}`}>
              Response Time: {vUsers <= 320 ? 50 + Math.round(vUsers * 0.4) : vUsers <= 650 ? 180 + Math.round((vUsers - 320) * 2.5) : 1005 + (vUsers - 650) * 6} ms
            </span>
          </div>
          <input type="range" min={10} max={1000} step={10} value={vUsers} onChange={(e) => setVUsers(Number(e.target.value))} className="w-full accent-indigo-600" />
          <ServerLoadStreamSvg users={vUsers} />
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[50, 150, 300, 450, 600, 750, 900, 1000].map((u) => ({
                  users: `${u}`,
                  ms: u <= 320 ? 50 + u * 0.4 : u <= 650 ? 180 + (u - 320) * 2.5 : 1005 + (u - 650) * 6,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="users" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="ms" stroke="#e11d48" fill="#fecdd3" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* S7 SPIRAL, S40 GANTT, S41 CPM PASS */}
      {(sessionNumber === 7 || sessionNumber === 40 || sessionNumber === 41) && (
        <div className="space-y-4">
          {sessionNumber === 7 && (
            <div className="grid gap-3 sm:grid-cols-4 text-base font-bold">
              {["1. Plan Loop", "2. Kill Risk", "3. Engineer Slice", "4. Client Sign-off"].map((q) => (
                <div key={q} className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-4 text-center text-indigo-900">{q}</div>
              ))}
            </div>
          )}
          {sessionNumber === 40 && (
            <div className="space-y-4">
              <button type="button" onClick={() => setGanttDelay((d) => !d)} className={`rounded-xl px-5 py-2.5 text-base font-bold text-white shadow ${ganttDelay ? "bg-rose-600" : "bg-amber-500"}`}>
                {ganttDelay ? "Reset +3 Day Delay Shock" : "Inject +3 Day Delay on API Task!"}
              </button>
              <div className="space-y-3 rounded-2xl bg-slate-950 p-5 text-base font-bold">
                <div className="rounded-xl bg-indigo-600 px-4 py-3 text-white w-1/3">1. UI &amp; API: Days 1–4</div>
                <motion.div
                  animate={{ x: ganttDelay ? 72 : 24 }}
                  transition={{ type: "spring", stiffness: 120, damping: 16 }}
                  className={`rounded-xl px-4 py-3 text-white ${ganttDelay ? "bg-rose-600" : "bg-emerald-600"} w-1/2`}
                >
                  2. QA Testing (Dependent): Days {ganttDelay ? "8–12 (Slipped!)" : "5–9"}
                </motion.div>
                <motion.div
                  animate={{ x: ganttDelay ? 140 : 60 }}
                  transition={{ type: "spring", stiffness: 120, damping: 16 }}
                  className={`rounded-xl px-4 py-3 text-white ${ganttDelay ? "bg-rose-700" : "bg-sky-600"} w-1/3`}
                >
                  3. Go-Live Release: Day {ganttDelay ? "13 (Missed!)" : "10 ✓"}
                </motion.div>
              </div>
            </div>
          )}
          {sessionNumber === 41 && (
            <div className="rounded-2xl bg-slate-950 p-5 text-base font-mono text-emerald-300">
              Forward Pass (ES/EF): Start(0→0) → Req(0→3) → Code(3→9) → QA(9→12) ✓<br />
              Backward Pass (LS/LF): Critical Path Float = 0 days!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
