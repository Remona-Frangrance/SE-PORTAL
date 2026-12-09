"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  Globe,
  Lock,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import type { EngineMistakeHandler } from "@/lib/engine-types";
import { postSharedEntryAction } from "@/actions/activity-live";
import { LiveClassLeaderboard } from "./BrandLogosAndLeaderboard";

/* ============================================================================
   S16 & S17 EDITORIAL STUDIO: SRS PAPER DOCUMENT WITH CLICKABLE RED-PEN WORDS
============================================================================ */
export function SrsRedPenPaperStudio({
  sessionNumber,
  onMistake,
}: { sessionNumber: number } & EngineMistakeHandler) {
  const [marked, setMarked] = useState<string[]>([]);
  const [secs, setSecs] = useState(180);
  const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    if (!timerOn || secs <= 0) return;
    const t = setTimeout(() => setSecs((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timerOn, secs]);

  const clauses = [
    {
      id: "c1",
      before: "1.1 The portal shall respond ",
      target: "fast and reliably",
      after: " whenever students open their timetable.",
      flaw: "Ambiguous 'fast' — rewrite as '<= 400 ms at P95 load'.",
      isDefect: true,
    },
    {
      id: "c2",
      before: "1.2 Faculty accounts may upload course PDFs ",
      target: "up to 50 MB via TLS 1.3",
      after: " inside Unit modules.",
      flaw: null,
      isDefect: false,
    },
    {
      id: "c3",
      before: "1.3 The dashboard UI shall look modern, clean, ",
      target: "etc., as decided later",
      after: ".",
      flaw: "Incomplete placeholder ('etc.') — violates IEEE 830 Completeness!",
      isDefect: true,
    },
    {
      id: "c4",
      before: "1.4 Payment failure notices shall be sent ",
      target: "immediately sometimes",
      after: " to the student's registered inbox.",
      flaw: "Self-contradictory ('immediately' vs 'sometimes')!",
      isDefect: true,
    },
  ];

  function toggleMark(cl: (typeof clauses)[number]) {
    if (marked.includes(cl.id)) return;
    setMarked((m) => [...m, cl.id]);
    if (!cl.isDefect) {
      onMistake({
        engine: `S${sessionNumber} · SRS Red Pen`,
        prompt: cl.target,
        picked: "Marked as ambiguous",
        expected: "Measurable valid clause",
        reason: "'up to 50 MB via TLS 1.3' already specifies exact numeric limit & protocol.",
      });
    }
  }

  return (
    <div className="rounded-3xl bg-slate-100 p-4 sm:p-8 border border-slate-200 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <FileText className="h-6 w-6 text-rose-600" />
          <div>
            <h3 className="text-xl font-black text-slate-900">
              {sessionNumber === 17 ? "SRS Formal Inspection Sheet + Timer" : "AI-Drafted SRS Audit · Click Ambiguous Phrases"}
            </h3>
            <p className="text-sm text-slate-600">Tap underlined suspect phrases directly inside the specification document below.</p>
          </div>
        </div>
        {sessionNumber === 17 && (
          <button type="button" onClick={() => setTimerOn((t) => !t)} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">
            <Clock className="inline h-4 w-4 mr-1.5 text-amber-400" />
            {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")} {timerOn ? "⏸" : "▶ Start"}
          </button>
        )}
      </div>

      {/* Physical Paper Page Aesthetics */}
      <div className="mx-auto max-w-4xl rounded-xl border border-stone-300 bg-[#FFFCF5] p-6 sm:p-10 shadow-md space-y-6 font-serif text-slate-900">
        <div className="flex justify-between border-b-2 border-slate-800 pb-3 font-sans text-xs font-bold uppercase tracking-widest text-slate-500">
          <span>IEEE 830 DRAFT · DOC-BET1CE12303</span>
          <span>Found: {clauses.filter((c) => c.isDefect && marked.includes(c.id)).length} / 3 Defects</span>
        </div>

        <div className="space-y-5 text-lg leading-relaxed">
          {clauses.map((c) => {
            const isMarked = marked.includes(c.id);
            return (
              <div key={c.id} className="space-y-1.5">
                <p>
                  {c.before}
                  <button
                    type="button"
                    onClick={() => toggleMark(c)}
                    className={`rounded px-1.5 py-0.5 font-semibold transition ${
                      isMarked
                        ? c.isDefect
                          ? "bg-rose-200 text-rose-900 line-through decoration-rose-700 decoration-2"
                          : "bg-emerald-200 text-emerald-900"
                        : "bg-amber-100/80 underline decoration-wavy decoration-amber-500 hover:bg-rose-100"
                    }`}
                  >
                    {c.target}
                  </button>
                  {c.after}
                </p>
                {isMarked && (
                  <div className={`font-sans text-sm font-bold pl-4 ${c.isDefect ? "text-rose-700" : "text-emerald-700"}`}>
                    {c.isDefect ? `↳ Red-Pen Note: ${c.flaw}` : "↳ ✓ Clean testable clause!"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   S22 DESIGN STUDIO: SPLIT-SCREEN CURTAIN WORST-UI VS MODERN UI
============================================================================ */
export function WorstUiSplitStudio({ onMistake }: EngineMistakeHandler) {
  const [splitPct, setSplitPct] = useState(55);
  const [pinned, setPinned] = useState<string[]>([]);

  const defects = [
    { id: "p1", label: "Pin #1: Neon yellow text on bright lime destroys WCAG contrast!", top: "20%", left: "12%" },
    { id: "p2", label: "Pin #2: 'Error 0x883A' cryptic hex code instead of plain English!", top: "48%", left: "22%" },
    { id: "p3", label: "Pin #3: Green 'Delete Account' vs Red 'Save' breaks Color Consistency!", top: "74%", left: "16%" },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-bold text-rose-800">
            Nielsen&apos;s 10 Heuristics · Split-Screen Makeover
          </span>
          <h3 className="mt-1.5 text-2xl font-black text-slate-900">
            Click Heuristic Pins on the Broken UI, Then Drag the Makeover Curtain!
          </h3>
        </div>
        <span className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">
          Pins Spotted: {pinned.length} / 3
        </span>
      </div>

      <label className="block text-sm font-bold text-slate-700">
        Drag Makeover Reveal Curtain ({splitPct}% Modernized):
        <input type="range" min={0} max={100} value={splitPct} onChange={(e) => setSplitPct(Number(e.target.value))} className="mt-1.5 w-full accent-indigo-600" />
      </label>

      {/* Split Browser Canvas */}
      <div className="relative h-72 w-full overflow-hidden rounded-2xl border-2 border-slate-300 shadow-inner">
        {/* Clean Modern UI Underneath */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-indigo-50 p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold uppercase text-indigo-600">Modern UI · High Contrast &amp; Reversible Action</div>
            <h4 className="mt-1 text-2xl font-black text-slate-900">Update Enrollment Profile?</h4>
            <p className="mt-1 text-base text-slate-600">We will keep your previous submission backed up for 14 days.</p>
          </div>
          <div className="flex gap-3">
            <button type="button" className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700">Cancel</button>
            <button type="button" className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow">Save Profile ✓</button>
          </div>
        </div>

        {/* Broken 90s UI Overlay Clipped to Left Curtain */}
        <div
          style={{ width: `${100 - splitPct}%` }}
          className="absolute inset-y-0 left-0 overflow-hidden bg-yellow-300 border-r-4 border-indigo-600"
        >
          <div className="h-full w-[700px] p-6 text-pink-600 space-y-4">
            <div className="text-2xl font-black animate-pulse">ERROR 0x883A!! FILL IMMEDIATELY!!</div>
            <p className="text-base text-lime-100 bg-yellow-200 px-2 font-bold">Unreadable low-contrast instructions here...</p>
            <div className="flex gap-4 pt-6">
              <span className="bg-emerald-400 text-white px-4 py-2 font-black">DELETE ALL DATA</span>
              <span className="bg-rose-600 text-yellow-200 px-4 py-2 font-black">Save??</span>
            </div>
          </div>
        </div>

        {/* Interactive Pins */}
        {defects.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            style={{ top: d.top, left: d.left }}
            onClick={() => {
              if (!pinned.includes(d.id)) setPinned((p) => [...p, d.id]);
            }}
            className={`absolute z-10 rounded-full px-3 py-1 text-xs font-black shadow-lg transition ${
              pinned.includes(d.id) ? "bg-emerald-600 text-white" : "bg-rose-600 text-white animate-bounce"
            }`}
          >
            {pinned.includes(d.id) ? `✓ Fixed #${idx + 1}` : `⚠ Bug #${idx + 1}`}
          </button>
        ))}
      </div>

      {pinned.length > 0 && (
        <div className="grid gap-2 sm:grid-cols-3 text-sm">
          {defects.filter((d) => pinned.includes(d.id)).map((d) => (
            <div key={d.id} className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 font-bold text-emerald-950">
              {d.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   S29 VS CODE CLEAN CODE IDE STUDIO
============================================================================ */
export function VsCodeCleanCodeStudio({ onMistake }: EngineMistakeHandler) {
  const [refactored, setRefactored] = useState(false);
  const [selectedSmell, setSelectedSmell] = useState<string | null>(null);

  return (
    <div className="rounded-3xl overflow-hidden border border-slate-800 bg-[#1e1e1e] text-slate-200 shadow-xl">
      {/* Authentic VS Code Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#252526] px-5 py-3 border-b border-black/40">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="font-mono text-sm font-bold text-sky-400">
            src/services/{refactored ? "cleanCheckout.ts" : "messyCheckout.ts"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setRefactored((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#007acc] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1f9cf0]"
        >
          <Wand2 className="h-3.5 w-3.5" />
          {refactored ? "Show Smelly Code" : "Apply One-Click Clean Refactor"}
        </button>
      </div>

      {/* Editor Code Lines */}
      <div className="p-5 font-mono text-sm sm:text-base space-y-1.5 overflow-x-auto">
        {!refactored ? (
          <>
            <button type="button" onClick={() => setSelectedSmell("Cryptic function & parameter names (`d(x, y)`) hide domain intent!")} className="block w-full text-left hover:bg-white/5 px-2 py-1 rounded">
              <span className="text-slate-500 mr-4 select-none">1</span>
              <span className="text-purple-400">function</span> <span className="underline decoration-wavy decoration-rose-500 text-amber-300">d(x, y)</span> {"{"}
            </button>
            <button type="button" onClick={() => setSelectedSmell("Magic Numbers `0.18` and `45` should be named constants (`GST_RATE`, `HANDLING_FEE`).")} className="block w-full text-left hover:bg-white/5 px-2 py-1 rounded">
              <span className="text-slate-500 mr-4 select-none">2</span>
              <span className="pl-4 text-purple-400">if</span> (y == <span className="underline decoration-wavy decoration-amber-400 text-rose-400">1</span>) <span className="text-purple-400">return</span> x * <span className="underline decoration-wavy decoration-rose-500 text-rose-400">0.18 + 45</span>;
            </button>
            <button type="button" onClick={() => setSelectedSmell("Duplicated payment block instead of extracting a shared helper!")} className="block w-full text-left hover:bg-white/5 px-2 py-1 rounded">
              <span className="text-slate-500 mr-4 select-none">3</span>
              <span className="pl-4 text-slate-400 underline decoration-wavy decoration-amber-400">{"/* ...60 copy-pasted lines from OrderService... */"}</span>
            </button>
            <div className="px-2 py-1"><span className="text-slate-500 mr-4 select-none">4</span>{"}"}</div>
          </>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1 text-emerald-300">
            <div><span className="text-slate-500 mr-4">1</span>const GST_RATE = 0.18; const HANDLING_FEE_INR = 45;</div>
            <div><span className="text-slate-500 mr-4">2</span>export function calculateFinalFee(subtotal: number, isLate: boolean): number {"{"}</div>
            <div><span className="text-slate-500 mr-4">3</span>{"  "}const tax = subtotal * GST_RATE;</div>
            <div><span className="text-slate-500 mr-4">4</span>{"  "}return isLate ? subtotal + tax + HANDLING_FEE_INR : subtotal + tax;</div>
            <div><span className="text-slate-500 mr-4">5</span>{"}"}</div>
          </motion.div>
        )}
      </div>

      {/* Bottom VS Code Problems Terminal */}
      <div className="border-t border-black/50 bg-[#181818] px-5 py-3 text-xs sm:text-sm font-mono">
        <div className="flex items-center gap-2 text-amber-400 font-bold mb-1">
          <Terminal className="h-4 w-4" /> PROBLEMS PANEL {!refactored ? "(3 Warnings — Click any underlined code above!)" : "(0 Errors ✓ Clean!)"}
        </div>
        {selectedSmell && !refactored && (
          <div className="text-rose-300">{selectedSmell}</div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   S31 SANDBOXED BROWSER BUG BOUNTY ARENA + TEST-FIRST GATE + LEADERBOARD
============================================================================ */
export function BrowserBugBountyStudio({
  sessionId,
  onMistake,
}: { sessionId: string } & EngineMistakeHandler) {
  const [testWritten, setTestWritten] = useState(false);
  const [tcInput, setTcInput] = useState("");
  const [tcExpected, setTcExpected] = useState("");
  const [age, setAge] = useState("18");
  const [bugsFound, setBugsFound] = useState<string[]>([]);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "[DevTools Ready] Policy rule: Eligible student age MUST be 18 to 60 inclusive.",
  ]);
  const [lbRefresh, setLbRefresh] = useState(0);

  async function probeEndpoint() {
    if (!testWritten) {
      onMistake({
        engine: "S31 · Bug Bounty",
        prompt: "Tried probing form before writing test case",
        picked: "Clicked Submit without Test Spec",
        expected: "Write Expected Test Case First",
        reason: "Professional QA writes test expectations BEFORE executing inputs (TDD mindset).",
      });
      setConsoleLogs((c) => [...c, "⚠ BLOCKED: Write your Test Input & Expected Result first to unlock bounty points!"]);
      return;
    }

    const n = Number(age);
    let log = "";
    let bugId: string | null = null;
    if (!age.trim() || Number.isNaN(n)) {
      bugId = "nan";
      log = "POST /apply 500 -> 🐛 BUG CAUGHT! Unhandled NaN string crashed parser!";
    } else if (n === 18) {
      bugId = "lower18";
      log = "POST /apply 400 Rejected age=18 -> 🐛 BOUNDARY BUG! Code checked `age > 18` instead of `>= 18`!";
    } else if (n === 61) {
      bugId = "upper61";
      log = "POST /apply 200 Accepted age=61 -> 🐛 UPPER BOUND BUG! Upper limit `<= 60` missing!";
    } else if (n < 0) {
      bugId = "neg";
      log = `POST /apply 200 Accepted age=${n} -> 🐛 NEGATIVE PARTITION BUG!`;
    } else {
      log = `POST /apply -> Response OK for age=${n}. Try boundary ages (18, 61, -5, abc)!`;
    }

    setConsoleLogs((c) => [...c.slice(-4), log]);
    if (bugId && !bugsFound.includes(bugId)) {
      const next = [...bugsFound, bugId];
      setBugsFound(next);
      await postSharedEntryAction({
        sessionId,
        kind: "LEADERBOARD_S31",
        title: `${next.length}/4 Bugs Caught`,
        payload: { score: next.length * 100 },
      });
      setLbRefresh((r) => r + 1);
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl overflow-hidden border border-slate-300 bg-white shadow-lg">
        {/* Realistic Browser URL Bar Chrome */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-100 px-5 py-3 border-b border-slate-200">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-white border border-slate-300 px-3.5 py-1.5 font-mono text-xs sm:text-sm text-slate-600">
            <Globe className="h-4 w-4 text-emerald-600" />
            https://campus-portal.local/scholarship-eligibility
          </div>
          <span className="rounded-xl bg-rose-600 px-3.5 py-1 text-xs font-black text-white">
            Bounty Score: {bugsFound.length * 100} pts ({bugsFound.length}/4 Bugs)
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Mandatory Test-First Step */}
          <div className={`rounded-2xl border-2 p-4 space-y-3 ${testWritten ? "border-emerald-300 bg-emerald-50" : "border-amber-300 bg-amber-50"}`}>
            <div className="text-sm font-extrabold text-slate-900">
              {testWritten ? "✓ Step 1 Locked: Test Case Written — Attack Mode Unlocked!" : "Step 1 (Required Before Clicking Form): Write Expected Test Case"}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <input value={tcInput} onChange={(e) => setTcInput(e.target.value)} placeholder="Test Input (e.g. age = 18)" className="w-48 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
              <input value={tcExpected} onChange={(e) => setTcExpected(e.target.value)} placeholder="Expected Spec Outcome (e.g. Should Accept)" className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
              <button
                type="button"
                disabled={tcInput.trim().length < 1 || tcExpected.trim().length < 2}
                onClick={() => setTestWritten(true)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
              >
                Lock Test Case ✓
              </button>
            </div>
          </div>

          {/* Target Buggy App UI */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm font-bold text-slate-800">
              Applicant Age [Valid: 18–60]:
              <input value={age} onChange={(e) => setAge(e.target.value)} className="ml-2 w-32 rounded-xl border border-slate-300 px-3 py-2 text-base font-bold" />
            </label>
            <button type="button" onClick={probeEndpoint} className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700">
              Send POST /apply
            </button>
            {["18", "61", "-5", "abc"].map((ex) => (
              <button key={ex} type="button" onClick={() => setAge(ex)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-bold">
                Try {ex}
              </button>
            ))}
          </div>

          {/* DevTools Network Console */}
          <div className="rounded-2xl bg-slate-950 p-4 font-mono text-xs sm:text-sm text-sky-300 space-y-1">
            <div className="text-slate-400 font-bold pb-1 border-b border-slate-800">DevTools Network Inspector</div>
            {consoleLogs.map((l, idx) => (
              <div key={idx} className={l.includes("BUG") ? "text-amber-300 font-bold" : ""}>{l}</div>
            ))}
          </div>
        </div>
      </div>

      <LiveClassLeaderboard sessionId={sessionId} kind="LEADERBOARD_S31" title="Bug Bounty Hall of Fame" refreshTrigger={lbRefresh} />
    </div>
  );
}
