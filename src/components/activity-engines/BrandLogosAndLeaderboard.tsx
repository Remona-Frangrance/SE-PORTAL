"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Crown, Medal, RefreshCw, Trophy } from "lucide-react";

/* ============================================================================
   AUTHENTIC HIGH-RES VECTOR LOGOS FOR REAL SOFTWARE & SYSTEM TOOLS
============================================================================ */
export type BrandId =
  | "chrome"
  | "whatsapp"
  | "instagram"
  | "vscode"
  | "spotify"
  | "excel"
  | "zoom"
  | "zomato"
  | "windows"
  | "linux"
  | "android"
  | "nvidia"
  | "bios"
  | "gcc"
  | "postgres"
  | "docker";

export function BrandLogo({ brand, size = "lg" }: { brand: BrandId; size?: "sm" | "lg" }) {
  const dim = size === "sm" ? "h-10 w-10 rounded-xl" : "h-20 w-20 rounded-2xl";

  return (
    <div className={`relative flex ${dim} shrink-0 items-center justify-center overflow-hidden shadow-md`}>
      {brand === "chrome" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-white p-1.5">
          <circle cx="32" cy="32" r="28" fill="#4285F4" />
          <path d="M32 4A28 28 0 0 1 56.2 18H32z" fill="#EA4335" />
          <path d="M56.2 18A28 28 0 0 1 32 60l11-19.5A12 12 0 0 0 44 32c0-5-3-9.5-7.6-11.2L56.2 18z" fill="#FBBC05" />
          <path d="M7.8 18A28 28 0 0 0 32 60l11-19.5A12 12 0 0 1 20 32c0-2.5.7-4.8 2-6.8L7.8 18z" fill="#34A853" />
          <circle cx="32" cy="32" r="11" fill="#fff" />
          <circle cx="32" cy="32" r="8.5" fill="#4285F4" />
        </svg>
      )}
      {brand === "whatsapp" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#25D366] p-2">
          <path
            d="M32 10c-12.1 0-22 9.5-22 21.2 0 4.6 1.5 8.9 4.2 12.4L11 54l10.8-2.8c3.1 1.7 6.6 2.6 10.2 2.6 12.1 0 22-9.5 22-21.2S44.1 10 32 10z"
            fill="none"
            stroke="#fff"
            strokeWidth="4.2"
          />
          <path
            d="M25 23c1.5 0 2.6 2.6 3.2 4 .5 1.1-.7 2-1.4 2.8-.6.7 1.8 3.9 3.6 5.4 1.8 1.5 4.4 2.8 5 2.1.8-.9 1.6-1.8 2.8-1.3 1.3.6 3.7 1.8 3.7 3.2 0 1.4-1.5 3.6-4.2 3.8-3.8.3-9-2.8-13-6.8-4-4-6.9-9.1-6.5-12.8.3-2.6 2.2-4.4 3.8-4.4z"
            fill="#fff"
          />
        </svg>
      )}
      {brand === "instagram" && (
        <svg viewBox="0 0 64 64" className="h-full w-full" style={{ background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" }}>
          <rect x="14" y="14" width="36" height="36" rx="10" fill="none" stroke="#fff" strokeWidth="4" />
          <circle cx="32" cy="32" r="8.5" fill="none" stroke="#fff" strokeWidth="4" />
          <circle cx="43" cy="21" r="2.6" fill="#fff" />
        </svg>
      )}
      {brand === "vscode" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#1e1e1e] p-2">
          <path d="M46 10L56 15v34l-10 5V10z" fill="#007ACC" />
          <path d="M46 10L20 35l-8-6-4 3 10 10 28-23V10z" fill="#1F9CF0" />
          <path d="M46 54L20 29l-8 6-4-3 10-10 28 23v9z" fill="#0065A9" />
        </svg>
      )}
      {brand === "spotify" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#1DB954] p-2">
          <path d="M16 25c11-3.5 23-2.8 33 2.5" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M18 34c9.5-2.8 19.5-2.2 28 2.2" fill="none" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M21 43c7.5-2 15.5-1.5 22 1.8" fill="none" stroke="#0f172a" strokeWidth="3.6" strokeLinecap="round" />
        </svg>
      )}
      {brand === "excel" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#107C41] p-2">
          <rect x="24" y="12" width="28" height="40" rx="3" fill="#33C481" />
          <rect x="8" y="16" width="28" height="32" rx="4" fill="#185C37" />
          <path d="M16 24l12 16M28 24L16 40" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      )}
      {brand === "zoom" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#2D8CFF] p-2">
          <rect x="10" y="20" width="30" height="24" rx="5" fill="#fff" />
          <path d="M43 26l11-6v24l-11-6V26z" fill="#fff" />
        </svg>
      )}
      {brand === "zomato" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#E23744] p-2">
          <text x="32" y="42" textAnchor="middle" fill="#fff" fontSize="34" fontWeight="900" fontStyle="italic">Z</text>
        </svg>
      )}
      {brand === "windows" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#0f172a] p-2.5">
          <rect x="8" y="8" width="22" height="22" rx="2" fill="#00A4EF" />
          <rect x="34" y="8" width="22" height="22" rx="2" fill="#00A4EF" />
          <rect x="8" y="34" width="22" height="22" rx="2" fill="#00A4EF" />
          <rect x="34" y="34" width="22" height="22" rx="2" fill="#00A4EF" />
        </svg>
      )}
      {brand === "linux" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#18181b] p-2">
          <ellipse cx="32" cy="36" rx="16" ry="20" fill="#fafafa" />
          <circle cx="32" cy="18" r="11" fill="#3f3f46" />
          <circle cx="28" cy="16" r="2.2" fill="#fff" />
          <circle cx="36" cy="16" r="2.2" fill="#fff" />
          <polygon points="27,21 37,21 32,26" fill="#f59e0b" />
          <ellipse cx="23" cy="54" rx="6" ry="3.5" fill="#f59e0b" />
          <ellipse cx="41" cy="54" rx="6" ry="3.5" fill="#f59e0b" />
        </svg>
      )}
      {brand === "android" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#073042] p-2">
          <path d="M16 36a16 16 0 0 1 32 0z" fill="#3DDC84" />
          <circle cx="25" cy="29" r="2.3" fill="#073042" />
          <circle cx="39" cy="29" r="2.3" fill="#073042" />
          <path d="M21 15l4 7M43 15l-4 7" stroke="#3DDC84" strokeWidth="3" strokeLinecap="round" />
          <rect x="18" y="39" width="28" height="14" rx="4" fill="#3DDC84" />
        </svg>
      )}
      {brand === "nvidia" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#111827] p-2">
          <rect x="8" y="14" width="48" height="36" rx="6" fill="#76B900" />
          <path d="M16 32c5-9 18-11 27-4-4 9-17 11-27 4z" fill="#111827" />
          <circle cx="32" cy="32" r="4.5" fill="#76B900" />
        </svg>
      )}
      {brand === "bios" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#1e293b] p-2">
          <rect x="18" y="18" width="28" height="28" rx="4" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="3" />
          <path d="M24 8v10M32 8v10M40 8v10M24 46v10M32 46v10M40 46v10M8 24h10M8 32h10M8 40h10M46 24h10M46 32h10M46 40h10" stroke="#94a3b8" strokeWidth="3" />
          <text x="32" y="36" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="bold">UEFI</text>
        </svg>
      )}
      {brand === "gcc" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#312e81] p-2">
          <text x="32" y="38" textAnchor="middle" fill="#a5b4fc" fontSize="20" fontWeight="900" fontFamily="monospace">{`{01}`}</text>
          <text x="32" y="52" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">GCC</text>
        </svg>
      )}
      {brand === "postgres" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#336791] p-2">
          <ellipse cx="32" cy="20" rx="18" ry="7" fill="none" stroke="#fff" strokeWidth="3.5" />
          <path d="M14 20v24c0 4 8 7 18 7s18-3 18-7V20" fill="none" stroke="#fff" strokeWidth="3.5" />
          <path d="M14 32c0 4 8 7 18 7s18-3 18-7" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
        </svg>
      )}
      {brand === "docker" && (
        <svg viewBox="0 0 64 64" className="h-full w-full bg-[#0db7ed] p-2">
          <path d="M10 35h40c0 10-9 16-21 16-11 0-19-6-19-16z" fill="#fff" />
          <rect x="16" y="25" width="7" height="7" rx="1" fill="#fff" />
          <rect x="25" y="25" width="7" height="7" rx="1" fill="#fff" />
          <rect x="34" y="25" width="7" height="7" rx="1" fill="#fff" />
          <rect x="25" y="16" width="7" height="7" rx="1" fill="#fff" />
        </svg>
      )}
    </div>
  );
}

