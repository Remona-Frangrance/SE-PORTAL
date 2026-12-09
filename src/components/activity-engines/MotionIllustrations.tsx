"use client";

import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/* S1: Bespoke Illustrated SVG Artwork for Software Sorting Cards             */
/* -------------------------------------------------------------------------- */
export function SoftwareCardIllustration({ cardId }: { cardId: string }) {
  const num = Number(cardId.replace("c", "")) || 1;
  // Deterministic visual families across all 20 cards
  const kind =
    [4, 10, 16].includes(num)
      ? "hardware"
      : [2, 8, 13, 18].includes(num)
        ? "system"
        : [3, 7, 11, 15, 20].includes(num)
          ? "embedded"
          : [5, 9, 17].includes(num)
            ? "ai"
            : "app";

  const bgMap = {
    app: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20 border-emerald-400/40 text-emerald-300",
    system: "from-indigo-500/25 via-blue-500/10 to-slate-800 border-indigo-400/40 text-indigo-300",
    embedded: "from-amber-500/25 via-orange-500/10 to-slate-800 border-amber-400/40 text-amber-300",
    ai: "from-violet-500/25 via-fuchsia-500/10 to-slate-800 border-violet-400/40 text-violet-300",
    hardware: "from-rose-500/25 via-red-500/10 to-slate-800 border-rose-400/40 text-rose-300",
  }[kind];

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`relative flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border bg-gradient-to-br ${bgMap} shadow-lg`}
    >
      {kind === "app" && (
        <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
          <rect x="20" y="10" width="40" height="60" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
          <rect x="26" y="18" width="28" height="16" rx="4" fill="#10b981" fillOpacity="0.3" stroke="#6ee7b7" strokeWidth="1.5" />
          <motion.circle cx="40" cy="26" r="4" fill="#34d399" animate={{ scale: [1, 1.35, 1] }} transition={{ repeat: Infinity, duration: 2 }} />
          <rect x="26" y="40" width="12" height="10" rx="2" fill="#38bdf8" fillOpacity="0.4" />
          <rect x="42" y="40" width="12" height="10" rx="2" fill="#a78bfa" fillOpacity="0.4" />
          <rect x="33" y="58" width="14" height="3" rx="1.5" fill="#64748b" />
        </svg>
      )}
      {kind === "system" && (
        <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
          <circle cx="40" cy="40" r="26" stroke="#818cf8" strokeWidth="2" strokeDasharray="6 4" />
          <motion.g
            style={{ originX: "40px", originY: "40px" }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          >
            <circle cx="40" cy="40" r="17" stroke="#60a5fa" strokeWidth="3" strokeDasharray="10 6" />
          </motion.g>
          <rect x="31" y="31" width="18" height="18" rx="4" fill="#4f46e5" stroke="#c7d2fe" strokeWidth="2" />
          <circle cx="40" cy="40" r="4" fill="#fff" />
        </svg>
      )}
      {kind === "embedded" && (
        <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
          <rect x="22" y="22" width="36" height="36" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <rect x="30" y="30" width="20" height="20" rx="3" fill="#f59e0b" fillOpacity="0.3" />
          <path d="M28 12v10M40 12v10M52 12v10M28 58v10M40 58v10M52 58v10M12 28h10M12 40h10M12 52h10M58 28h10M58 40h10M58 52h10" stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" />
          <motion.circle cx="40" cy="40" r="5" fill="#fbbf24" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2 }} />
        </svg>
      )}
      {kind === "ai" && (
        <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
          <circle cx="20" cy="24" r="5" fill="#c084fc" />
          <circle cx="20" cy="56" r="5" fill="#c084fc" />
          <circle cx="42" cy="18" r="5" fill="#38bdf8" />
          <circle cx="42" cy="40" r="6" fill="#a855f7" />
          <circle cx="42" cy="62" r="5" fill="#38bdf8" />
          <circle cx="62" cy="40" r="6" fill="#34d399" />
          <path d="M25 24L37 18M25 24L36 40M25 56L36 40M25 56L37 62M48 18L57 38M48 40L56 40M48 62L57 42" stroke="#a78bfa" strokeWidth="2" strokeOpacity="0.7" />
          <motion.circle cx="51" cy="40" r="3" fill="#fff" animate={{ cx: [22, 42, 62] }} transition={{ repeat: Infinity, duration: 1.8 }} />
        </svg>
      )}
      {kind === "hardware" && (
        <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
          <rect x="24" y="18" width="32" height="48" rx="6" fill="#0f172a" stroke="#fb7185" strokeWidth="2.5" />
          <rect x="33" y="11" width="14" height="7" rx="2" fill="#fda4af" />
          <motion.rect x="29" y="28" width="22" height="32" rx="3" fill="#e11d48" fillOpacity="0.45" animate={{ opacity: [0.4, 0.85, 0.4] }} transition={{ repeat: Infinity, duration: 2 }} />
          <path d="M41 33l-5 10h6l-3 10 8-12h-6l3-8z" fill="#fef08a" />
        </svg>
      )}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* S2: Crisis Museum Disaster Diorama SVGs                                    */
