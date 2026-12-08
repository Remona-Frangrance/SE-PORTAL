"use client";

import { useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Unlock,
  Gavel,
  MessageCircle,
  MapPin,
  Bug,
  Layers,
  CheckCircle2,
  XCircle,
  Sparkles,
  Rocket,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* S2: Software Crisis Museum (6 Posters) + Crisis Court Gavel Vote          */
/* -------------------------------------------------------------------------- */
const CRISES = [
  { id: "ariane", name: "Ariane-5 Rocket (1996)", loss: "$370M Loss", cause: "64-bit float reused into 16-bit signed int without bounds check.", badge: "Aerospace" },
  { id: "therac", name: "Therac-25 Radiation (1985)", loss: "3 Fatalities", cause: "Race condition in UI + no hardware safety interlock.", badge: "Medical" },
  { id: "knight", name: "Knight Capital (2012)", loss: "$440M in 45 min", cause: "Dead legacy flag accidentally reactivated on 1 of 8 servers.", badge: "FinTech" },
  { id: "y2k", name: "Y2K Date Rollover (1999)", loss: "$300B Remediation", cause: "2-digit year storage assumption ('99 -> '00).", badge: "Banking" },
  { id: "crowd", name: "CrowdStrike Update (2024)", loss: "8.5M BSOD Crashes", cause: "Channel file mismatch pushed globally without staged canary.", badge: "Kernel/Cloud" },
  { id: "irctc", name: "IRCTC Tatkal Flood", loss: "Timeout Storm", cause: "10:00 AM concurrency spike vs uncached session lock.", badge: "Scale" },
];

function CrisisMuseumCourtLab() {
  const [selected, setSelected] = useState(0);
  const [vote, setVote] = useState<"coder" | "process" | null>(null);
  const item = CRISES[selected];

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-bold text-slate-900">
          Software Crisis Museum (6 Exhibits) + Interactive Crisis Court
        </h4>
        <p className="text-xs text-slate-500">
          Inspect each historical disaster poster below, then cast your courtroom verdict!
        </p>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {CRISES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelected(idx)}
            className={`rounded-xl border p-3 text-left transition ${
              selected === idx
                ? "border-rose-500 bg-rose-50/70 shadow-sm ring-1 ring-rose-300"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
              <span className="rounded bg-slate-900 px-1.5 py-0.5 text-white">{c.badge}</span>
              <span className="text-rose-600">{c.loss}</span>
            </div>
            <div className="mt-1.5 text-xs font-bold text-slate-900">{c.name}</div>
            <p className="mt-1 text-[11px] text-slate-600">{c.cause}</p>
          </button>
        ))}
      </div>

      {/* Courtroom Bench */}
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
          <Gavel className="h-4 w-4 text-indigo-600" />
          Crisis Court Exhibit #{selected + 1}: Who is primarily guilty for {item.name}?
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setVote("coder")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              vote === "coder" ? "bg-rose-600 text-white" : "border border-slate-300 bg-white text-slate-700"
            }`}
          >
            Blame Single Programmer
          </button>
          <button
            type="button"
            onClick={() => setVote("process")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              vote === "process" ? "bg-emerald-600 text-white" : "border border-slate-300 bg-white text-slate-700"
            }`}
          >
            Blame Missing Process / Engineering Guardrails
          </button>
        </div>
        {vote && (
          <div className="mt-2.5 rounded-lg bg-white p-2.5 text-xs text-slate-700 shadow-sm">
            {vote === "process"
              ? "✓ Verdict Agreed: Reviews, staged rollouts, automated tests, and engineering discipline prevent single-person slips from reaching millions."
              : "⚠ Counter-Argument: Individual coders always make slips—without automated QA gates, deployment checks, and IEEE SE discipline, the process failed first!"}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S5: Umbrella Activities Escape Room (5 Padlocks)                           */
/* -------------------------------------------------------------------------- */
const LOCKS = [
  { id: 1, crisis: "Two devs overwrote each other's login.ts file overnight!", ans: "SCM", options: ["SCM (Git Control)", "Risk Mgmt", "UI Prototyping"] },
  { id: 2, crisis: "Zero code reviews ran — SQL bugs shipped straight to production.", ans: "SQA", options: ["Budget Estimation", "SQA & Reviews", "Logo Redesign"] },
  { id: 3, crisis: "API key leaked & server crashes whenever disk hits 90%.", ans: "RISK", options: ["Color Palette", "Risk Management", "Team Lunch"] },
  { id: 4, crisis: "Sponsor asks how many bugs per KLOC we improved this sprint.", ans: "METRICS", options: ["Measurement & Metrics", "Unit Deletion", "Dark Mode"] },
  { id: 5, crisis: "Client says 'Wait, I never approved that new paid module!'", ans: "TRACK", options: ["Random Coding", "Project Tracking & Control", "Font Change"] },
];

function EscapeRoomLab() {
  const [solved, setSolved] = useState<Record<number, boolean>>({});
  const unlockedCount = Object.values(solved).filter(Boolean).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Project Rescue Escape Room — Unlock All 5 Umbrella Padlocks
          </h4>
          <p className="text-xs text-slate-500">Pick the right SE Umbrella Activity to rescue each failing project.</p>
        </div>
        <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          {unlockedCount} / 5 Unlocked
        </span>
      </div>
      <div className="grid gap-2.5 md:grid-cols-2">
        {LOCKS.map((lk) => {
          const isOpen = !!solved[lk.id];
          return (
            <div key={lk.id} className={`rounded-xl border p-3 ${isOpen ? "border-emerald-300 bg-emerald-50/60" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                {isOpen ? <Unlock className="h-4 w-4 text-emerald-600" /> : <Lock className="h-4 w-4 text-rose-500" />}
                Padlock #{lk.id}: {lk.crisis}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {lk.options.map((opt) => {
                  const good = opt.toUpperCase().includes(lk.ans) || (lk.ans === "TRACK" && opt.includes("Tracking")) || (lk.ans === "METRICS" && opt.includes("Metrics"));
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (good) setSolved((s) => ({ ...s, [lk.id]: true }));
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        isOpen && good ? "bg-emerald-600 text-white" : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S11: Client Interview Role-Play Simulator                                  */
/* -------------------------------------------------------------------------- */
function ClientInterviewLab() {
  const [step, setStep] = useState(0);
  const [discovered, setDiscovered] = useState<string[]>([]);

  const prompts = [
    {
      bad: "Do you just want a simple mobile login button? (Leading)",
      good: "Walk me through your busiest 10 AM rush — where do orders actually get stuck? (Open/Probing)",
      reveal: "Hidden Need Found: Students abandon cash queue at 12:30 PM -> need <15 sec QR Token Pickup!",
    },
    {
      bad: "So you definitely need AI recommendations right? (Closed/Pushy)",
      good: "What happens when an item runs out of stock mid-break? (Exception Probe)",
      reveal: "Hidden Exception Found: Must auto-refund UPI wallet instantly if canteen marks item Sold Out!",
    },
  ];

  const current = prompts[step];

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <MessageCircle className="h-4 w-4 text-indigo-600" />
          Live Client Interview Role-Play (Campus Canteen Manager)
        </div>
        <span className="text-xs font-bold text-indigo-700">{discovered.length}/2 Hidden Reqs Unlocked</span>
      </div>
      <div className="rounded-lg bg-slate-100 p-3 text-xs text-slate-700">
        <strong>Client:</strong> &quot;Hello engineer, my counter gets chaotic during recess. What would you like to ask me?&quot;
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {}}
          className="rounded-xl border border-rose-200 bg-rose-50/60 p-3 text-left text-xs text-rose-900 hover:bg-rose-100"
        >
          <div className="font-bold">Option A</div>
          {current.bad}
          <div className="mt-1 text-[10px] font-semibold text-rose-600">→ Client just nods &apos;Yes&apos;. Zero insight!</div>
        </button>
        <button
          type="button"
          onClick={() => {
            if (!discovered.includes(current.reveal)) setDiscovered((d) => [...d, current.reveal]);
            if (step === 0) setStep(1);
          }}
          className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-left text-xs text-emerald-900 hover:bg-emerald-100"
        >
          <div className="font-bold">Option B</div>
          {current.good}
          <div className="mt-1 text-[10px] font-semibold text-emerald-700">→ Click to ask & unlock requirement!</div>
        </button>
      </div>
      {discovered.length > 0 && (
        <div className="space-y-1">
          {discovered.map((d) => (
            <div key={d} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
              ✓ {d}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S12: Campus Safari 4-Hotspot Say-vs-Do Observation Map                     */
/* -------------------------------------------------------------------------- */
const SPOTS = [
  { id: "canteen", label: "Canteen Counter", said: "'We need faster billing.'", observed: "Actually people waste 4 mins yelling token numbers without a speaker display!" },
  { id: "library", label: "Library Desk", said: "'Manual register works fine.'", observed: "38% of student roll numbers are illegible; late-fee disputes take 15 mins each." },
  { id: "gate", label: "Hostel Gate", said: "'Everyone checks in on the app.'", observed: "Poor 4G dead-zone at gate -> guard falls back to paper slip!" },
  { id: "notice", label: "Notice Board", said: "'Students read circulars daily.'", observed: "92% walk straight past without looking -> push WhatsApp/Portal ping needed." },
];

function CampusSafariLab() {
  const [spot, setSpot] = useState(0);
  const s = SPOTS[spot];
  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-bold text-slate-900">Campus Safari · Clickable Ethnography Observation Map</h4>
        <p className="text-xs text-slate-500">Click each campus hotspot to compare what users SAID vs. what Shadowing OBSERVED.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SPOTS.map((sp, i) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => setSpot(i)}
            className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-bold ${
              spot === i ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            <MapPin className="h-4 w-4 shrink-0" />
            {sp.label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs">
          <div className="font-bold text-amber-800">What They SAID in Interview:</div>
          <p className="mt-1 text-slate-800">{s.said}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs">
          <div className="font-bold text-emerald-800">What Silent Observation REVEALED:</div>
          <p className="mt-1 text-slate-800">{s.observed}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S23: SAFE Live Hacker vs. Defender SQL Injection Playground                */
/* -------------------------------------------------------------------------- */
function SqlInjectionLab() {
  const [username, setUsername] = useState("student@gmiu.edu");
  const [password, setPassword] = useState("' OR '1'='1");
  const [secureMode, setSecureMode] = useState(false);

  const isAttack = password.includes("'") || password.toLowerCase().includes(" or ");
  const bypassed = !secureMode && isAttack;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            SAFE Hacker vs. Defender SQL Injection Sandbox
          </h4>
          <p className="text-xs text-slate-500">
            Try typing <code className="rounded bg-slate-100 px-1">&apos; OR &apos;1&apos;=&apos;1</code> in Password, then toggle the Parameterized Defense Switch!
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSecureMode((s) => !s)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
            secureMode ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
          }`}
        >
          {secureMode ? <ShieldCheck className="h-4 w-4" /> : <ShieldAlert className="h-4 w-4" />}
          {secureMode ? "Defense ON: Parameterized Query" : "Defense OFF: Vulnerable Concat"}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600">Simulated Login Form</div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
            placeholder="Username"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs"
            placeholder="Password (try ' OR '1'='1)"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPassword("' OR '1'='1")}
              className="rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-700"
            >
              Inject &apos; OR &apos;1&apos;=&apos;1
            </button>
            <button
              type="button"
              onClick={() => setPassword("mypass123")}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700"
            >
              Normal Input
            </button>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs text-slate-100">
          <div className="font-bold text-sky-400">Live Backend SQL Executed:</div>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded bg-slate-900 p-2 font-mono text-[11px] text-amber-300">
            {secureMode
              ? `prisma.user.findFirst({\n  where: { email: $1, password: $2 }\n}) // $2 treated strictly as DATA`
              : `SELECT * FROM users\nWHERE email='${username}'\n  AND password='${password}';`}
          </pre>
          <div className={`rounded-lg p-2.5 font-bold ${
            bypassed ? "bg-rose-600 text-white" : "bg-emerald-600 text-white"
          }`}>
            {bypassed
              ? "🚨 BREACHED! WHERE ... OR '1'='1 evaluated TRUE — Admin Dashboard Exposed!"
              : secureMode && isAttack
              ? "🛡 ATTACK BLOCKED! Literal string \"' OR '1'='1\" did not match any hash."
              : "✓ Normal Authentication Checked Safely."}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S33: Integration Stub vs Driver Theatre                                    */
/* -------------------------------------------------------------------------- */
function IntegrationStubDriverLab() {
  const [strategy, setStrategy] = useState<"topdown" | "bottomup">("topdown");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Integration Testing · Stubs vs. Drivers Simulator</h4>
          <p className="text-xs text-slate-500">Toggle Top-Down vs Bottom-Up to see whether dummy Stubs or Drivers fill missing modules.</p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setStrategy("topdown")}
            className={`rounded-lg px-3 py-1 text-xs font-bold ${strategy === "topdown" ? "bg-indigo-600 text-white" : "border bg-white text-slate-700"}`}
          >
            Top-Down (Uses Stubs)
          </button>
          <button
            type="button"
            onClick={() => setStrategy("bottomup")}
            className={`rounded-lg px-3 py-1 text-xs font-bold ${strategy === "bottomup" ? "bg-emerald-600 text-white" : "border bg-white text-slate-700"}`}
          >
            Bottom-Up (Uses Drivers)
          </button>
        </div>
      </div>
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center text-xs md:grid-cols-3">
        <div className={`rounded-xl border p-3 font-bold ${strategy === "topdown" ? "border-indigo-500 bg-indigo-50 text-indigo-900" : "border-amber-400 bg-amber-50 text-amber-900"}`}>
          {strategy === "topdown" ? "REAL: UI Controller (Tested First)" : "DRIVER: Fake Test Caller"}
        </div>
        <div className="rounded-xl border border-slate-300 bg-slate-50 p-3 font-bold text-slate-800">
          Middleware: Order Service
        </div>
        <div className={`rounded-xl border p-3 font-bold ${strategy === "bottomup" ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-amber-400 bg-amber-50 text-amber-900"}`}>
          {strategy === "bottomup" ? "REAL: Payment / DB Module (Tested First)" : "STUB: Fake Return ₹500 OK"}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S36: Bug Triage Meeting (Severity vs Priority Interactive Sorter)          */
/* -------------------------------------------------------------------------- */
const BUGS = [
  { id: 1, title: "Home banner spells 'GMIU Portall' wrong", sev: "Low", prio: "P1 (High)", reason: "Cosmetic impact, but embarrasses entire university homepage launch!" },
  { id: 2, title: "Admin Export-Legacy-2011 crashes if clicked 5x fast", sev: "High", prio: "P3 (Low)", reason: "Severe crash, yet 0.1% users ever open hidden legacy export." },
  { id: 3, title: "Payment deducted twice on UPI retry", sev: "Critical", prio: "P0 (Immediate)", reason: "Financial corruption affecting real orders right now!" },
];

function BugTriageLab() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-bold text-slate-900">Bug Triage Board · Severity vs. Priority</h4>
        <p className="text-xs text-slate-500">Click each reported defect to inspect how Engineering Severity differs from Business Priority.</p>
      </div>
      <div className="grid gap-2.5 md:grid-cols-3">
        {BUGS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setRevealed((r) => ({ ...r, [b.id]: !r[b.id] }))}
            className="rounded-xl border border-slate-200 bg-white p-3 text-left hover:border-indigo-300"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <Bug className="h-4 w-4 text-rose-500 shrink-0" />
              {b.title}
            </div>
            {revealed[b.id] ? (
              <div className="mt-2 space-y-1 text-[11px]">
                <span className="mr-1 rounded bg-rose-100 px-1.5 py-0.5 font-bold text-rose-700">Sev: {b.sev}</span>
                <span className="rounded bg-indigo-100 px-1.5 py-0.5 font-bold text-indigo-700">Priority: {b.prio}</span>
                <p className="text-slate-600 pt-1">{b.reason}</p>
              </div>
            ) : (
              <div className="mt-2 text-[11px] font-semibold text-indigo-600">Click to reveal Triage Verdict →</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S37: W5HH Interactive PM Hot-Seat Canvas                                   */
/* -------------------------------------------------------------------------- */
function W5hhHotSeatLab() {
  const cards = [
    { k: "Why", q: "Why is this project funded?", a: "Replace manual attendance + doubts with real-time student portal." },
    { k: "What", q: "What will be done?", a: "5 modules: Auth, Unit PPTs, POE Labs, Doubts, Faculty Analytics." },
    { k: "When", q: "When will it ship?", a: "14-week semester across 3 milestone releases." },
    { k: "Who", q: "Who is responsible?", a: "PM, UI Dev, Backend/Prisma Dev, QA Lead." },
    { k: "Where", q: "Where are they located?", a: "Co-located SE Lab + GitHub cloud repo." },
    { k: "How (Tech)", q: "How will the job be done?", a: "Next.js App Router, Prisma ORM, PostgreSQL, Role Auth." },
    { k: "How Much", q: "How much of each resource?", a: "4 engineers × 6 hrs/week = 336 person-hours." },
  ];
  const [open, setOpen] = useState<number>(0);

  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-bold text-slate-900">Barry Boehm&apos;s W5HH Principle · PM Hot-Seat Builder</h4>
        <p className="text-xs text-slate-500">Click each of the 7 W5HH pillars to stress-test a real project charter.</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {cards.map((c, idx) => (
          <button
            key={c.k}
            type="button"
            onClick={() => setOpen(idx)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              open === idx ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            {c.k}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs">
        <div className="font-bold text-indigo-900">{cards[open].q}</div>
        <p className="mt-1 text-slate-700">{cards[open].a}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S45: Capstone SEE 1-5 End-to-End Engineering Pipeline Showcase               */
/* -------------------------------------------------------------------------- */
function CapstoneShowcaseLab() {
  const [checked, setChecked] = useState<number[]>([1]);
  const seeStages = [
    { id: 1, name: "SEE-1 · SRS + Agile Backlog", desc: "Problem statement, functional reqs, 5+ user stories" },
    { id: 2, name: "SEE-2 · UML + ER + UI Wireframes", desc: "Use-Case, Class/ER, Sequence & Figma/portal screens" },
    { id: 3, name: "SEE-3 · Working Code + Git History", desc: "Clean commits, modular API, zero SQLi vulnerabilities" },
    { id: 4, name: "SEE-4 · Test Suite + Defect Log", desc: "BVA/ECP test cases, Selenium/load checks, resolved bugs" },
    { id: 5, name: "SEE-5 · Gantt + WBS + Risk + Metrics", desc: "CPM critical path, P×I heatmap, CMMI evidence" },
  ];
  const toggle = (id: number) =>
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Rocket className="h-4 w-4 text-indigo-600" />
          Capstone SEE 1–5 Readiness Pipeline
        </div>
        <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          {checked.length}/5 Verified Ready
        </span>
      </div>
      <div className="space-y-2">
        {seeStages.map((s) => {
          const ok = checked.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggle(s.id)}
              className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition ${
                ok ? "border-emerald-400 bg-emerald-50" : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <div className="font-bold text-slate-900">{s.name}</div>
                <div className="text-slate-600">{s.desc}</div>
              </div>
              {ok ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <XCircle className="h-5 w-5 text-slate-300" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RoleplaySecurityArena({ sessionNumber }: { sessionNumber: number }) {
  switch (sessionNumber) {
    case 2:
      return <CrisisMuseumCourtLab />;
    case 5:
      return <EscapeRoomLab />;
    case 11:
      return <ClientInterviewLab />;
    case 12:
      return <CampusSafariLab />;
    case 23:
      return <SqlInjectionLab />;
    case 33:
      return <IntegrationStubDriverLab />;
    case 36:
      return <BugTriageLab />;
    case 37:
      return <W5hhHotSeatLab />;
    case 45:
      return <CapstoneShowcaseLab />;
    default:
      return <CrisisMuseumCourtLab />;
  }
}
