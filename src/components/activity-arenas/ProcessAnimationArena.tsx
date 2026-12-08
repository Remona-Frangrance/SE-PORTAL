"use client";

import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  GitBranch,
  Layers,
  Clock,
  Activity,
  MessageSquare,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* S4: Animated 6-Stage SDLC Conveyor + 10-Year TCO Cost Bar                 */
/* -------------------------------------------------------------------------- */
const SDLC_STAGES = [
  { id: 1, name: "Communication", pct: 8, bugCost: "1×", color: "#6366f1", desc: "Gather requirements & align scope with client." },
  { id: 2, name: "Planning", pct: 7, bugCost: "2×", color: "#3b82f6", desc: "Estimate cost, timeline, risks & milestones." },
  { id: 3, name: "Modeling", pct: 15, bugCost: "5×", color: "#06b6d4", desc: "SRS, ER diagrams, architecture & UI wireframes." },
  { id: 4, name: "Construction", pct: 15, bugCost: "15×", color: "#10b981", desc: "Write modular code & run unit tests." },
  { id: 5, name: "Deployment", pct: 5, bugCost: "50×", color: "#f59e0b", desc: "Release to production, collect telemetry & feedback." },
  { id: 6, name: "Maintenance", pct: 50, bugCost: "100×", color: "#e11d48", desc: "Patches, OS upgrades, scaling & new requests over 5–10 yrs!" },
];

function SdlcConveyorLab() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % SDLC_STAGES.length);
    }, 1400);
    return () => clearInterval(t);
  }, [playing]);

  const st = SDLC_STAGES[active];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Animated SDLC Conveyor & 10-Year Maintenance Iceberg
          </h4>
          <p className="text-xs text-slate-500">
            Press Play or click any stage capsule to watch a product move from idea to 10-year maintenance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause Conveyor" : "Animate SDLC"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActive(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Animated SVG Conveyor */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4">
        <svg viewBox="0 0 760 155" className="w-full min-w-[600px]">
          <line x1="40" y1="74" x2="720" y2="74" stroke="#334155" strokeWidth="6" strokeDasharray="10 6" />
          {/* Moving product packet */}
          <circle
            cx={65 + active * 124}
            cy={32}
            r={12}
            fill="#38bdf8"
            className="transition-all duration-500"
          />
          <text
            x={65 + active * 124}
            y={36}
            textAnchor="middle"
            fill="#0f172a"
            fontSize="10"
            fontWeight="bold"
          >
            APP
          </text>
          {SDLC_STAGES.map((s, idx) => {
            const x = 65 + idx * 124;
            const isNow = idx === active;
            return (
              <g key={s.id} onClick={() => setActive(idx)} className="cursor-pointer">
                <rect
                  x={x - 52}
                  y={52}
                  width={104}
                  height={44}
                  rx={10}
                  fill={isNow ? s.color : "#1e293b"}
                  stroke={isNow ? "#ffffff" : "#475569"}
                  strokeWidth={isNow ? 2.5 : 1}
                />
                <text x={x} y={71} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold">
                  {s.id}. {s.name}
                </text>
                <text x={x} y={87} textAnchor="middle" fill={isNow ? "#fef08a" : "#94a3b8"} fontSize="9.5">
                  Cost: {s.pct}% | Fix: {s.bugCost}
                </text>
              </g>
            );
          })}
          {/* 10-year cost stacked bar */}
          <text x="15" y="123" fill="#94a3b8" fontSize="10" fontWeight="bold">
            10-YEAR BUDGET SPLIT:
          </text>
          {(() => {
            let offset = 150;
            return SDLC_STAGES.map((s, idx) => {
              const w = s.pct * 5.8;
              const node = (
                <g key={s.id} onClick={() => setActive(idx)} className="cursor-pointer">
                  <rect
                    x={offset}
                    y={112}
                    width={w}
                    height={20}
                    fill={s.color}
                    opacity={idx === active ? 1 : 0.65}
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                  {w > 34 && (
                    <text x={offset + w / 2} y={125} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="bold">
                      {s.pct}%
                    </text>
                  )}
                </g>
              );
              offset += w;
              return node;
            });
          })()}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wide text-indigo-700">
            Stage {st.id}: {st.name}
          </span>
          <p className="text-xs text-slate-700">{st.desc}</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-lg bg-white px-2.5 py-1 text-slate-800 shadow-sm">
            Budget Share: <strong className="text-indigo-700">{st.pct}%</strong>
          </span>
          <span className="rounded-lg bg-white px-2.5 py-1 text-rose-700 shadow-sm">
            Bug Fix Multiplier: <strong>{st.bugCost}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S6: Waterfall vs Incremental Bridge Race Simulator                          */