/* -------------------------------------------------------------------------- */
export function DisasterDioramaSvg({ id }: { id: string }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4 flex items-center justify-center">
      <svg viewBox="0 0 220 110" className="h-28 w-56" fill="none">
        {id === "f1" && (
          <>
            <path d="M20 95 Q85 88 125 24" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
            <motion.g animate={{ rotate: [0, 35, 75], x: [0, 12, 18], y: [0, -10, 8] }} transition={{ repeat: Infinity, duration: 3 }}>
              <path d="M115 35 L130 15 L140 38 Z" fill="#f43f5e" />
            </motion.g>
            <text x="15" y="25" fill="#fda4af" fontSize="11" fontWeight="bold">INT16 OVERFLOW</text>
          </>
        )}
        {id === "f2" && (
          <>
            <rect x="25" y="20" width="60" height="70" rx="8" stroke="#f59e0b" strokeWidth="2" />
            <motion.line x1="85" y1="55" x2="185" y2="55" stroke="#f43f5e" strokeWidth="6" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 0.9 }} />
            <text x="105" y="38" fill="#fda4af" fontSize="11" fontWeight="bold">RACE CONDITION</text>
          </>
        )}
        {(id === "f3" || id === "f4" || id === "f5" || id === "f6") && (
          <>
            <line x1="20" y1="90" x2="200" y2="90" stroke="#475569" strokeWidth="2" />
            <motion.polyline
              fill="none"
              stroke="#f43f5e"
              strokeWidth="4"
              points={id === "f3" ? "20,25 70,28 110,85 190,88" : id === "f6" ? "20,75 80,75 110,20 150,82 195,82" : "25,70 65,65 110,25 155,75 195,20"}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
            />
            <text x="24" y="20" fill="#fda4af" fontSize="11" fontWeight="bold">
              {id === "f3" ? "-$440M / 45m" : id === "f4" ? "1999 -> 1900" : id === "f5" ? "8.5M BSOD" : "100x PEAK SPIKE"}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S4: Animated SDLC Conveyor Telemetry Track ("Online Fee Receipt" Packet)   */
/* -------------------------------------------------------------------------- */
export function SdlcTelemetryConveyor({ activeStep }: { activeStep: number }) {
  const nodes = ["Comm", "Plan", "Model", "Code", "Deploy", "Maintain"];
  const xCoords = [60, 180, 300, 420, 540, 660];
  const targetX = xCoords[activeStep] ?? 60;

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-inner">
      <svg viewBox="0 0 720 150" className="w-full min-w-[580px] h-36">
        <line x1="60" y1="86" x2="660" y2="86" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
        <motion.line
          x1="60"
          y1="86"
          animate={{ x2: targetX }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          stroke="#38bdf8"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Animated Traveling Receipt Artifact */}
        <motion.g
          animate={{ x: targetX }}
          transition={{ type: "spring", stiffness: 110, damping: 16 }}
        >
          <rect x="-42" y="10" width="84" height="32" rx="8" fill="#0ea5e9" />
          <text x="0" y="30" textAnchor="middle" fill="#082f49" fontSize="11.5" fontWeight="bold">
            🧾 Fee Receipt
          </text>
          <line x1="0" y1="42" x2="0" y2="62" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
        </motion.g>

        {nodes.map((n, i) => {
          const cx = xCoords[i];
          const done = i <= activeStep;
          const active = i === activeStep;
          return (
            <g key={n}>
              {active && (
                <motion.circle
                  cx={cx}
                  cy="86"
                  r="28"
                  fill="#38bdf8"
                  fillOpacity="0.2"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                />
              )}
              <circle
                cx={cx}
                cy="86"
                r="20"
                fill={active ? "#4f46e5" : done ? "#059669" : "#1e293b"}
                stroke={done ? "#a5f3fc" : "#475569"}
                strokeWidth="2.5"
              />
              <text x={cx} y="90" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">
                {i + 1}
              </text>
              <text x={cx} y="128" textAnchor="middle" fill={active ? "#38bdf8" : "#cbd5e1"} fontSize="13" fontWeight="bold">
                {n}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S21: ByteByteGo-Style Animated System Architecture Laser Topology          */
/* -------------------------------------------------------------------------- */
export function ArchitectureLaserSvg({
  arch,
  hop,
}: {
  arch: "mvc" | "layered" | "micro";
  hop: number;
}) {
  const labels =
    arch === "mvc"
      ? ["Browser", "Controller", "Model + DB", "View Engine"]
      : arch === "layered"
        ? ["UI Tier", "API Layer", "Domain Logic", "Postgres DB"]
        : ["Gateway", "Auth Svc", "Order Svc", "Event Bus"];

  const xs = [85, 255, 425, 595];
  const pktX = xs[hop] ?? 85;

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-5">
      <svg viewBox="0 0 680 155" className="w-full min-w-[540px] h-36">
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={xs[i] + 55}
            y1="82"
            x2={xs[i + 1] - 55}
            y2="82"
            stroke={i < hop ? "#34d399" : "#334155"}
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
        ))}

        {/* Moving Glowing Request Beam */}
        <motion.circle
          cy="82"
          r="9"
          fill="#38bdf8"
          animate={{ cx: pktX }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        />

        {labels.map((lbl, i) => {
          const cx = xs[i];
          const isNow = i === hop;
          return (
            <g key={lbl}>
              <motion.rect
                x={cx - 56}
                y="52"
                width="112"
                height="60"
                rx="14"
                fill={isNow ? "#312e81" : "#0f172a"}
                stroke={isNow ? "#38bdf8" : "#475569"}
                strokeWidth={isNow ? 3 : 1.8}
                animate={{ scale: isNow ? 1.06 : 1 }}
              />
              <text x={cx} y="87" textAnchor="middle" fill="#f8fafc" fontSize="13.5" fontWeight="bold">
                {lbl}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S26: Animated Finite State Automaton SVG (Vending Machine)                 */
/* -------------------------------------------------------------------------- */
export function VendingAutomatonSvg({
  state,
}: {
  state: "IDLE" | "HAS_COIN" | "DISPENSING" | "OUT_OF_STOCK";
}) {
  const nodes: { id: typeof state; x: number; y: number; color: string }[] = [
    { id: "IDLE", x: 110, y: 80, color: "#6366f1" },
    { id: "HAS_COIN", x: 310, y: 40, color: "#0ea5e9" },
    { id: "DISPENSING", x: 510, y: 80, color: "#10b981" },
    { id: "OUT_OF_STOCK", x: 310, y: 145, color: "#e11d48" },
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <svg viewBox="0 0 640 185" className="w-full min-w-[520px] h-44">
        <path d="M 165 65 Q 230 35 255 42" stroke="#475569" strokeWidth="2.5" fill="none" />
        <path d="M 365 42 Q 430 45 455 68" stroke="#475569" strokeWidth="2.5" fill="none" />
        <path d="M 455 95 Q 310 120 165 92" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
        <path d="M 465 102 L 360 142" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 4" fill="none" />

        {nodes.map((n) => {
          const active = n.id === state;
          return (
            <g key={n.id}>
              {active && (
                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r="48"
                  fill={n.color}
                  fillOpacity="0.22"
                  animate={{ scale: [1, 1.18, 1] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                />
              )}
              <rect
                x={n.x - 62}
                y={n.y - 24}
                width="124"
                height="48"
                rx="24"
                fill={active ? n.color : "#0f172a"}
                stroke={active ? "#fff" : "#475569"}
                strokeWidth={active ? 3 : 1.5}
              />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="bold">
                {n.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S35: Live Request Particle Stream & Server Queue Simulator                 */
/* -------------------------------------------------------------------------- */
export function ServerLoadStreamSvg({ users }: { users: number }) {
  const particleCount = Math.min(18, Math.max(3, Math.round(users / 55)));
  const speed = Math.max(0.45, 2.2 - (users / 1000) * 1.6);
  const statusColor = users > 650 ? "#f43f5e" : users > 320 ? "#f59e0b" : "#10b981";

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <svg viewBox="0 0 640 120" className="w-full min-w-[480px] h-28">
        <rect x="20" y="25" width="110" height="70" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
        <text x="75" y="55" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="bold">{users} Users</text>
        <text x="75" y="75" textAnchor="middle" fill="#38bdf8" fontSize="11">Incoming Req</text>

        {Array.from({ length: particleCount }).map((_, idx) => (
          <motion.circle
            key={idx}
            cy={38 + ((idx * 17) % 46)}
            r="4.5"
            fill={statusColor}
            animate={{ cx: [145, 430], opacity: [0, 1, 1, 0] }}
            transition={{ repeat: Infinity, duration: speed, delay: (idx * speed) / particleCount, ease: "linear" }}
          />
        ))}

        {/* Queue Buffer */}
        <rect x="440" y="20" width="175" height="80" rx="14" fill="#0f172a" stroke={statusColor} strokeWidth="3" />
        <text x="527" y="52" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">
          {users > 650 ? "🔥 QUEUE OVERFLOW" : users > 320 ? "⚠ QUEUE BUILDING" : "⚡ FAST THREAD POOL"}
        </text>
        <rect x="460" y="68" width="135" height="14" rx="7" fill="#1e293b" />
        <motion.rect
          x="460"
          y="68"
          height="14"
          rx="7"
          fill={statusColor}
          animate={{ width: Math.min(135, Math.round((users / 1000) * 135)) }}
        />
      </svg>
    </div>
  );
}