/* ============================================================================
   SHARED LIVE CLASS LEADERBOARD (Visible to ALL students!)
============================================================================ */
interface LeaderboardRow {
  id: string;
  votes: number;
  title: string | null;
  payload: Record<string, unknown>;
  student?: { name: string; rollNo: string | null };
}

export function LiveClassLeaderboard({
  sessionId,
  kind,
  title = "Live Class Leaderboard",
  refreshTrigger = 0,
}: {
  sessionId: string;
  kind: string;
  title?: string;
  refreshTrigger?: number;
}) {
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchBoard() {
    if (typeof document !== "undefined" && document.hidden) return;
    const res = await fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=${encodeURIComponent(kind)}`);
    if (res.ok) {
      const json = await res.json();
      setRows(json.entries ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchBoard();
    const id = setInterval(fetchBoard, 12000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, kind, refreshTrigger]);

  return (
    <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/70 via-white to-orange-50/40 p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-lg font-extrabold text-slate-900">{title}</h4>
            <p className="text-xs font-semibold text-slate-500">Live scores visible to the entire class</p>
          </div>
        </div>
        <button
          type="button"
          onClick={fetchBoard}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-amber-50"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading class standings...</p>
      ) : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-amber-300 bg-white p-5 text-center text-sm font-semibold text-slate-600">
          Play the round above and submit your score to claim #1 on the class leaderboard!
        </div>
      ) : (
        <div className="space-y-2">
          {rows.slice(0, 12).map((r, idx) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-bold ${
                idx === 0
                  ? "border-amber-400 bg-gradient-to-r from-amber-100 to-yellow-50 text-amber-950"
                  : idx === 1
                    ? "border-slate-300 bg-slate-100 text-slate-900"
                    : idx === 2
                      ? "border-orange-300 bg-orange-50 text-orange-950"
                      : "border-slate-200 bg-white text-slate-800"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black shadow-sm">
                  {idx === 0 ? <Crown className="h-4 w-4 text-amber-500" /> : idx < 3 ? <Medal className="h-4 w-4 text-slate-600" /> : `#${idx + 1}`}
                </span>
                <div className="truncate">
                  <div className="truncate font-extrabold">{r.student?.name ?? "Student"}</div>
                  <div className="text-xs font-medium text-slate-500">
                    {r.student?.rollNo ?? ""} {r.title ? `· ${r.title}` : ""}
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-xl bg-slate-900 px-3.5 py-1.5 text-sm font-black text-amber-300">
                {r.votes} pts
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
