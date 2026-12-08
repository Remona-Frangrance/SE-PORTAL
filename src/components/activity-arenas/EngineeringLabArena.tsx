"use client";

import { useState } from "react";
import {
  Bug,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Smartphone,
  Monitor,
  Tablet,
  Calculator,
  GitBranch,
  Flame,
  Eye,
  Wrench,
  Activity,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* S13: Decision Table 2^3 Truth Builder + Swap-and-Break Edge Tester         */
/* -------------------------------------------------------------------------- */
function DecisionTableLab() {
  const [coupon, setCoupon] = useState(true);
  const [student, setStudent] = useState(true);
  const [min500, setMin500] = useState(false);

  const outcome =
    coupon && student && min500
      ? "25% Super Student Discount Applied!"
      : coupon && min500
      ? "15% Coupon Discount Applied"
      : student && min500
      ? "10% Campus ID Discount Applied"
      : "0% Discount (Condition Not Met)";

  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Decision Table Lab (2³ = 8 Rule Explorer)
        </h4>
        <p className="text-xs text-slate-500">
          Toggle the 3 boolean inputs below to see how exact rule combinations eliminate ambiguous &quot;if-else&quot; bugs.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <button type="button" onClick={() => setCoupon((c) => !c)} className={`rounded-xl border p-3 text-xs font-bold ${coupon ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "bg-white text-slate-600"}`}>
          C1: Valid Coupon? {coupon ? "YES (T)" : "NO (F)"}
        </button>
        <button type="button" onClick={() => setStudent((s) => !s)} className={`rounded-xl border p-3 text-xs font-bold ${student ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "bg-white text-slate-600"}`}>
          C2: Student ID? {student ? "YES (T)" : "NO (F)"}
        </button>
        <button type="button" onClick={() => setMin500((m) => !m)} className={`rounded-xl border p-3 text-xs font-bold ${min500 ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "bg-white text-slate-600"}`}>
          C3: Order ≥ ₹500? {min500 ? "YES (T)" : "NO (F)"}
        </button>
      </div>
      <div className="rounded-xl bg-indigo-950 p-3 text-xs font-bold text-sky-300">
        Rule Result → {outcome}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S16, S17, S29, S30: Red-Pen Defect Hunt (SRS / Code / README / Inspection) */
/* -------------------------------------------------------------------------- */
const DEFECT_HUNTS: Record<number, { title: string; subtitle: string; lines: { text: string; flaw: string | null }[] }> = {
  16: {
    title: "IEEE 830 SRS Red-Pen Inspector",
    subtitle: "Click ONLY the ambiguous / untestable / incomplete sentences in this draft SRS!",
    lines: [
      { text: "REQ-1: The system shall load all student dashboards fast and reliably.", flaw: "Ambiguous! 'Fast' & 'reliably' have no numbers — rewrite as <= 500ms P95." },
      { text: "REQ-2: Only authenticated faculty emails may upload unit PDFs <= 50MB.", flaw: null },
      { text: "REQ-3: The portal should support nice colors, etc., as decided later.", flaw: "Incomplete ('etc.', 'decided later') — violates IEEE 830 Completeness!" },
      { text: "REQ-4: Every doubt reply shall dispatch a database timestamped status update.", flaw: null },
    ],
  },
  17: {
    title: "Fagan Formal Inspection Defect Hunt",
    subtitle: "Spot all seeded defects before sign-off (Moderator + Author + Inspector).",
    lines: [
      { text: "FR-1: Password must be strong.", flaw: "Untestable! Needs exact min 8 chars + uppercase + digit." },
      { text: "FR-2: Session auto-expires after 30 minutes of inactivity.", flaw: null },
      { text: "FR-3: Refund button sends money back immediately sometimes.", flaw: "Ambiguous ('sometimes') + inconsistent retry rule!" },
    ],
  },
  29: {
    title: "Clean Code Refactoring Scanner",
    subtitle: "Click smelly lines (Magic Numbers, Tight Coupling, Bad Naming) to refactor them!",
    lines: [
      { text: "function d(x: number) { return x * 0.18 + 42; }", flaw: "Magic numbers (0.18, 42) + cryptic name 'd(x)' -> use TAX_RATE & BASE_FEE!" },
      { text: "const isVerifiedFaculty = user.role === 'FACULTY' && user.active;", flaw: null },
      { text: "if (a == 1) { /* 80 lines copy-pasted from login */ }", flaw: "Duplicated logic & weak '==' -> extract shared helper!" },
    ],
  },
  30: {
    title: "Stranger-Test README & Pair Coding Audit",
    subtitle: "Check which onboarding lines fail the 5-minute Stranger Run Test.",
    lines: [
      { text: "1. Just run the secret script my friend sent on WhatsApp.", flaw: "Fails Reproducibility! Missing exact npm/prisma commands & .env.example." },
      { text: "2. Copy .env.example -> .env and run `npx prisma db push`.", flaw: null },
      { text: "3. Database dumps are stored somewhere on C:\\temp.", flaw: "Hardcoded local path breaks every teammate's laptop!" },
    ],
  },
};

function RedPenHuntLab({ sessionNumber }: { sessionNumber: number }) {
  const hunt = DEFECT_HUNTS[sessionNumber] ?? DEFECT_HUNTS[16];
  const [clicked, setClicked] = useState<Record<number, boolean>>({});
  const totalFlaws = hunt.lines.filter((l) => l.flaw).length;
  const foundFlaws = hunt.lines.filter((l, i) => l.flaw && clicked[i]).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">{hunt.title}</h4>
          <p className="text-xs text-slate-500">{hunt.subtitle}</p>
        </div>
        <span className="rounded-lg bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
          Found: {foundFlaws} / {totalFlaws} Defects
        </span>
      </div>
      <div className="space-y-2">
        {hunt.lines.map((line, i) => {
          const hit = !!clicked[i];
          return (
            <button
              key={i}
              type="button"
              onClick={() => setClicked((p) => ({ ...p, [i]: true }))}
              className={`block w-full rounded-xl border p-3 text-left text-xs transition ${
                !hit
                  ? "border-slate-200 bg-white hover:border-indigo-300"
                  : line.flaw
                  ? "border-rose-400 bg-rose-50"
                  : "border-emerald-400 bg-emerald-50"
              }`}
            >
              <div className="font-mono font-semibold text-slate-800">{line.text}</div>
              {hit && (
                <div className={`mt-1.5 font-semibold ${line.flaw ? "text-rose-700" : "text-emerald-700"}`}>
                  {line.flaw ? `✗ Defect Caught: ${line.flaw}` : "✓ Clean & Valid!"}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S18: Interactive ER M:N Junction Table Resolver                            */
/* -------------------------------------------------------------------------- */
function ErJunctionLab() {
  const [resolved, setResolved] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Interactive ER Modeling · Resolve M:N Relationship with Junction Table
          </h4>
          <p className="text-xs text-slate-500">Many Students enroll in Many Courses — click to split into 3NF relational tables!</p>
        </div>
        <button
          type="button"
          onClick={() => setResolved((r) => !r)}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          {resolved ? "Show Unnormalized M:N" : "Resolve M:N → Add Junction Table"}
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-5 text-xs font-bold">
        <div className="rounded-xl border-2 border-indigo-500 bg-indigo-50 px-4 py-3 text-indigo-900">
          Student (PK: id)
        </div>
        <span className="text-slate-500">{resolved ? "1 ──► *" : "M ◄──► N"}</span>
        {resolved && (
          <>
            <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50 px-4 py-3 text-emerald-900 shadow-sm">
              Enrollment (FK: studentId, FK: courseId, grade)
            </div>
            <span className="text-slate-500">* ◄── 1</span>
          </>
        )}
        <div className="rounded-xl border-2 border-indigo-500 bg-indigo-50 px-4 py-3 text-indigo-900">
          Course (PK: id)
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S19: Black-Box Modularity Splitter                                         */
/* -------------------------------------------------------------------------- */
function BlackBoxModularityLab() {
  const [split, setSplit] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Black-Box Abstraction & Modularity Splitter</h4>
          <p className="text-xs text-slate-500">Compare a tangled 1,000-line monolith vs clean Information-Hiding modules.</p>
        </div>
        <button
          type="button"
          onClick={() => setSplit((s) => !s)}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white"
        >
          {split ? "Merge Back to Monolith" : "Decompose into Black-Box Modules"}
        </button>
      </div>
      {!split ? (
        <div className="rounded-xl border-2 border-rose-400 bg-rose-50 p-5 text-center text-xs font-bold text-rose-800">
          ⚠ MonolithGodFile.ts (Global variables mutated everywhere — changing tax breaks login!)
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
          {["AuthBox (hides JWT)", "BillingBox (hides Tax)", "DbBox (hides SQL)"].map((m) => (
            <div key={m} className="rounded-xl border-2 border-emerald-500 bg-emerald-50 p-4 text-center font-bold text-emerald-900">
              {m}
              <div className="mt-1 text-[10px] font-normal">Clean Public Interface Only ✓</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S22: Worst-UI Interactive Flaw Catcher & Makeover                          */
/* -------------------------------------------------------------------------- */
function WorstUiMakeoverLab() {
  const [fixed, setFixed] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Nielsen&apos;s 10 Heuristics · Worst-UI Makeover</h4>
          <p className="text-xs text-slate-500">Inspect the awful form below, then apply Jakob Nielsen&apos;s golden UI heuristics!</p>
        </div>
        <button
          type="button"
          onClick={() => setFixed((f) => !f)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white"
        >
          <Wrench className="h-3.5 w-3.5" />
          {fixed ? "Revert to Broken UI" : "Apply Clean Heuristic Fix"}
        </button>
      </div>
      {!fixed ? (
        <div className="rounded-xl border-4 border-dashed border-lime-400 bg-yellow-200 p-4 text-xs text-pink-700">
          <div className="font-bold">CLICK HERE FAST OR LOSE DATA!!! Error 0x99481</div>
          <div className="mt-2 flex gap-2">
            <button type="button" className="bg-red-500 px-3 py-1 text-white">SAVE (actually deletes!)</button>
            <button type="button" className="bg-green-300 px-3 py-1 text-yellow-100">Next??</button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-300 bg-white p-4 text-xs shadow-sm">
          <div className="font-bold text-slate-900">Confirm Deletion? (Undo available for 10s)</div>
          <p className="mt-1 text-slate-600">Clear plain-English error prevention, strong contrast & predictable layout ✓</p>
          <div className="mt-2 flex gap-2">
            <button type="button" className="rounded-lg bg-slate-100 px-3 py-1.5 font-semibold text-slate-700">Cancel</button>
            <button type="button" className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white">Save Changes</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S24, S25, S28: Interactive UML Builders (Use-Case / Class / CRC)           */
/* -------------------------------------------------------------------------- */
function UmlInteractiveLab({ sessionNumber }: { sessionNumber: number }) {
  const [mode, setMode] = useState<"include" | "extend" | "comp" | "agg">(
    sessionNumber === 25 ? "comp" : "include"
  );

  if (sessionNumber === 28) {
    return (
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-slate-900">Interactive CRC Card · Class-Responsibility-Collaborator</h4>
        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-indigo-200 bg-white p-3">
            <div className="border-b pb-1 font-bold text-indigo-800">Class: Student</div>
            <ul className="mt-2 list-disc pl-4 text-slate-700">
              <li>Submit Activity Evidence</li>
              <li>Post Faculty Doubt</li>
            </ul>
            <div className="mt-2 border-t pt-1 font-semibold text-slate-500">Collaborators: Session, Doubt</div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-white p-3">
            <div className="border-b pb-1 font-bold text-emerald-800">Class: SessionPlan</div>
            <ul className="mt-2 list-disc pl-4 text-slate-700">
              <li>Validate POE Lock State</li>
              <li>Serve Unit PPT/PDFs</li>
            </ul>
            <div className="mt-2 border-t pt-1 font-semibold text-slate-500">Collaborators: Material, Log</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-white p-3">
            <div className="border-b pb-1 font-bold text-amber-800">Class: Faculty</div>
            <ul className="mt-2 list-disc pl-4 text-slate-700">
              <li>Resolve Doubt Thread</li>
              <li>Verify Student POE Log</li>
            </ul>
            <div className="mt-2 border-t pt-1 font-semibold text-slate-500">Collaborators: Student, Unit</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-900">
          {sessionNumber === 25 ? "UML Class Relationships · Composition ◆ vs Aggregation ◇" : "UML Use-Case · «include» vs «extend» Switcher"}
        </h4>
        <div className="flex gap-1.5">
          {sessionNumber === 25 ? (
            <>
              <button type="button" onClick={() => setMode("comp")} className={`rounded-lg px-2.5 py-1 text-xs font-bold ${mode === "comp" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
                Composition (◆ Strong)
              </button>
              <button type="button" onClick={() => setMode("agg")} className={`rounded-lg px-2.5 py-1 text-xs font-bold ${mode === "agg" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
                Aggregation (◇ Weak)
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => setMode("include")} className={`rounded-lg px-2.5 py-1 text-xs font-bold ${mode === "include" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
                «include» (Mandatory)
              </button>
              <button type="button" onClick={() => setMode("extend")} className={`rounded-lg px-2.5 py-1 text-xs font-bold ${mode === "extend" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
                «extend» (Optional)
              </button>
            </>
          )}
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-semibold text-slate-800">
        {mode === "include" && "Checkout ── «include» ──► Verify OTP (Runs 100% of the time!)"}
        {mode === "extend" && "Apply Promo Code ── «extend» ──► Checkout (Runs ONLY if user clicks 'Have Coupon?')"}
        {mode === "comp" && "Order ◆──── OrderLineItem (Delete Order -> LineItems DIE with it!)"}
        {mode === "agg" && "Department ◇──── Professor (Delete Dept -> Professor still EXISTS!)"}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S31: LIVE Buggy Age Form [18..60] Bug Bounty Hunt!                         */
/* -------------------------------------------------------------------------- */
function BuggyAgeBountyLab() {
  const [ageInput, setAgeInput] = useState("18");
  const [caught, setCaught] = useState<string[]>([]);
  const [resultMsg, setResultMsg] = useState<string>("Enter an edge-case age and click Test Submit!");

  const runTest = () => {
    const trimmed = ageInput.trim();
    const num = Number(trimmed);
    const addBug = (id: string, msg: string) => {
      setResultMsg(msg);
      setCaught((c) => (c.includes(id) ? c : [...c, id]));
    };

    if (!trimmed || Number.isNaN(num)) {
      addBug("nan", "🐛 BUG #4 CAUGHT! Accepted blank/non-numeric text without input validation!");
      return;
    }
    if (num === 18) {
      addBug("bva18", "🐛 BUG #1 CAUGHT (Boundary BVA)! Used `age > 18` instead of `>= 18` — falsely rejected valid age 18!");
      return;
    }
    if (num === 61) {
      addBug("bva61", "🐛 BUG #2 CAUGHT (Upper Bound)! Forgot upper limit `<= 60` — silently accepted age 61!");
      return;
    }
    if (num < 0) {
      addBug("neg", "🐛 BUG #3 CAUGHT (Invalid ECP)! Allowed negative age `" + num + "` cleanly!");
      return;
    }
    if (num >= 19 && num <= 60) {
      setResultMsg(`✓ Output: Accepted valid age ${num}. Hint: Try boundary values 18, 61, -5, or "abc"!`);
      return;
    }
    setResultMsg(`Output: Rejected age ${num}. Hint: Check exact boundary 18 and 61!`);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            LIVE Bug Bounty Hunt · Age Eligibility Form [Valid: 18–60]
          </h4>
          <p className="text-xs text-slate-500">
            Use Boundary Value Analysis (17, 18, 60, 61) & Equivalence Partitioning (-5, &quot;abc&quot;) to catch all 4 seeded bugs!
          </p>
        </div>
        <span className="rounded-lg bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          Trophies: {caught.length} / 4 Bugs Caught
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-4">
        <input
          value={ageInput}
          onChange={(e) => setAgeInput(e.target.value)}
          className="w-32 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold"
          placeholder="Age..."
        />
        <button
          type="button"
          onClick={runTest}
          className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          Test Input
        </button>
        {[18, 61, -5, "abc"].map((preset) => (
          <button
            key={String(preset)}
            type="button"
            onClick={() => setAgeInput(String(preset))}
            className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono text-slate-700 hover:bg-indigo-50"
          >
            Try {String(preset)}
          </button>
        ))}
      </div>

      <div className={`rounded-xl p-3 text-xs font-bold ${caught.length > 0 && resultMsg.includes("BUG") ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-800"}`}>
        {resultMsg}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S32: White-Box Control Flow Graph & Cyclomatic Complexity V(G)             */
/* -------------------------------------------------------------------------- */
function WhiteBoxCfgLab() {
  const [val, setVal] = useState(50);
  const path = val > 80 ? "Path A (True -> Discount 20%)" : val >= 40 ? "Path B (Else-If -> Discount 10%)" : "Path C (Else -> Standard Price)";

  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-bold text-slate-900">
          White-Box Control Flow Path Tracer & Cyclomatic Complexity V(G) = 3
        </h4>
        <p className="text-xs text-slate-500">Adjust input score to watch which branch lights up (P = 2 decisions → V(G) = P + 1 = 3 basis paths).</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex justify-between text-xs font-bold">
          <span>Input Points = {val}</span>
          <span className="text-indigo-700">{path}</span>
        </div>
        <input type="range" min={0} max={100} value={val} onChange={(e) => setVal(Number(e.target.value))} className="mt-1.5 w-full accent-indigo-600" />
      </div>
      <div className="grid gap-2 sm:grid-cols-3 text-center text-xs font-bold">
        <div className={`rounded-lg border p-2.5 ${val > 80 ? "border-emerald-500 bg-emerald-100 text-emerald-900" : "bg-white text-slate-400"}`}>Branch 1: &gt; 80 (20% Off)</div>
        <div className={`rounded-lg border p-2.5 ${val <= 80 && val >= 40 ? "border-emerald-500 bg-emerald-100 text-emerald-900" : "bg-white text-slate-400"}`}>Branch 2: 40–80 (10% Off)</div>
        <div className={`rounded-lg border p-2.5 ${val < 40 ? "border-emerald-500 bg-emerald-100 text-emerald-900" : "bg-white text-slate-400"}`}>Branch 3: &lt; 40 (0% Off)</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S34: Multi-Viewport Responsive Checker + Selenium Assert Simulator         */
/* -------------------------------------------------------------------------- */
function ResponsiveSeleniumLab() {
  const [device, setDevice] = useState<"mobile" | "tablet" | "desktop">("mobile");
  const widthMap = { mobile: "max-w-[260px]", tablet: "max-w-[420px]", desktop: "max-w-full" };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Responsive Viewport & Selenium Assert Simulator</h4>
          <p className="text-xs text-slate-500">Switch viewport widths to verify UI layout and check Selenium locator status.</p>
        </div>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setDevice("mobile")} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${device === "mobile" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
            <Smartphone className="h-3.5 w-3.5" /> 375px
          </button>
          <button type="button" onClick={() => setDevice("tablet")} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${device === "tablet" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
            <Tablet className="h-3.5 w-3.5" /> 768px
          </button>
          <button type="button" onClick={() => setDevice("desktop")} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${device === "desktop" ? "bg-indigo-600 text-white" : "border bg-white"}`}>
            <Monitor className="h-3.5 w-3.5" /> 1280px
          </button>
        </div>
      </div>
      <div className={`mx-auto rounded-xl border-2 border-slate-700 bg-white p-3 transition-all ${widthMap[device]}`}>
        <div className="flex items-center justify-between rounded bg-indigo-600 px-2 py-1 text-[11px] font-bold text-white">
          <span>SE Portal</span>
          <span data-testid="status-badge">Online ✓</span>
        </div>
        <div className={`mt-2 grid gap-2 ${device === "mobile" ? "grid-cols-1" : "grid-cols-2"} text-[11px]`}>
          <div className="rounded border bg-slate-50 p-2 font-semibold">Card 1 · Unit Notes</div>
          <div className="rounded border bg-slate-50 p-2 font-semibold">Card 2 · POE Labs</div>
        </div>
      </div>
      <div className="rounded-lg bg-emerald-50 p-2.5 font-mono text-[11px] text-emerald-900">
        Selenium Assert: expect(page.getByTestId(&quot;status-badge&quot;)).toHaveText(&quot;Online ✓&quot;) → PASSED on {device}!
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S35: JMeter Virtual-User Concurrency Knee Curve                            */
/* -------------------------------------------------------------------------- */
function LoadTestingKneeLab() {
  const [users, setUsers] = useState(120);
  const latencyMs = users <= 300 ? 45 + Math.round(users * 0.4) : users <= 650 ? 170 + Math.round((users - 300) * 2.2) : 950 + (users - 650) * 6;
  const status = users <= 300 ? "Healthy (Fast)" : users <= 650 ? "Knee Point (Degrading!)" : "SLA Failure / Timeouts!";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">JMeter Virtual Users Load & Latency Knee Simulator</h4>
          <p className="text-xs text-slate-500">Drag concurrent users from 10 → 1000 and watch when server response hits the Knee Curve!</p>
        </div>
        <span className={`rounded-lg px-3 py-1 text-xs font-bold ${users > 650 ? "bg-rose-600 text-white" : users > 300 ? "bg-amber-500 text-white" : "bg-emerald-600 text-white"}`}>
          {users} Users · {latencyMs} ms · {status}
        </span>
      </div>
      <input type="range" min={10} max={1000} step={10} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="w-full accent-indigo-600" />
      <div className="h-5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          style={{ width: `${Math.min(100, (latencyMs / 3000) * 100)}%` }}
          className={`h-full transition-all ${users > 650 ? "bg-rose-600" : users > 300 ? "bg-amber-500" : "bg-emerald-500"}`}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S38: WBS 100%-Rule Builder                                                */
/* -------------------------------------------------------------------------- */
function WbsBuilderLab() {
  const [branches, setBranches] = useState({ req: true, ui: true, api: true, qa: false });
  const pct = (branches.req ? 20 : 0) + (branches.ui ? 25 : 0) + (branches.api ? 35 : 0) + (branches.qa ? 20 : 0);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Work Breakdown Structure (WBS) · 100% Rule Verifier</h4>
          <p className="text-xs text-slate-500">Toggle all work packages below — the WBS is valid ONLY when branches sum to 100%!</p>
        </div>
        <span className={`rounded-lg px-3 py-1 text-xs font-bold ${pct === 100 ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`}>
          Scope Covered: {pct}%
        </span>
      </div>
      <div className="grid gap-2 sm:grid-cols-4 text-xs">
        {[
          { k: "req", label: "1.1 SRS (20%)" },
          { k: "ui", label: "1.2 UI Screens (25%)" },
          { k: "api", label: "1.3 Backend API (35%)" },
          { k: "qa", label: "1.4 Testing & Deploy (20%)" },
        ].map((b) => {
          const on = branches[b.k as keyof typeof branches];
          return (
            <button
              key={b.k}
              type="button"
              onClick={() => setBranches((p) => ({ ...p, [b.k]: !on }))}
              className={`rounded-xl border p-3 font-bold ${on ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-slate-200 bg-white text-slate-500"}`}
            >
              {on ? "✓ " : "+ "} {b.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S39: Interactive Function Point (FP) Estimator                             */
/* -------------------------------------------------------------------------- */
function FunctionPointLab() {
  const [ei, setEi] = useState(4);
  const [eo, setEo] = useState(3);
  const [ilf, setIlf] = useState(2);
  const [vaf, setVaf] = useState(1.05);

  const ufp = ei * 4 + eo * 5 + ilf * 10;
  const fp = Math.round(ufp * vaf);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Live Function Point (FP) Size & Cost Calculator</h4>
          <p className="text-xs text-slate-500">Adjust External Inputs (EI), Outputs (EO), Internal Tables (ILF) & VAF complexity factor.</p>
        </div>
        <span className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
          UFP = {ufp} | Adjusted FP = {fp}
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-4 text-xs">
        <label className="rounded-xl border bg-white p-3">
          <div className="font-bold">Inputs (EI×4): {ei}</div>
          <input type="range" min={1} max={15} value={ei} onChange={(e) => setEi(Number(e.target.value))} className="mt-1 w-full" />
        </label>
        <label className="rounded-xl border bg-white p-3">
          <div className="font-bold">Outputs (EO×5): {eo}</div>
          <input type="range" min={1} max={15} value={eo} onChange={(e) => setEo(Number(e.target.value))} className="mt-1 w-full" />
        </label>
        <label className="rounded-xl border bg-white p-3">
          <div className="font-bold">DB Tables (ILF×10): {ilf}</div>
          <input type="range" min={1} max={10} value={ilf} onChange={(e) => setIlf(Number(e.target.value))} className="mt-1 w-full" />
        </label>
        <label className="rounded-xl border bg-white p-3">
          <div className="font-bold">VAF Factor: {vaf.toFixed(2)}</div>
          <input type="range" min={0.65} max={1.35} step={0.05} value={vaf} onChange={(e) => setVaf(Number(e.target.value))} className="mt-1 w-full" />
        </label>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S41: CPM Network Graph & PERT Float Calculator                             */
/* -------------------------------------------------------------------------- */
function CpmPertLab() {
  const [bDays, setBDays] = useState(5);
  const path1 = 3 + bDays + 4; // A -> B -> E
  const path2 = 3 + 3 + 4; // A -> C -> E (C = 3 days)
  const criticalIsTop = path1 >= path2;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">CPM Critical Path & Slack (Float) Explorer</h4>
          <p className="text-xs text-slate-500">Change Task B&apos;s duration and watch which path holds Zero Float (Critical Path)!</p>
        </div>
        <span className="rounded-lg bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
          Project Finish = Day {Math.max(path1, path2)} ({criticalIsTop ? "A→B→E" : "A→C→E"} Critical)
        </span>
      </div>
      <label className="block rounded-xl border bg-slate-50 p-3 text-xs font-bold">
        Task B Duration: {bDays} days (vs Task C = 3 days)
        <input type="range" min={1} max={8} value={bDays} onChange={(e) => setBDays(Number(e.target.value))} className="mt-1 w-full accent-indigo-600" />
      </label>
      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        <div className={`rounded-xl border p-3 font-bold ${criticalIsTop ? "border-rose-500 bg-rose-50 text-rose-900" : "border-emerald-300 bg-emerald-50 text-emerald-900"}`}>
          Top Path A(3) → B({bDays}) → E(4) = {path1} days · Float = {Math.max(0, path2 - path1)}d
        </div>
        <div className={`rounded-xl border p-3 font-bold ${!criticalIsTop ? "border-rose-500 bg-rose-50 text-rose-900" : "border-emerald-300 bg-emerald-50 text-emerald-900"}`}>
          Bottom Path A(3) → C(3) → E(4) = {path2} days · Float = {Math.max(0, path1 - path2)}d
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S43: Risk Poker 5x5 P x I Heatmap                                          */
/* -------------------------------------------------------------------------- */
function RiskHeatmapLab() {
  const [prob, setProb] = useState(4);
  const [impact, setImpact] = useState(4);
  const score = prob * impact;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Risk Poker · Interactive 5×5 Probability × Impact Heatmap</h4>
          <p className="text-xs text-slate-500">Click any cell (P=1..5, I=1..5) to calculate Risk Exposure & RMMM Trigger!</p>
        </div>
        <span className={`rounded-lg px-3 py-1 text-xs font-bold ${score >= 15 ? "bg-rose-600 text-white" : score >= 8 ? "bg-amber-500 text-white" : "bg-emerald-600 text-white"}`}>
          P({prob}) × I({impact}) = {score}/25 · {score >= 15 ? "HIGH CRITICAL RISK" : score >= 8 ? "MEDIUM MONITOR" : "LOW ACCEPT"}
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1.5 rounded-xl border border-slate-200 bg-white p-3">
        {[5, 4, 3, 2, 1].map((p) =>
          [1, 2, 3, 4, 5].map((i) => {
            const val = p * i;
            const selected = prob === p && impact === i;
            const bg = val >= 15 ? "bg-rose-500 text-white" : val >= 8 ? "bg-amber-400 text-slate-900" : "bg-emerald-200 text-emerald-900";
            return (
              <button
                key={`${p}-${i}`}
                type="button"
                onClick={() => {
                  setProb(p);
                  setImpact(i);
                }}
                className={`rounded-lg py-2 text-xs font-bold ${bg} ${selected ? "ring-4 ring-indigo-600" : "opacity-85 hover:opacity-100"}`}
              >
                {val}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export function EngineeringLabArena({ sessionNumber }: { sessionNumber: number }) {
  switch (sessionNumber) {
    case 13:
      return <DecisionTableLab />;
    case 16:
    case 17:
    case 29:
    case 30:
      return <RedPenHuntLab sessionNumber={sessionNumber} />;
    case 18:
      return <ErJunctionLab />;
    case 19:
      return <BlackBoxModularityLab />;
    case 22:
      return <WorstUiMakeoverLab />;
    case 24:
    case 25:
    case 28:
      return <UmlInteractiveLab sessionNumber={sessionNumber} />;
    case 31:
      return <BuggyAgeBountyLab />;
    case 32:
      return <WhiteBoxCfgLab />;
    case 34:
      return <ResponsiveSeleniumLab />;
    case 35:
      return <LoadTestingKneeLab />;
    case 38:
      return <WbsBuilderLab />;
    case 39:
      return <FunctionPointLab />;
    case 41:
      return <CpmPertLab />;
    case 43:
      return <RiskHeatmapLab />;
    default:
      return <RedPenHuntLab sessionNumber={16} />;
  }
}
