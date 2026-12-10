"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Bug,
  Calculator,
  Camera,
  CheckCircle2,
  Clock,
  Flame,
  Gavel,
  Lock,
  MessageSquare,
  Monitor,
  Play,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  Smartphone,
  Star,
  Tablet,
  ThumbsUp,
  Unlock,
  XCircle,
} from "lucide-react";
import type { EngineMistakeHandler } from "@/lib/engine-types";

interface BoardEntry {
  id: string;
  title: string | null;
  votes: number;
  payload: Record<string, unknown>;
  createdAt: string;
  student?: { name: string; rollNo: string | null };
}

/* ============================================================================
   ENGINE F: SCENARIO / ROLE-PLAY
   Used in S10 (Req Telephone + Bingo), S11 (Client AI Interview),
   S23 (Hacker vs Defender SQLi), S28 (CRC Token Pass), S36 (Bug Form Validator)
============================================================================ */
export function ScenarioRoleplayEngine({
  sessionId,
  sessionNumber,
  onMistake,
}: { sessionId: string; sessionNumber: number } & EngineMistakeHandler) {
  // S10 Telephone + Bingo
  const [chainEntries, setChainEntries] = useState<BoardEntry[]>([]);
  const [rewriteText, setRewriteText] = useState("");
  const [bingo, setBingo] = useState<Record<string, boolean>>({});
  const seedSpec = "Students must scan library QR in under 2 seconds even with weak hostel Wi-Fi.";

  // S11 Client interview
  const [chatLog, setChatLog] = useState<{ who: "Client" | "You"; text: string }[]>([
    { who: "Client", text: "Hi engineer! Our campus canteen counter gets jammed every day at 12:30 PM. What do you want to ask me?" },
  ]);
  const [unlockedNeeds, setUnlockedNeeds] = useState<string[]>([]);

  // S23 SQLi Sandbox
  const [sqlPass, setSqlPass] = useState("' OR '1'='1");
  const [patchOn, setPatchOn] = useState(false);

  // S28 CRC Token pass
  const [tokenStep, setTokenStep] = useState(0);

  // S36 Bug report validator
  const [reproSteps, setReproSteps] = useState("1. Open Checkout -> 2. Double-tap Pay");
  const [expectedRes, setExpectedRes] = useState("");
  const [formVerdict, setFormVerdict] = useState<string | null>(null);

  useEffect(() => {
    if (sessionNumber !== 10) return;
    fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=REQ_TELEPHONE`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setChainEntries(d.entries ?? []));
  }, [sessionId, sessionNumber]);

  const latestSpec = String(chainEntries[0]?.payload?.text ?? seedSpec);

  async function submitTelephone() {
    if (rewriteText.trim().length < 5) return;
    const { postSharedEntryAction } = await import("@/actions/activity-live");
    await postSharedEntryAction({
      sessionId,
      kind: "REQ_TELEPHONE",
      title: "Telephone Hop",
      payload: { text: rewriteText.trim() },
    });
    setRewriteText("");
    const res = await fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=REQ_TELEPHONE`);
    if (res.ok) setChainEntries((await res.json()).entries ?? []);
  }

  return (
    <div className="rounded-3xl border border-fuchsia-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-100 px-3 py-1 text-sm font-bold text-fuchsia-900">
          Engine F · Scenario &amp; Role-Play
        </span>
        <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
          {sessionNumber === 10 && "Requirement Telephone Chain + Stakeholder Bingo"}
          {sessionNumber === 11 && "Live Client Discovery Interview (Unlock Hidden Needs!)"}
          {sessionNumber === 23 && "Hacker vs. Defender: Safe SQL Injection Sandbox"}
          {sessionNumber === 28 && "CRC Token-Passing Scenario Simulator"}
          {sessionNumber === 36 && "Bug Report Completeness Role-Play"}
        </h3>
      </div>

      {/* S10 TELEPHONE & BINGO */}
      {sessionNumber === 10 && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-amber-800">Original Client Spec</div>
              <p className="text-base font-bold text-slate-900">{seedSpec}</p>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 space-y-1">
              <div className="text-xs font-bold uppercase text-indigo-800">Previous Classmate Version</div>
              <p className="text-base font-bold text-indigo-950">{latestSpec}</p>
            </div>
            <textarea
              rows={2}
              value={rewriteText}
              onChange={(e) => setRewriteText(e.target.value)}
              placeholder="Rewrite this requirement cleanly without losing the metric (2 seconds) or offline condition..."
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-base"
            />
            <button type="button" onClick={submitTelephone} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white">
              Pass Along Chain →
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-base font-bold text-slate-900">Stakeholder Bingo Board (Tap Stakeholders Identified!)</div>
            <div className="grid grid-cols-3 gap-2.5">
              {["Student", "Faculty", "HOD / Provost", "Finance Office", "Security Audit", "Gate Guard", "Hostel Warden", "Parent", "System Admin"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setBingo((b) => ({ ...b, [s]: !b[s] }))}
                  className={`rounded-2xl border-2 p-3 text-sm font-bold transition ${bingo[s] ? "border-emerald-500 bg-emerald-100 text-emerald-950" : "border-slate-200 bg-slate-50"}`}
                >
                  {bingo[s] ? `✓ ${s}` : s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* S11 CLIENT INTERVIEW */}
      {sessionNumber === 11 && (
        <div className="space-y-4">
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 max-h-64 overflow-y-auto">
            {chatLog.map((m, i) => (
              <div key={i} className={`rounded-xl px-4 py-2.5 text-base ${m.who === "Client" ? "bg-white border border-slate-200 text-slate-800" : "bg-indigo-600 text-white ml-8"}`}>
                <strong>{m.who}:</strong> {m.text}
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { q: "So you just need a blue 'Order' button, right?", good: false, reply: "Uh, yeah maybe?", need: null },
              { q: "Walk me through the 12:30 PM jam — what slows checkout down?", good: true, reply: "Counting ₹5 coins takes 45 seconds per student! We need prepaid QR tokens under 5 seconds!", need: "Prepaid <5s QR Token" },
              { q: "What happens if an item runs out AFTER payment?", good: true, reply: "Chaos! Right now we argue manually — we need instant auto-wallet refund!", need: "Instant Auto-Refund" },
            ].map((opt) => (
              <button
                key={opt.q}
                type="button"
                onClick={() => {
                  setChatLog((c) => [...c, { who: "You", text: opt.q }, { who: "Client", text: opt.reply }]);
                  if (opt.good && opt.need && !unlockedNeeds.includes(opt.need)) {
                    setUnlockedNeeds((u) => [...u, opt.need!]);
                  } else if (!opt.good) {
                    onMistake({
                      engine: "Engine F · Interview",
                      prompt: "Client discovery question choice",
                      picked: opt.q,
                      expected: "Open/Probing question",
                      reason: "Leading yes/no questions hide real workflow problems.",
                    });
                  }
                }}
                className="rounded-2xl border-2 border-indigo-200 bg-white p-4 text-left text-base font-bold text-slate-800 hover:border-indigo-500"
              >
                {opt.q}
              </button>
            ))}
          </div>
          <div className="text-base font-bold text-emerald-800">
            Hidden Needs Unlocked: {unlockedNeeds.length}/2 {unlockedNeeds.join(" · ")}
          </div>
        </div>
      )}

      {/* S23 HACKER VS DEFENDER SQLI */}
      {sessionNumber === 23 && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold">Red Team Attack Payload</span>
              <button
                type="button"
                onClick={() => setPatchOn((p) => !p)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white ${patchOn ? "bg-emerald-600" : "bg-rose-600"}`}
              >
                {patchOn ? <ShieldCheck className="h-4 w-4" /> : <ShieldAlert className="h-4 w-4" />}
                {patchOn ? "Blue Patch: Parameterized ON ✓" : "Vulnerable SQL Mode"}
              </button>
            </div>
            <input value={sqlPass} onChange={(e) => setSqlPass(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-base" />
            <div className="flex gap-2">
              <button type="button" onClick={() => setSqlPass("' OR '1'='1")} className="rounded-xl bg-rose-100 px-3.5 py-2 text-sm font-bold text-rose-800">Attack: &apos; OR &apos;1&apos;=&apos;1</button>
              <button type="button" onClick={() => setSqlPass("student123")} className="rounded-xl bg-slate-100 px-3.5 py-2 text-sm font-bold text-slate-700">Normal Password</button>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 p-5 text-white space-y-3">
            <pre className="rounded-xl bg-slate-900 p-4 font-mono text-sm text-amber-300 overflow-x-auto">
              {patchOn
                ? `prisma.user.findFirst({ where: { password: $1 } }) // $1 strictly escaped string`
                : `SELECT * FROM users WHERE password='${sqlPass}';`}
            </pre>
            <motion.div
              key={`${patchOn}-${sqlPass}`}
              initial={{ scale: 0.96, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className={`rounded-xl p-4 text-base font-bold ${!patchOn && sqlPass.includes("'") ? "bg-rose-600 shadow-lg shadow-rose-900/40" : "bg-emerald-600 shadow-lg shadow-emerald-900/40"}`}
            >
              {!patchOn && sqlPass.includes("'")
                ? "🚨 LOGIN BYPASSED! Vulnerable string concatenation executed injected SQL!"
                : "🛡 SAFE SHIELD! Attack string treated strictly as plain literal data."}
            </motion.div>
          </div>
        </div>
      )}

      {/* S28 CRC TOKEN PASS / S36 BUG FORM */}
      {sessionNumber === 28 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3 text-center">
            {["Student (UI Request)", "SessionController (Auth)", "ActivityDB (Prisma Save)"].map((card, i) => (
              <div key={card} className={`rounded-2xl border-2 p-6 text-base font-bold transition ${tokenStep === i ? "border-indigo-600 bg-indigo-600 text-white scale-105" : "border-slate-200 bg-slate-50"}`}>
                {tokenStep === i ? "🪙 ACTIVE TOKEN: " : ""}{card}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setTokenStep((s) => (s + 1) % 3)} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white">
            Pass Collaboration Token →
          </button>
        </div>
      )}

      {sessionNumber === 36 && (
        <div className="space-y-4">
          <input value={reproSteps} onChange={(e) => setReproSteps(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-base" placeholder="Steps to Reproduce *" />
          <input value={expectedRes} onChange={(e) => setExpectedRes(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-base" placeholder="Expected vs Actual Result *" />
          <button
            type="button"
            onClick={() => {
              if (!expectedRes.trim() || reproSteps.trim().length < 8) {
                setFormVerdict("✗ Rejected by Triage Lead: Missing clear Reproduction Steps or Expected vs Actual Result!");
                onMistake({ engine: "Engine F · Bug Form", prompt: "Bug report validation", picked: "Incomplete report", expected: "Steps + Expected vs Actual", reason: "Developers cannot fix bugs without exact repro steps & expected outcome." });
              } else {
                setFormVerdict("✓ Valid Actionable Bug Report Accepted!");
              }
            }}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white"
          >
            Validate Bug Report Form
          </button>
          {formVerdict && <div className="text-base font-bold text-slate-900">{formVerdict}</div>}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   ENGINE G: SPOT-THE-DEFECT (Click planted bugs in SRS / Code / UI / Tests)
   Used in S2 (Root-cause Tag), S13 (Missing rule), S16 (AI SRS), S17 (8 Bugs Timer),
   S22 (Worst UI + Slider), S29 (Clean Code Lint), S31 (Bug Bounty), S34 (AI Test Audit)
============================================================================ */
export function SpotTheDefectEngine({
  sessionNumber,
  unlockedGate = true,
  onMistake,
}: { sessionNumber: number; unlockedGate?: boolean } & EngineMistakeHandler) {
  const [clickedIds, setClickedIds] = useState<string[]>([]);
  const [timer, setTimer] = useState(180);
  const [timerActive, setTimerActive] = useState(false);

  // S22 Before/After UI toggle
  const [uiSlider, setUiSlider] = useState(0); // 0 broken, 100 clean
  // S29 inline comment
  const [comments, setComments] = useState<Record<string, string>>({});
  // S31 Buggy age form
  const [ageVal, setAgeVal] = useState("18");
  const [ageMsg, setAgeMsg] = useState("Write a Test Case above first, then probe boundary values (17, 18, 60, 61, -5)!");
  // S34 viewport
  const [devWidth, setDevWidth] = useState<"mobile" | "tablet" | "desktop">("mobile");

  useEffect(() => {
    if (!timerActive || timer <= 0) return;
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timerActive, timer]);

  const spotList =
    sessionNumber === 16 || sessionNumber === 17
      ? [
          { id: "d1", line: "REQ-1: The portal shall respond fast under normal campus traffic.", defect: "Weasel word 'fast' & 'normal' — unmeasurable!", isBug: true },
          { id: "d2", line: "REQ-2: Only FACULTY accounts may publish syllabus PDFs up to 50 MB.", defect: "Clear & testable ✓", isBug: false },
          { id: "d3", line: "REQ-3: The interface should be user-friendly, intuitive, etc.", defect: "Subjective ('user-friendly') + incomplete ('etc.')!", isBug: true },
          { id: "d4", line: "REQ-4: Password must be encrypted and maybe sent by email sometimes.", defect: "Contradiction & vague ('maybe', 'sometimes')!", isBug: true },
          ...(sessionNumber === 17
            ? [
                { id: "d5", line: "REQ-5: Export feature works cleanly on old browsers without specifics.", defect: "Unbounded platform compatibility!", isBug: true },
                { id: "d6", line: "REQ-6: Retry payment once after 5 seconds or loop infinitely.", defect: "Infinite loop defect!", isBug: true },
              ]
            : []),
        ]
      : sessionNumber === 29
        ? [
            { id: "c1", line: "function f(x) { return x * 0.18 + 99; }", defect: "Lint W01: Magic numbers (0.18, 99) & cryptic identifier `f(x)`", isBug: true },
            { id: "c2", line: "const isVerified = user.role === 'FACULTY' && user.isActive;", defect: "Clean readable predicate ✓", isBug: false },
            { id: "c3", line: "if (status == 1) { /* 60 lines duplicated from PaymentHelper */ }", defect: "Lint W02: Loose `==` comparison & duplicated block", isBug: true },
          ]
        : sessionNumber === 34
          ? [
              { id: "t1", line: "Test 1 (AI): Submit valid form with email='a@b.com'", defect: "Happy-path only — OK ✓", isBug: false },
              { id: "t2", line: "Test 2 (AI): Skip checking empty string '' & SQLi quote payloads", defect: "GAP CAUGHT: Missing negative & boundary test cases!", isBug: true },
              { id: "t3", line: "Test 3 (AI): Expect button visible on desktop only", defect: "GAP CAUGHT: Ignores 375px mobile viewport clipping!", isBug: true },
            ]
          : [];

  function clickLine(item: { id: string; line: string; defect: string; isBug: boolean }) {
    if (clickedIds.includes(item.id)) return;
    setClickedIds((p) => [...p, item.id]);
    if (!item.isBug) {
      onMistake({
        engine: "Engine G · Spot-Defect",
        prompt: item.line,
        picked: "Flagged as defect",
        expected: "Valid clean line",
        reason: "This statement already obeys IEEE 830 / clean code rules.",
      });
    }
  }

  return (
    <div className="rounded-3xl border border-rose-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-sm font-bold text-rose-900">
            Engine G · Spot-the-Defect
          </span>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
            {sessionNumber === 16 && "AI Draft vs. Red Pen · Tap Ambiguous SRS Phrases"}
            {sessionNumber === 17 && "Formal SRS Inspection Timer · Catch All Planted Defects"}
            {sessionNumber === 22 && "Worst-UI Heuristic Defect Catcher + Before/After Slider"}
            {sessionNumber === 29 && "Clean Code Clinic · Lint Panel & Inline Comments"}
            {sessionNumber === 31 && "Live Bug Bounty Form [Valid Age: 18–60]"}
            {sessionNumber === 34 && "AI Test Case Audit + Multi-Device Viewport Tester"}
            {(sessionNumber === 2 || sessionNumber === 13) && "Defect Tagging Verification"}
          </h3>
        </div>
        {sessionNumber === 17 && (
          <button type="button" onClick={() => setTimerActive((t) => !t)} className="rounded-xl bg-slate-900 px-4 py-2 text-base font-bold text-white">
            Inspection Clock: {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")} {timerActive ? "⏸" : "▶"}
          </button>
        )}
      </div>

      {spotList.length > 0 && (
        <div className="space-y-3">
          {spotList.map((item) => {
            const hit = clickedIds.includes(item.id);
            return (
              <div key={item.id} className="space-y-2">
                <button
                  type="button"
                  onClick={() => clickLine(item)}
                  className={`block w-full rounded-2xl border-2 p-4 text-left text-base font-bold transition ${
                    !hit
                      ? "border-slate-200 bg-slate-50 hover:border-rose-400"
                      : item.isBug
                        ? "border-rose-500 bg-rose-50 text-rose-950"
                        : "border-emerald-500 bg-emerald-50 text-emerald-950"
                  }`}
                >
                  <div className={sessionNumber === 29 ? "font-mono" : ""}>{item.line}</div>
                  {hit && <div className="mt-2 text-sm font-bold">{item.isBug ? `✗ ${item.defect}` : `✓ ${item.defect}`}</div>}
                </button>
                {sessionNumber === 29 && (
                  <input
                    value={comments[item.id] ?? ""}
                    onChange={(e) => setComments((c) => ({ ...c, [item.id]: e.target.value }))}
                    placeholder="Optional inline review comment..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* S22 WORST-UI BEFORE / AFTER SLIDER */}
      {sessionNumber === 22 && (
        <div className="space-y-4">
          <label className="block text-base font-bold">
            Heuristic Fix Slider: {uiSlider}% Clean ({uiSlider < 50 ? "Broken UI" : "Fixed via Nielsen Heuristics ✓"})
            <input type="range" min={0} max={100} value={uiSlider} onChange={(e) => setUiSlider(Number(e.target.value))} className="mt-2 w-full accent-indigo-600" />
          </label>
          {uiSlider < 50 ? (
            <div className="rounded-2xl border-4 border-dashed border-lime-500 bg-yellow-200 p-6 text-pink-700 space-y-2">
              <div className="text-xl font-extrabold">ERROR 0x004A!! CLICK SAVE OR LOSE DATA NOW!</div>
              <button type="button" onClick={() => setUiSlider(100)} className="bg-red-600 px-4 py-2 text-base font-bold text-white">Green Means Delete??</button>
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-6 space-y-2">
              <div className="text-xl font-extrabold text-slate-900">Save Course Settings? (Undo available 10s)</div>
              <p className="text-base text-slate-700">✓ Clear Error Prevention · Readable Contrast · Match Between System & Real World</p>
            </div>
          )}
        </div>
      )}

      {/* S31 LIVE BUG BOUNTY FORM (Test-First Locked!) */}
      {sessionNumber === 31 && (
        <div className="space-y-4">
          {!unlockedGate ? (
            <div className="rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-5 text-base font-bold text-amber-900">
              <Lock className="inline h-5 w-5 mr-2" />
              Test-First Rule Active: Write your test expectation in the Bug Bounty Test Case panel below to earn points before attacking the form!
            </div>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <input value={ageVal} onChange={(e) => setAgeVal(e.target.value)} className="w-36 rounded-xl border border-slate-300 px-4 py-2.5 text-lg font-bold" />
            <button
              type="button"
              onClick={() => {
                const n = Number(ageVal);
                if (!ageVal.trim() || Number.isNaN(n)) setAgeMsg("🐛 BUG CAUGHT: Crashed/accepted non-numeric text!");
                else if (n === 18) setAgeMsg("🐛 BOUNDARY BUG CAUGHT: Form used `age > 18` instead of `>= 18`!");
                else if (n === 61) setAgeMsg("🐛 UPPER BOUND BUG CAUGHT: Accepted invalid age 61!");
                else if (n < 0) setAgeMsg("🐛 INVALID ECP BUG CAUGHT: Allowed negative age!");
                else setAgeMsg(`Output: Passed ${n}. Try exact edges 18, 61, -5, or 'abc'!`);
              }}
              className="rounded-xl bg-rose-600 px-5 py-2.5 text-base font-bold text-white"
            >
              Submit Edge Probe
            </button>
          </div>
          <div className="rounded-xl bg-slate-950 p-4 text-base font-bold text-amber-300">{ageMsg}</div>
        </div>
      )}

      {/* S34 MULTI-DEVICE TESTER */}
      {sessionNumber === 34 && (
        <div className="space-y-3">
          <div className="flex gap-2">
            {(["mobile", "tablet", "desktop"] as const).map((d) => (
              <button key={d} type="button" onClick={() => setDevWidth(d)} className={`rounded-xl px-4 py-2 text-sm font-bold uppercase ${devWidth === d ? "bg-indigo-600 text-white" : "border"}`}>{d}</button>
            ))}
          </div>
          <div className={`mx-auto rounded-2xl border-2 border-slate-800 p-4 ${devWidth === "mobile" ? "max-w-[300px]" : devWidth === "tablet" ? "max-w-[500px]" : "w-full"}`}>
            <div className="rounded bg-indigo-600 px-3 py-2 text-sm font-bold text-white">Viewport Preview ({devWidth}) ✓</div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   ENGINE H: CALCULATOR & WORKSHEET (Auto-Checked Formulas)
   Used in S12 (Campus Safari), S13 (2^n Decision Table), S15 (Rewriter), S17 (RTM),
   S31 (Test-First Case), S37 (W5HH + Random Question Draw), S39 (FP Calc), S41 (PERT), S43 (Exposure)
============================================================================ */
export function CalculatorWorksheetEngine({
  sessionNumber,
  onUnlockGate,
  onMistake,
}: { sessionNumber: number; onUnlockGate?: () => void } & EngineMistakeHandler) {
  // S15 Measurable rewriter
  const [rewritten, setRewritten] = useState("The page shall load cleanly for students quickly.");
  const hasNumberMetric = /\d+/.test(rewritten) && /(ms|sec|s|%|users|mb)/i.test(rewritten);

  // S13 Decision Table 3 conditions (2^3 = 8 combinations)
  const [checkedCombos, setCheckedCombos] = useState<string[]>(["TTT", "TTF"]);

  // S39 Function Point Calculator
  const [ei, setEi] = useState(4);
  const [eo, setEo] = useState(3);
  const [ilf, setIlf] = useState(2);
  const [fpAnswer, setFpAnswer] = useState("");
  const trueUfp = ei * 4 + eo * 5 + ilf * 10;

  // S41 PERT Calculator
  const [pertGuess, setPertGuess] = useState("");
  // O=2, M=5, P=14 => (2 + 20 + 14)/6 = 6

  // S37 W5HH Random Question
  const hotSeatQuestions = [
    "Why is this software needed right now instead of existing spreadsheets?",
    "Who fixes production outages if our lead developer graduates mid-project?",
    "How much server budget is approved per semester?",
    "What happens when 300 students click Submit at the exact same minute?",
  ];
  const [hotQ, setHotQ] = useState(hotSeatQuestions[0]);

  // S31 Test-First Case
  const [testInput, setTestInput] = useState("");
  const [testExpected, setTestExpected] = useState("");

  return (
    <div className="rounded-3xl border border-teal-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-sm font-bold text-teal-900">
          Engine H · Formula Calculator &amp; Worksheet
        </span>
        <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
          {sessionNumber === 12 && "Campus Safari Task-Analysis Field Worksheet"}
          {sessionNumber === 13 && "Rule Detective · Complete All 2³ = 8 Decision Rules"}
          {sessionNumber === 15 && "Vague-to-Measurable NFR Rewriter (Requires Number + Unit!)"}
          {sessionNumber === 17 && "Requirements Traceability Matrix (RTM) Worksheet"}
          {sessionNumber === 31 && "Test-First Bounty Gate (Write Expected Test Case First!)"}
          {sessionNumber === 37 && "W5HH Project Charter + Random Stakeholder Hot-Seat"}
          {sessionNumber === 39 && "Function Point (FP) Formula Worksheet"}
          {sessionNumber === 41 && "PERT Three-Point Estimate Formula Check"}
          {sessionNumber === 43 && "Risk Exposure Calculator (Probability × Impact)"}
        </h3>
      </div>

      {/* S15 MEASURABLE REWRITER */}
      {sessionNumber === 15 && (
        <div className="space-y-3">
          <input value={rewritten} onChange={(e) => setRewritten(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-medium" />
          <div className={`rounded-xl p-4 text-base font-bold ${hasNumberMetric ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900"}`}>
            {hasNumberMetric ? "✓ Measurable! Contains numeric threshold & verifiable unit." : "✗ Still Vague! Add a concrete number & unit (e.g., '< 500 ms for 1000 users')."}
          </div>
        </div>
      )}

      {/* S13 2^3 DECISION TABLE TRACKER */}
      {sessionNumber === 13 && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
            {["TTT", "TTF", "TFT", "TFF", "FTT", "FTF", "FFT", "FFF"].map((c) => {
              const on = checkedCombos.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCheckedCombos((p) => (on ? p.filter((x) => x !== c) : [...p, c]))}
                  className={`rounded-xl border-2 py-3 text-base font-mono font-bold ${on ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-rose-300 bg-rose-50 text-rose-800"}`}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <p className="text-base font-bold text-slate-800">
            Covered: {checkedCombos.length} / 8 Combinations ({8 - checkedCombos.length === 0 ? "Complete 2³ Table ✓" : `${8 - checkedCombos.length} uncovered edge-case rules!`})
          </p>
        </div>
      )}

      {/* S39 FUNCTION POINT AUTO-CHECK */}
      {sessionNumber === 39 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3 text-base font-bold">
            <label className="rounded-xl bg-slate-50 p-4">External Inputs (×4): {ei}<input type="range" min={1} max={10} value={ei} onChange={(e) => setEi(Number(e.target.value))} className="mt-2 w-full" /></label>
            <label className="rounded-xl bg-slate-50 p-4">External Outputs (×5): {eo}<input type="range" min={1} max={10} value={eo} onChange={(e) => setEo(Number(e.target.value))} className="mt-2 w-full" /></label>
            <label className="rounded-xl bg-slate-50 p-4">Internal DB Tables (×10): {ilf}<input type="range" min={1} max={10} value={ilf} onChange={(e) => setIlf(Number(e.target.value))} className="mt-2 w-full" /></label>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input value={fpAnswer} onChange={(e) => setFpAnswer(e.target.value)} placeholder="Compute UFP = (EI×4)+(EO×5)+(ILF×10)..." className="w-72 rounded-xl border border-slate-300 px-4 py-2.5 text-base font-bold" />
            <button
              type="button"
              onClick={() => {
                if (Number(fpAnswer) !== trueUfp) {
                  onMistake({ engine: "Engine H · FP Calc", prompt: `UFP for EI=${ei}, EO=${eo}, ILF=${ilf}`, picked: fpAnswer || "blank", expected: String(trueUfp), reason: `Multiply EI×4 (${ei * 4}) + EO×5 (${eo * 5}) + ILF×10 (${ilf * 10}).` });
                }
              }}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-base font-bold text-white"
            >
              Auto-Check ({Number(fpAnswer) === trueUfp ? "Exact ✓" : "Verify UFP"})
            </button>
          </div>
        </div>
      )}

      {/* S41 PERT WORKSHEET */}
      {sessionNumber === 41 && (
        <div className="space-y-3">
          <p className="text-base font-bold text-slate-800">Given Optimistic O = 2 days, Most Likely M = 5 days, Pessimistic P = 14 days — compute PERT Expected Duration te = (O + 4M + P) / 6:</p>
          <div className="flex gap-3">
            <input value={pertGuess} onChange={(e) => setPertGuess(e.target.value)} placeholder="Enter te in days..." className="w-48 rounded-xl border border-slate-300 px-4 py-2.5 text-base font-bold" />
            <button
              type="button"
              onClick={() => {
                if (Number(pertGuess) !== 6) {
                  onMistake({ engine: "Engine H · PERT", prompt: "PERT (2 + 4*5 + 14)/6", picked: pertGuess || "blank", expected: "6", reason: "(2 + 20 + 14) / 6 = 36 / 6 = 6 days." });
                }
              }}
              className="rounded-xl bg-teal-600 px-5 py-2.5 text-base font-bold text-white"
            >
              {Number(pertGuess) === 6 ? "Correct: 6 Days ✓" : "Check Formula"}
            </button>
          </div>
        </div>
      )}

      {/* S37 W5HH + RANDOM QUESTION DRAW */}
      {sessionNumber === 37 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-indigo-50 p-4">
            <div className="text-base font-bold text-indigo-950">Hot-Seat Draw: &quot;{hotQ}&quot;</div>
            <button
              type="button"
              onClick={() => setHotQ(hotSeatQuestions[Math.floor(Math.random() * hotSeatQuestions.length)])}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white"
            >
              <Shuffle className="h-4 w-4" /> Draw Random Q
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm font-semibold">
            {["Why?", "What?", "When?", "Who?", "Where?", "How (Tech)?", "How Much?"].map((w) => (
              <input key={w} className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-base" placeholder={`${w} Answer...`} />
            ))}
          </div>
        </div>
      )}

      {/* S31 TEST-FIRST GATE */}
      {sessionNumber === 31 && (
        <div className="flex flex-wrap gap-3">
          <input value={testInput} onChange={(e) => setTestInput(e.target.value)} placeholder="Test Input (e.g. age = 18)" className="w-56 rounded-xl border px-3.5 py-2.5 text-base" />
          <input value={testExpected} onChange={(e) => setTestExpected(e.target.value)} placeholder="Expected Output (e.g. Accepted)" className="flex-1 rounded-xl border px-3.5 py-2.5 text-base" />
          <button
            type="button"
            disabled={testInput.trim().length < 1 || testExpected.trim().length < 2}
            onClick={() => onUnlockGate?.()}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-base font-bold text-white disabled:opacity-40"
          >
            Lock Test Case First → Unlock Bounty ✓
          </button>
        </div>
      )}

      {/* S12 / S17 / S43 GENERAL WORKSHEET */}
      {(sessionNumber === 12 || sessionNumber === 17 || sessionNumber === 43) && (
        <div className="grid gap-3 sm:grid-cols-3 text-base">
          <input className="rounded-xl border border-slate-300 px-4 py-2.5" placeholder={sessionNumber === 12 ? "Campus Location Observed" : sessionNumber === 17 ? "REQ-ID (e.g. REQ-01)" : "Risk Title"} />
          <input className="rounded-xl border border-slate-300 px-4 py-2.5" placeholder={sessionNumber === 12 ? "Friction / Bottleneck Found" : sessionNumber === 17 ? "Linked Design Module" : "Prob (1-5) × Impact (1-5)"} />
          <input className="rounded-xl border border-slate-300 px-4 py-2.5" placeholder={sessionNumber === 12 ? "Photo / Sketch Link" : sessionNumber === 17 ? "Test Case ID (TC-01)" : "Mitigation Trigger"} />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   ENGINE I: ESCAPE ROOM (Sequential Padlocks)
   Used in S5 (Umbrella Locks), S23 (STRIDE Locks), S41 (Critical Path Clues)
============================================================================ */
export function EscapeRoomEngine({
  sessionNumber,
  onMistake,
}: { sessionNumber: number } & EngineMistakeHandler) {
  const [stage, setStage] = useState(0);
  const locks =
    sessionNumber === 23
      ? [
          { clue: "STRIDE Lock 1: Attacker logs in as Admin using `' OR '1'='1`.", opts: ["Parameterization + Spoofing Fix", "Add more HTML colors"], ans: "Parameterization + Spoofing Fix" },
          { clue: "STRIDE Lock 2: Attacker reads plaintext passwords in leaked DB dump.", opts: ["Bcrypt Hashing (Information Disclosure Fix)", "Disable HTTPS"], ans: "Bcrypt Hashing (Information Disclosure Fix)" },
        ]
      : sessionNumber === 41
        ? [
            { clue: "CPM Lock 1: Task A takes 3d (ES=0). What is EF?", opts: ["3", "6"], ans: "3" },
            { clue: "CPM Lock 2: Path 1 = 12d, Path 2 = 9d. Which Float is ZERO?", opts: ["Path 1 (Critical)", "Path 2"], ans: "Path 1 (Critical)" },
          ]
        : [
            { clue: "Lock 1: Two programmers overwrote each other's files overnight.", opts: ["SCM / Git Version Control", "Change Font Size"], ans: "SCM / Git Version Control" },
            { clue: "Lock 2: Zero code reviews ran before production release crashed.", opts: ["SQA & Formal Reviews", "Delete Tests"], ans: "SQA & Formal Reviews" },
            { clue: "Lock 3: Unchecked scope creep tripled deadline without approval.", opts: ["Project Tracking & Control", "Skip Meetings"], ans: "Project Tracking & Control" },
          ];

  const cur = locks[stage];

  return (
    <div className="rounded-3xl border border-orange-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-900">
          Engine I · Escape Room ({Math.min(stage + 1, locks.length)} / {locks.length} Locks)
        </span>
      </div>
      <AnimatePresence mode="wait">
        {stage >= locks.length ? (
          <motion.div
            key="escaped"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 16 }}
            className="rounded-2xl bg-emerald-600 p-8 text-center text-2xl font-extrabold text-white shadow-lg"
          >
            🎉 ESCAPED! All {locks.length} Project Locks Cracked!
          </motion.div>
        ) : (
          <motion.div
            key={stage}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 rounded-2xl border-2 border-orange-200 bg-orange-50/60 p-6"
          >
            <div className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <Lock className="h-6 w-6 text-orange-600" /> {cur.clue}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {cur.opts.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => {
                    if (o === cur.ans) setStage((s) => s + 1);
                    else {
                      onMistake({ engine: "Engine I · Escape Room", prompt: cur.clue, picked: o, expected: cur.ans, reason: `Correct tool to unlock: ${cur.ans}` });
                    }
                  }}
                  className="rounded-xl border-2 border-orange-300 bg-white p-4 text-left text-base font-bold hover:border-emerald-500 transition"
                >
                  {o}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
   ENGINE J: PEER-REVIEW GALLERY (DB Backed + Rubric Scorer + Comments)
   Used in S18 (SRS Café), S27 (Sequence Gallery), S30 (README Stranger Log), S44 (ISO Audit), S45 (Judges Panel)
============================================================================ */
export function PeerReviewGalleryEngine({ sessionId, sessionNumber }: { sessionId: string; sessionNumber: number }) {
  const [items, setItems] = useState<BoardEntry[]>([]);
  const [title, setTitle] = useState("");
  const [linkOrNote, setLinkOrNote] = useState("");
  const [rubricScore, setRubricScore] = useState(4);

  async function loadGallery() {
    const res = await fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=PEER_GALLERY`);
    if (res.ok) setItems((await res.json()).entries ?? []);
  }

  useEffect(() => {
    loadGallery();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  async function publishWork() {
    if (title.trim().length < 2) return;
    const { postSharedEntryAction } = await import("@/actions/activity-live");
    await postSharedEntryAction({
      sessionId,
      kind: "PEER_GALLERY",
      title: title.trim(),
      payload: { note: linkOrNote.trim(), rubric: rubricScore },
    });
    setTitle("");
    setLinkOrNote("");
    loadGallery();
  }

  return (
    <div className="rounded-3xl border border-cyan-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-100 px-3 py-1 text-sm font-bold text-cyan-900">
          Engine J · Peer-Review Gallery &amp; Rubric Scorer
        </span>
        <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
          {sessionNumber === 30 ? "README Stranger-Test Review Gallery" : sessionNumber === 45 ? "Capstone Judges Panel Scoring" : "Share & Score Peer Diagrams / Audits"}
        </h3>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Submission / Team Title *" className="rounded-xl border border-slate-300 px-4 py-2.5 text-base" />
        <input value={linkOrNote} onChange={(e) => setLinkOrNote(e.target.value)} placeholder="Review comment or link (Draw.io / GitHub)..." className="md:col-span-2 rounded-xl border border-slate-300 px-4 py-2.5 text-base" />
        <button type="button" onClick={publishWork} className="rounded-xl bg-cyan-700 px-4 py-2.5 text-base font-bold text-white hover:bg-cyan-800">
          Post with {rubricScore}/5 Rubric
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
        <span>Rubric Score:</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" onClick={() => setRubricScore(n)} className={`rounded-lg px-3 py-1 ${rubricScore === n ? "bg-amber-400 text-slate-950 font-extrabold" : "bg-slate-100"}`}>{n}★</button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <div key={it.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
            <div className="flex items-center justify-between text-base font-bold text-slate-900">
              <span>{it.title}</span>
              <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-sm text-amber-900">{String(it.payload?.rubric ?? 5)}★</span>
            </div>
            <p className="text-sm text-slate-600 break-words">{String(it.payload?.note ?? "")}</p>
            <div className="text-xs font-semibold text-slate-500">By {it.student?.name ?? "Student"} · Votes: {it.votes}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   ENGINE K: REALTIME VOTE, AUCTION, PITCH WALL OR POKER (DB Synced!)
   Used in S1 (Pitch Wall), S2 (Court Jury), S8 (Agile or Not), S14 (100-Coin Auction),
   S36 (Bug Triage), S39 (Planning Poker), S43 (Risk Poker 5x5 Heatmap)
============================================================================ */
export function RealtimeVoteAuctionPokerEngine({ sessionId, sessionNumber }: { sessionId: string; sessionNumber: number }) {
  const [entries, setEntries] = useState<BoardEntry[]>([]);
  const [pitchText, setPitchText] = useState("");
  const [coins, setCoins] = useState<Record<string, number>>({
    "UPI Fee Receipt": 40,
    "Exam Hall Ticket": 30,
    "QR Attendance": 20,
    "Dark Mode": 10,
  });
  const [pokerPick, setPokerPick] = useState<string>("5");
  const [riskP, setRiskP] = useState(4);
  const [riskI, setRiskI] = useState(4);
  const [courtVote, setCourtVote] = useState<string>("");

  const kind = `ENGINE_K_S${sessionNumber}`;

  async function refresh() {
    if (typeof document !== "undefined" && document.hidden) return;
    const res = await fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=${kind}`);
    if (res.ok) setEntries((await res.json()).entries ?? []);
  }

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 12000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, kind]);

  async function postBoard(title: string, payload: Record<string, unknown> = {}) {
    const { postSharedEntryAction } = await import("@/actions/activity-live");
    await postSharedEntryAction({ sessionId, kind, title, payload });
    refresh();
  }

  async function upvote(entryId: string) {
    const { upvoteSharedEntryAction } = await import("@/actions/activity-live");
    await upvoteSharedEntryAction({ entryId });
    refresh();
  }

  const totalCoins = Object.values(coins).reduce((a, b) => a + b, 0);

  return (
    <div className="rounded-3xl border border-purple-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-sm font-bold text-purple-900">
          Engine K · Live Classroom Board
        </span>
        <h3 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900">
          {sessionNumber === 1 && "Mini-Project Idea Pitch Wall (Live Upvotes)"}
          {sessionNumber === 2 && "Crisis Court · Cast Jury Verdict"}
          {sessionNumber === 8 && "\"Agile or Not?\" Classroom Debate Wall"}
          {sessionNumber === 14 && "100-Coin Requirement Auction vs. MoSCoW"}
          {sessionNumber === 36 && "Bug Triage Matrix · Severity × Priority"}
          {sessionNumber === 39 && "Planning Poker (Fibonacci Card Vote)"}
          {sessionNumber === 43 && "Risk Poker · Live 5×5 Probability × Impact Heatmap"}
        </h3>
      </div>

      {/* S1 / S8 PITCH & OPINION WALL */}
      {(sessionNumber === 1 || sessionNumber === 8) && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={pitchText}
              onChange={(e) => setPitchText(e.target.value)}
              placeholder={sessionNumber === 1 ? "Pitch your mini-project idea (e.g. Hostel Mess Token App)..." : "Post a scenario and whether it's Truly Agile or Fake Agile..."}
              className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-base"
            />
            <button
              type="button"
              onClick={() => { if (pitchText.trim().length >= 3) { postBoard(pitchText.trim()); setPitchText(""); } }}
              className="rounded-xl bg-purple-600 px-6 py-3 text-base font-bold text-white hover:bg-purple-700"
            >
              Post to Wall ↑
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <div className="text-base font-bold text-slate-900">{e.title}</div>
                  <div className="text-xs font-semibold text-slate-500">{e.student?.name ?? "Classmate"}</div>
                </div>
                <button type="button" onClick={() => upvote(e.id)} className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-purple-200 px-3.5 py-2 text-sm font-bold text-purple-800 hover:bg-purple-50">
                  <ThumbsUp className="h-4 w-4" /> {e.votes}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* S2 CRISIS COURT JURY */}
      {sessionNumber === 2 && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            {["Process & Missing QA Guilty", "Individual Programmer Guilty", "Management Schedule Pressure Guilty"].map((v) => (
              <button key={v} type="button" onClick={() => { setCourtVote(v); postBoard(v); }} className={`rounded-2xl border-2 px-5 py-3 text-base font-bold ${courtVote === v ? "border-indigo-600 bg-indigo-50 text-indigo-950" : "border-slate-200"}`}>
                <Gavel className="inline h-4 w-4 mr-2" />{v}
              </button>
            ))}
          </div>
          <div className="text-sm font-bold text-slate-600">Total Jury Votes Cast: {entries.length}</div>
        </div>
      )}

      {/* S14 100-COIN REQUIREMENT AUCTION */}
      {sessionNumber === 14 && (
        <div className="space-y-4">
          <div className={`rounded-2xl p-4 text-lg font-extrabold ${totalCoins <= 100 ? "bg-indigo-50 text-indigo-950" : "bg-rose-100 text-rose-900"}`}>
            Coins Allocated: {totalCoins} / 100
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {Object.entries(coins).map(([feat, amt]) => (
              <div key={feat} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                <div className="flex justify-between text-base font-bold">
                  <span>{feat}</span>
                  <span className="text-indigo-700">{amt} coins · {amt >= 35 ? "MoSCoW: MUST" : amt >= 20 ? "SHOULD" : "COULD / WON'T"}</span>
                </div>
                <input type="range" min={0} max={100} step={5} value={amt} onChange={(e) => setCoins((c) => ({ ...c, [feat]: Number(e.target.value) }))} className="w-full accent-purple-600" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* S39 PLANNING POKER */}
      {sessionNumber === 39 && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            {["1", "2", "3", "5", "8", "13", "21"].map((n) => (
              <motion.button
                key={n}
                type="button"
                whileHover={{ y: -6, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                animate={{ scale: pokerPick === n ? 1.12 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                onClick={() => { setPokerPick(n); postBoard(`Estimate: ${n} pts`); }}
                className={`h-24 w-20 rounded-2xl border-2 text-2xl font-extrabold shadow-sm ${pokerPick === n ? "border-purple-600 bg-purple-600 text-white shadow-lg" : "border-slate-300 bg-slate-50 text-slate-800 hover:border-purple-400"}`}
              >
                {n}
              </motion.button>
            ))}
          </div>
          <div className="text-sm font-bold text-slate-600">Class Estimates Posted: {entries.map((e) => `${e.student?.name?.split(" ")[0] ?? "User"} (${e.title?.replace("Estimate: ", "")})`).join(" · ")}</div>
        </div>
      )}

      {/* S43 RISK POKER 5x5 HEATMAP */}
      {(sessionNumber === 43 || sessionNumber === 36) && (
        <div className="space-y-4">
          <div className="text-lg font-extrabold text-slate-900">
            Selected Cell: {riskP} × {riskI} = Exposure {riskP * riskI}/25 ({riskP * riskI >= 15 ? "CRITICAL" : riskP * riskI >= 8 ? "MEDIUM" : "LOW"})
          </div>
          <div className="grid grid-cols-5 gap-2">
            {[5, 4, 3, 2, 1].map((p) =>
              [1, 2, 3, 4, 5].map((i) => {
                const v = p * i;
                const active = p === riskP && i === riskI;
                return (
                  <button
                    key={`${p}-${i}`}
                    type="button"
                    onClick={() => { setRiskP(p); setRiskI(i); postBoard(`P=${p} I=${i} (${v})`); }}
                    className={`rounded-xl py-3.5 text-base font-extrabold ${v >= 15 ? "bg-rose-500 text-white" : v >= 8 ? "bg-amber-400 text-slate-900" : "bg-emerald-200 text-emerald-950"} ${active ? "ring-4 ring-indigo-700" : ""}`}
                  >
                    {v}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