/* -------------------------------------------------------------------------- */
function WaterfallVsIncrementalLab() {
  const [tick, setTick] = useState(0); // 0..12
  const [running, setRunning] = useState(false);
  const [changeShock, setChangeShock] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (tick >= 12) {
      setRunning(false);
      return;
    }
    const id = setTimeout(() => setTick((t) => t + 1), 650);
    return () => clearTimeout(id);
  }, [running, tick]);

  const wfProgress = changeShock ? Math.max(25, Math.min(100, (tick - 3) * 10)) : Math.min(100, Math.round((tick / 12) * 100));
  const wfUsable = wfProgress >= 100;

  const incV1 = tick >= 4;
  const incV2 = tick >= 8;
  const incV3 = tick >= 12;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Waterfall vs. Incremental Delivery Race (12-Minute Bridge Build)
          </h4>
          <p className="text-xs text-slate-500">
            Watch when customers actually get working value — and click &quot;Inject Minute-10 Client Change&quot;!
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? "Pause Race" : tick === 0 ? "Start 12-Min Race" : "Resume"}
          </button>
          <button
            type="button"
            onClick={() => {
              setChangeShock((c) => !c);
              if (tick < 9) setTick(10);
            }}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              changeShock ? "bg-rose-600 text-white" : "border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            {changeShock ? "Shock Active (+Rework!)" : "Inject Client Change @ Min 10"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setTick(0);
              setChangeShock(false);
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scrub slider */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
          <span>Timeline Clock: Minute {tick} / 12</span>
          <span className="text-indigo-700">
            {tick < 4 ? "Early Phase" : tick < 8 ? "Mid Build" : tick < 12 ? "Late Phase" : "Race Complete"}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={12}
          value={tick}
          onChange={(e) => {
            setRunning(false);
            setTick(Number(e.target.value));
          }}
          className="mt-1.5 w-full accent-indigo-600"
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* Waterfall lane */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Team A · Waterfall (Big Bang)
            </span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${wfUsable ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
              {wfUsable ? "Usable @ Min 12" : "0% Usable by Client"}
            </span>
          </div>
          <svg viewBox="0 0 320 110" className="mt-3 w-full">
            <rect x="10" y="75" width="70" height="25" rx="4" fill="#475569" />
            <rect x="240" y="75" width="70" height="25" rx="4" fill="#475569" />
            <rect x="80" y="82" width="160" height="18" fill="#bae6fd" />
            {/* Single monolithic beam */}
            <rect
              x="75"
              y="62"
              width={Math.max(12, (wfProgress / 100) * 170)}
              height="14"
              rx="3"
              fill={changeShock ? "#f43f5e" : wfUsable ? "#10b981" : "#f59e0b"}
              className="transition-all duration-300"
            />
            <text x="160" y="34" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">
              {changeShock ? "Frozen Design -> Heavy Rework!" : wfUsable ? "Bridge Crossable Now!" : `Building Hidden Phases (${wfProgress}%)`}
            </text>
          </svg>
        </div>

        {/* Incremental lane */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Team B · Incremental (V1 → V2 → V3)
            </span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
              {incV3 ? "3 Releases Live!" : incV2 ? "V1 + V2 Live!" : incV1 ? "V1 Live @ Min 4!" : "Scaffolding V1..."}
            </span>
          </div>
          <svg viewBox="0 0 320 110" className="mt-3 w-full">
            <rect x="10" y="75" width="70" height="25" rx="4" fill="#065f46" />
            <rect x="240" y="75" width="70" height="25" rx="4" fill="#065f46" />
            <rect x="80" y="82" width="160" height="18" fill="#bae6fd" />
            {/* V1 rope/plank */}
            <rect x="78" y="68" width="164" height="6" rx="2" fill={incV1 ? "#10b981" : "#cbd5e1"} />
            {/* V2 deck */}
            <rect x="78" y="60" width="164" height="6" rx="2" fill={incV2 ? "#059669" : "#e2e8f0"} />
            {/* V3 rails + truck */}
            <rect x="78" y="52" width="164" height="5" rx="2" fill={incV3 ? "#047857" : "#e2e8f0"} />
            {incV1 && (
              <text x="160" y="25" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#047857">
                {changeShock ? "Adapted in Next Increment Easily!" : "Delivering Working Value Every 4 Mins!"}
              </text>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S7: Spiral Quadrant Animator + 3-Screen Paper Prototype                   */
/* -------------------------------------------------------------------------- */
const SPIRAL_QUADS = [
  { q: "Q1 · Planning", desc: "Define objectives, alternatives & constraints for this loop.", color: "#6366f1" },
  { q: "Q2 · Risk Analysis", desc: "Identify unknowns, build throwaway prototype to kill risk!", color: "#f43f5e" },
  { q: "Q3 · Engineering", desc: "Code, verify & integrate the validated software increment.", color: "#10b981" },
  { q: "Q4 · Client Evaluation", desc: "Customer inspects demo & approves Budget for Loop N+1.", color: "#f59e0b" },
];

function SpiralPrototypeLab() {
  const [loop, setLoop] = useState(1);
  const [quad, setQuad] = useState(0);
  const [screen, setScreen] = useState<"login" | "menu" | "pay">("login");

  const nextStep = () => {
    if (quad === 3) {
      setQuad(0);
      setLoop((l) => (l >= 3 ? 1 : l + 1));
    } else {
      setQuad((q) => q + 1);
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Left: Animated Spiral Stepper */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900">Spiral Loop Animator (Loop {loop}/3)</h4>
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Spin Next Quadrant <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <svg viewBox="0 0 260 210" className="mx-auto mt-2 max-w-[260px]">
          <line x1="130" y1="10" x2="130" y2="200" stroke="#cbd5e1" strokeDasharray="4 4" />
          <line x1="20" y1="105" x2="240" y2="105" stroke="#cbd5e1" strokeDasharray="4 4" />
          {[1, 2, 3].map((r) => (
            <circle
              key={r}
              cx="130"
              cy="105"
              r={r * 26}
              fill="none"
              stroke={r <= loop ? "#6366f1" : "#e2e8f0"}
              strokeWidth={r === loop ? 3 : 1.5}
            />
          ))}
          {SPIRAL_QUADS.map((item, idx) => {
            const pos = [
              { x: 65, y: 38 },
              { x: 195, y: 38 },
              { x: 195, y: 175 },
              { x: 65, y: 175 },
            ][idx];
            const active = idx === quad;
            return (
              <g key={item.q} onClick={() => setQuad(idx)} className="cursor-pointer">
                <rect
                  x={pos.x - 50}
                  y={pos.y - 16}
                  width="100"
                  height="26"
                  rx="8"
                  fill={active ? item.color : "#f1f5f9"}
                  stroke={active ? "#0f172a" : "#cbd5e1"}
                />
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="bold"
                  fill={active ? "#ffffff" : "#334155"}
                >
                  {item.q}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700">
          <strong>{SPIRAL_QUADS[quad].q} (Loop {loop}):</strong> {SPIRAL_QUADS[quad].desc}
        </p>
      </div>

      {/* Right: Interactive 3-Screen Low-Cost Paper Prototype */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Risk-Killing Prototype (Zero Code Written!)
        </h4>
        <p className="text-xs text-slate-500">
          Click through these 3 cheap wireframe screens to catch UX flaws before writing real code.
        </p>
        <div className="mt-3 flex gap-2">
          {(["login", "menu", "pay"] as const).map((s, idx) => (
            <button
              key={s}
              type="button"
              onClick={() => setScreen(s)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                screen === s ? "bg-amber-600 text-white" : "bg-white text-slate-700 border border-amber-200"
              }`}
            >
              Screen {idx + 1}: {s.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-xl border-2 border-dashed border-amber-300 bg-white p-4 text-xs">
          {screen === "login" && (
            <div className="space-y-2">
              <div className="font-bold text-slate-800">Wireframe 1 · Campus Canteen Login</div>
              <div className="rounded border border-slate-300 bg-slate-50 p-2">[ Enrollment No Input ]</div>
              <button
                type="button"
                onClick={() => setScreen("menu")}
                className="rounded bg-slate-800 px-3 py-1 font-semibold text-white"
              >
                Click &quot;Sign In&quot; → Go to Menu
              </button>
            </div>
          )}
          {screen === "menu" && (
            <div className="space-y-2">
              <div className="font-bold text-slate-800">Wireframe 2 · Live Token Queue</div>
              <div className="rounded border border-slate-300 bg-slate-50 p-2">Masala Dosa · Wait: 6 mins [ + Add ]</div>
              <button
                type="button"
                onClick={() => setScreen("pay")}
                className="rounded bg-emerald-600 px-3 py-1 font-semibold text-white"
              >
                Click &quot;Checkout&quot; → Go to UPI Pay
              </button>
            </div>
          )}
          {screen === "pay" && (
            <div className="space-y-2">
              <div className="font-bold text-slate-800">Wireframe 3 · Instant Token Receipt</div>
              <div className="rounded border border-emerald-300 bg-emerald-50 p-2 text-emerald-800">
                Token #42 Confirmed! Cost to change this screen on paper: ₹0 (vs ₹50,000 in code!)
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S8: Cost of Change Curve Slider + Agile Manifesto Simulator                */
/* -------------------------------------------------------------------------- */
function CostOfChangeLab() {
  const [phase, setPhase] = useState(3); // 0=Req, 1=Design, 2=Code, 3=Test, 4=Prod
  const labels = ["Requirements", "Design", "Coding", "Testing", "Production"];
  const waterfallCosts = [1, 5, 12, 35, 100];
  const agileCosts = [1, 2, 4, 8, 14];

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-bold text-slate-900">
          Interactive Cost-of-Change Curve (Traditional vs. Agile)
        </h4>
        <p className="text-xs text-slate-500">
          Drag the Defect/Change Discovery slider from Requirements to Production and watch cost explode in Waterfall.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex justify-between text-xs font-semibold text-slate-700">
          <span>Change Discovered At: <strong className="text-indigo-700">{labels[phase]}</strong></span>
          <span>
            Waterfall: <strong className="text-rose-600">{waterfallCosts[phase]}×</strong> vs Agile: <strong className="text-emerald-600">{agileCosts[phase]}×</strong>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={4}
          value={phase}
          onChange={(e) => setPhase(Number(e.target.value))}
          className="mt-2 w-full accent-indigo-600"
        />
      </div>

      <svg viewBox="0 0 560 190" className="w-full rounded-xl border border-slate-200 bg-white p-2">
        {/* Axes */}
        <line x1="50" y1="160" x2="520" y2="160" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="50" y1="20" x2="50" y2="160" stroke="#94a3b8" strokeWidth="1.5" />
        {/* Waterfall exponential curve */}
        <polyline
          fill="none"
          stroke="#e11d48"
          strokeWidth="3.5"
          points="70,155 170,147 280,130 390,92 490,26"
        />
        {/* Agile flatter curve */}
        <polyline
          fill="none"
          stroke="#10b981"
          strokeWidth="3.5"
          points="70,155 170,152 280,147 390,140 490,132"
        />
        {/* Active vertical line */}
        <line x1={70 + phase * 105} y1="20" x2={70 + phase * 105} y2="160" stroke="#6366f1" strokeDasharray="4 3" strokeWidth="2" />
        {[155, 147, 130, 92, 26].map((y, idx) => (
          <circle
            key={idx}
            cx={70 + idx * 105}
            cy={y}
            r={idx === phase ? 7 : 4}
            fill="#e11d48"
          />
        ))}
        {[155, 152, 147, 140, 132].map((y, idx) => (
          <circle
            key={idx}
            cx={70 + idx * 105}
            cy={y}
            r={idx === phase ? 7 : 4}
            fill="#10b981"
          />
        ))}
        {labels.map((l, idx) => (
          <text key={l} x={70 + idx * 105} y="177" textAnchor="middle" fontSize="10" fill="#475569">
            {l}
          </text>
        ))}
        <text x="65" y="34" fontSize="11" fontWeight="bold" fill="#e11d48">Traditional Cost Curve (100×)</text>
        <text x="65" y="50" fontSize="11" fontWeight="bold" fill="#10b981">Agile Iterative Cost (14×)</text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S9: Live Interactive Scrum Board + SVG Burndown Chart                      */
/* -------------------------------------------------------------------------- */
interface ScrumCard {
  id: string;
  title: string;
  pts: number;
  col: "todo" | "doing" | "done";
}

function ScrumBoardLab() {
  const [cards, setCards] = useState<ScrumCard[]>([
    { id: "US-1", title: "Student Login OTP", pts: 5, col: "done" },
    { id: "US-2", title: "Upload Unit PPT", pts: 8, col: "doing" },
    { id: "US-3", title: "Submit Doubt Form", pts: 5, col: "todo" },
    { id: "US-4", title: "Faculty Review Queue", pts: 8, col: "todo" },
  ]);

  const totalPts = cards.reduce((a, c) => a + c.pts, 0);
  const donePts = cards.filter((c) => c.col === "done").reduce((a, c) => a + c.pts, 0);
  const remaining = totalPts - donePts;

  const moveCard = (id: string, nextCol: ScrumCard["col"]) => {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, col: nextCol } : c)));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Interactive Sprint Board + Live Burndown Chart
          </h4>
          <p className="text-xs text-slate-500">
            Move User Stories across To Do → Doing → Done and watch the Sprint Burndown slope update instantly!
          </p>
        </div>
        <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          Remaining: {remaining} / {totalPts} Story Points
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {(["todo", "doing", "done"] as const).map((col) => (
          <div key={col} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              {col === "todo" ? "Sprint Backlog" : col === "doing" ? "In Progress (WIP)" : "Done (Shippable!)"}
            </div>
            <div className="space-y-2">
              {cards
                .filter((c) => c.col === col)
                .map((c) => (
                  <div key={c.id} className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span>{c.id}: {c.title}</span>
                      <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] text-indigo-700">
                        {c.pts} pts
                      </span>
                    </div>
                    <div className="mt-2 flex gap-1">
                      {col !== "todo" && (
                        <button type="button" onClick={() => moveCard(c.id, "todo")} className="rounded border px-1.5 py-0.5 text-[10px] text-slate-600 hover:bg-slate-50">
                          ← To Do
                        </button>
                      )}
                      {col !== "doing" && (
                        <button type="button" onClick={() => moveCard(c.id, "doing")} className="rounded border px-1.5 py-0.5 text-[10px] text-amber-700 hover:bg-amber-50">
                          Doing
                        </button>
                      )}
                      {col !== "done" && (
                        <button type="button" onClick={() => moveCard(c.id, "done")} className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                          Done ✓
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Live Burndown Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="text-xs font-bold text-slate-700">Live Sprint Burndown (Ideal vs. Your Team)</div>
        <svg viewBox="0 0 420 110" className="mt-1 w-full">
          <line x1="40" y1="90" x2="390" y2="90" stroke="#94a3b8" />
          <line x1="40" y1="15" x2="40" y2="90" stroke="#94a3b8" />
          {/* Ideal dashed */}
          <line x1="40" y1="20" x2="390" y2="90" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth="2" />
          {/* Actual progress */}
          <polyline
            fill="none"
            stroke="#4f46e5"
            strokeWidth="3"
            points={`40,20 180,45 300,${20 + ((totalPts - remaining) / totalPts) * 70}`}
          />
          <circle cx="300" cy={20 + ((totalPts - remaining) / totalPts) * 70} r="5" fill="#4f46e5" />
          <text x="310" y="30" fontSize="10" fill="#4f46e5" fontWeight="bold">
            Today: {remaining} pts left
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S10: Requirement Telephone Distortion Animator                             */
/* -------------------------------------------------------------------------- */
function RequirementTelephoneLab() {
  const [hop, setHop] = useState(0);
  const hops = [
    { who: "1. Client Original Idea", text: "Build a lightweight campus tire-swing app so students relax outdoors.", swing: "3-Tier Relaxing Swing" },
    { who: "2. Hurried Notes (No Docs)", text: "Analyst writes: 'Need a multi-rope wood structure fast!'", swing: "Twisted Tangled Ropes" },
    { who: "3. Developer Assumption", text: "Programmer builds enterprise steel support beams around dead trunk.", swing: "Blocked Tree Trunk" },
    { who: "4. Deployed Buggy Result", text: "User actually only wanted a 1-rope single-seat swing!", swing: "Simple Tire Swing" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Requirement Telephone Game — Watch Meaning Distort Without SRS!
          </h4>
          <p className="text-xs text-slate-500">Click through each handoff hop to see the famous &quot;Tree Swing&quot; communication gap.</p>
        </div>
        <button
          type="button"
          onClick={() => setHop((h) => (h + 1) % hops.length)}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          Next Handoff Hop →
        </button>
      </div>
      <div className="grid gap-2 sm:grid-cols-4">
        {hops.map((h, i) => (
          <button
            key={h.who}
            type="button"
            onClick={() => setHop(i)}
            className={`rounded-xl border p-3 text-left transition ${
              hop === i ? "border-indigo-500 bg-indigo-50 shadow-sm" : "border-slate-200 bg-white opacity-80"
            }`}
          >
            <div className="text-[11px] font-bold text-indigo-700">{h.who}</div>
            <div className="mt-1 text-xs text-slate-700">{h.text}</div>
            <div className="mt-2 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
              Output: {h.swing}
            </div>
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
        <strong>Fix via 5 RE Phases:</strong> Inception → Elicitation → Elaboration → Negotiation → Specification + Validation eliminates handoff drift!
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S21: MVC / Layered / Microservices Request Packet Animator                 */
/* -------------------------------------------------------------------------- */
function ArchitecturePacketLab() {
  const [arch, setArch] = useState<"layered" | "mvc" | "micro">("mvc");
  const [step, setStep] = useState(0);

  const flows = {
    layered: ["Browser UI", "API Presentation", "Business Logic", "Data Access", "PostgreSQL DB"],
    mvc: ["User Click", "Controller", "Model (Logic + DB)", "View (HTML UI)", "Browser Updated"],
    micro: ["API Gateway", "Auth Service", "Order Service", "Payment Service", "Event Bus"],
  }[arch];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">Architecture Request Packet Simulator</h4>
          <p className="text-xs text-slate-500">Switch architecture pattern and trace how one live request travels across nodes.</p>
        </div>
        <div className="flex gap-1.5">
          {(["layered", "mvc", "micro"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => {
                setArch(a);
                setStep(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase ${
                arch === a ? "bg-indigo-600 text-white" : "border border-slate-200 bg-white text-slate-700"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-950 p-4">
        {flows.map((node, i) => (
          <div key={node} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep(i)}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                i === step
                  ? "bg-sky-400 text-slate-950 scale-105 shadow-lg"
                  : i < step
                  ? "bg-emerald-600/80 text-white"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {i === step ? `● ${node}` : node}
            </button>
            {i < flows.length - 1 && <ArrowRight className="h-4 w-4 text-slate-500" />}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-lg bg-indigo-50 p-3 text-xs text-indigo-900">
        <span>
          <strong>Active Hop:</strong> {flows[step]}
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % flows.length)}
          className="rounded-lg bg-indigo-600 px-3 py-1 font-semibold text-white hover:bg-indigo-700"
        >
          Send Packet Next Hop →
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S26: Activity Fork/Join Parallel Animator + Order State Machine            */
/* -------------------------------------------------------------------------- */
function ActivityStateLab() {
  const [state, setState] = useState<"Placed" | "Paid" | "Packed" | "Delivered" | "Cancelled">("Placed");
  const [forkDone, setForkDone] = useState({ stock: false, payment: false });

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <h4 className="text-sm font-bold text-slate-900">Activity Diagram · Parallel Fork & Join Gate</h4>
        <p className="text-xs text-slate-500">Both parallel branches must complete before Join lets Dispatch proceed!</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setForkDone((f) => ({ ...f, stock: !f.stock }))}
            className={`flex-1 rounded-lg border p-2 text-xs font-bold ${
              forkDone.stock ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-slate-50"
            }`}
          >
            {forkDone.stock ? "✓ Reserve Stock" : "Run Reserve Stock"}
          </button>
          <button
            type="button"
            onClick={() => setForkDone((f) => ({ ...f, payment: !f.payment }))}
            className={`flex-1 rounded-lg border p-2 text-xs font-bold ${
              forkDone.payment ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-200 bg-slate-50"
            }`}
          >
            {forkDone.payment ? "✓ Verify UPI" : "Run Verify UPI"}
          </button>
        </div>
        <div className={`rounded-lg p-2.5 text-center text-xs font-bold ${
          forkDone.stock && forkDone.payment ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-600"
        }`}>
          {forkDone.stock && forkDone.payment ? "JOIN BARRIER PASSED → Dispatch Order!" : "⏸ Join Synchronizing Parallel Branches..."}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <h4 className="text-sm font-bold text-slate-900">State Machine Simulator (Order Lifecycle)</h4>
        <div className="rounded-lg bg-indigo-950 p-3 text-center text-sm font-bold text-sky-300">
          Current State: [{state}]
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["Placed", "Paid", "Packed", "Delivered", "Cancelled"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setState(s)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                state === s ? "bg-indigo-600 text-white" : "border border-slate-200 text-slate-700"
              }`}
            >
              Trigger → {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S27: Sequence Diagram Top-to-Bottom Animated Message Lifeline              */
/* -------------------------------------------------------------------------- */
function SequenceLifelineLab() {
  const [msg, setMsg] = useState(0);
  const messages = [
    { from: "Student", to: "PortalUI", label: "1. submitDoubt(subject, text)", ret: false },
    { from: "PortalUI", to: "ServerAction", label: "2. POST createDoubtAction()", ret: false },
    { from: "ServerAction", to: "PrismaDB", label: "3. INSERT INTO doubts", ret: false },
    { from: "PrismaDB", to: "ServerAction", label: "4. return doubtId #108", ret: true },
    { from: "ServerAction", to: "PortalUI", label: "5. 200 OK · Revalidate UI", ret: true },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Animated UML Sequence Diagram (Top-to-Bottom Time Flow)
          </h4>
          <p className="text-xs text-slate-500">Step through synchronous request arrows & dashed return arrows across 4 lifelines.</p>
        </div>
        <button
          type="button"
          onClick={() => setMsg((m) => (m + 1) % messages.length)}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          Step Message ({msg + 1}/{messages.length}) →
        </button>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-950 p-4">
        <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold text-sky-300">
          {["Student", "PortalUI", "ServerAction", "PrismaDB"].map((actor) => (
            <div key={actor} className="rounded border border-slate-700 bg-slate-900 py-1.5">
              :{actor}
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {messages.map((m, idx) => (
            <button
              key={m.label}
              type="button"
              onClick={() => setMsg(idx)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-xs transition ${
                idx === msg
                  ? "bg-indigo-600 text-white font-bold shadow"
                  : idx < msg
                  ? "bg-slate-800 text-emerald-300"
                  : "bg-slate-900/60 text-slate-500"
              }`}
            >
              <span>{m.from} {m.ret ? "⇠--" : "───►"} {m.to}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S40: Interactive Gantt Bar + "+3 Day Delay Slippage Injection"            */
/* -------------------------------------------------------------------------- */
function GanttSlippageLab() {
  const [delayed, setDelayed] = useState(false);
  const shift = delayed ? 3 : 0;

  const bars = [
    { name: "T1 · Requirements", start: 1, len: 3, dep: false, color: "bg-indigo-500" },
    { name: "T2 · UI + API Build", start: 4 + shift, len: 4, dep: true, color: delayed ? "bg-rose-500" : "bg-emerald-500" },
    { name: "T3 · Testing & QA", start: 8 + shift, len: 3, dep: true, color: delayed ? "bg-rose-500" : "bg-amber-500" },
    { name: "T4 · Production Go-Live", start: 11 + shift, len: 2, dep: true, color: delayed ? "bg-rose-600" : "bg-sky-500" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Interactive Gantt Timeline & Ripple Delay Simulator
          </h4>
          <p className="text-xs text-slate-500">Inject a 3-day API delay and observe every dependent bar slip right!</p>
        </div>
        <button
          type="button"
          onClick={() => setDelayed((d) => !d)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
            delayed ? "bg-rose-600 text-white" : "bg-amber-500 text-white hover:bg-amber-600"
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {delayed ? "Clear Delay Shock" : "Inject +3 Day Delay on T1"}
        </button>
      </div>
      <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
        {bars.map((b) => (
          <div key={b.name} className="grid grid-cols-12 items-center gap-2 text-xs">
            <div className="col-span-4 font-semibold text-slate-700">{b.name}</div>
            <div
              className="col-span-8 gap-0.5 rounded bg-slate-100 p-1"
              style={{ display: "grid", gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}
            >
              <div
                style={{ gridColumn: `${b.start} / span ${b.len}` }}
                className={`${b.color} rounded px-1.5 py-1 text-[10px] font-bold text-white transition-all duration-300`}
              >
                Days {b.start}–{b.start + b.len - 1}
              </div>
            </div>
          </div>
        ))}
        <div className="pt-1 text-xs font-semibold text-slate-600">
          Projected Release Day: <strong className={delayed ? "text-rose-600" : "text-emerald-600"}>Day {12 + shift}</strong>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Router Export                                                              */
/* -------------------------------------------------------------------------- */
export function ProcessAnimationArena({ sessionNumber }: { sessionNumber: number }) {
  switch (sessionNumber) {
    case 4:
      return <SdlcConveyorLab />;
    case 6:
      return <WaterfallVsIncrementalLab />;
    case 7:
      return <SpiralPrototypeLab />;
    case 8:
      return <CostOfChangeLab />;
    case 9:
      return <ScrumBoardLab />;
    case 10:
      return <RequirementTelephoneLab />;
    case 21:
      return <ArchitecturePacketLab />;
    case 26:
      return <ActivityStateLab />;
    case 27:
      return <SequenceLifelineLab />;
    case 40:
      return <GanttSlippageLab />;
    default:
      return <SdlcConveyorLab />;
  }
}
