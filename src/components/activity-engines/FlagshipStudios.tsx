"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Coins,
  Cpu,
  Eye,
  EyeOff,
  Flame,
  Gavel,
  GitBranch,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  ThumbsUp,
  Trophy,
  XCircle,
} from "lucide-react";
import type { EngineMistakeHandler } from "@/lib/engine-types";
import { postSharedEntryAction, upvoteSharedEntryAction } from "@/actions/activity-live";
import { BrandLogo, LiveClassLeaderboard, type BrandId } from "./BrandLogosAndLeaderboard";
import { DisasterDioramaSvg } from "./MotionIllustrations";
import { S2_FAILURE_CARDS } from "@/lib/session-engines-data";

/* ============================================================================
   S1 FLAGSHIP STUDIO: REAL APP LOGOS + SYSTEM VS APPLICATION GAME + PITCH WALL
============================================================================ */
interface AppTile {
  id: BrandId;
  name: string;
  tagline: string;
  category: "APPLICATION" | "SYSTEM";
  explanation: string;
}

const S1_APP_TILES: AppTile[] = [
  { id: "chrome", name: "Google Chrome", tagline: "Web browser for end users", category: "APPLICATION", explanation: "End-user web browsing application running on top of the OS." },
  { id: "windows", name: "Windows 11 OS", tagline: "Manages CPU, RAM & file system", category: "SYSTEM", explanation: "Core Operating System coordinating hardware & running all apps." },
  { id: "whatsapp", name: "WhatsApp", tagline: "Encrypted messaging & calls", category: "APPLICATION", explanation: "Consumer communication application built for end users." },
  { id: "linux", name: "Linux Kernel", tagline: "Open-source OS kernel & scheduler", category: "SYSTEM", explanation: "System-level OS kernel powering cloud servers, Android & containers." },
  { id: "vscode", name: "VS Code", tagline: "Code editor IDE for developers", category: "APPLICATION", explanation: "Productivity desktop application used by programmers." },
  { id: "bios", name: "BIOS / UEFI", tagline: "Motherboard power-on hardware boot", category: "SYSTEM", explanation: "Low-level system firmware initializing hardware before the OS loads." },
  { id: "spotify", name: "Spotify", tagline: "Music streaming & playlists", category: "APPLICATION", explanation: "Media streaming application software." },
  { id: "nvidia", name: "NVIDIA Driver", tagline: "GPU hardware communication bridge", category: "SYSTEM", explanation: "Device driver (System Software) bridging OS calls directly to GPU silicon." },
  { id: "excel", name: "Microsoft Excel", tagline: "Spreadsheets, charts & pivot tables", category: "APPLICATION", explanation: "Business office application software." },
  { id: "gcc", name: "GCC Compiler", tagline: "Translates C/C++ into CPU binary", category: "SYSTEM", explanation: "Language processor toolchain (System Software) generating machine code." },
  { id: "instagram", name: "Instagram", tagline: "Photo feeds & short reels", category: "APPLICATION", explanation: "Social media end-user mobile & web application." },
  { id: "postgres", name: "PostgreSQL Engine", tagline: "ACID relational DBMS daemon", category: "SYSTEM", explanation: "System infrastructure daemon managing disks, locks & SQL queries." },
  { id: "zoom", name: "Zoom Meetings", tagline: "HD live video conferencing", category: "APPLICATION", explanation: "Real-time end-user video communication application." },
  { id: "android", name: "Android OS", tagline: "Mobile OS runtime & ART VM", category: "SYSTEM", explanation: "Mobile operating system managing phone sensors, battery & app sandboxes." },
  { id: "zomato", name: "Zomato", tagline: "Campus & city food ordering", category: "APPLICATION", explanation: "E-commerce consumer application." },
  { id: "docker", name: "Docker Engine", tagline: "OS-level container virtualization", category: "SYSTEM", explanation: "System virtualization daemon isolating Linux cgroups & namespaces." },
];

export function SortingHatGameArena({
  sessionId,
  onMistake,
}: { sessionId: string } & EngineMistakeHandler) {
  const [sortedMap, setSortedMap] = useState<Record<string, "APPLICATION" | "SYSTEM">>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [lbRefresh, setLbRefresh] = useState(0);

  // Pitch Wall state
  const [pitchText, setPitchText] = useState("");
  const [pitches, setPitches] = useState<{ id: string; title: string | null; votes: number; student?: { name: string } }[]>([]);

  async function loadPitches() {
    const res = await fetch(`/api/activity-board?sessionId=${encodeURIComponent(sessionId)}&kind=ENGINE_K_S1`);
    if (res.ok) setPitches((await res.json()).entries ?? []);
  }

  useEffect(() => {
    loadPitches();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const current = S1_APP_TILES[activeIdx] ?? S1_APP_TILES[0];
  const remaining = S1_APP_TILES.filter((t) => !sortedMap[t.id]);
  const appTray = S1_APP_TILES.filter((t) => sortedMap[t.id] === "APPLICATION");
  const sysTray = S1_APP_TILES.filter((t) => sortedMap[t.id] === "SYSTEM");

  async function classify(choice: "APPLICATION" | "SYSTEM") {
    const right = current.category === choice;
    let nextScore = score;
    if (right) {
      const gained = 100 + streak * 25;
      nextScore = score + gained;
      setScore(nextScore);
      setStreak((s) => s + 1);
      setSortedMap((m) => ({ ...m, [current.id]: choice }));
      setFeedback({ ok: true, msg: `+${gained} pts! ${current.name} is ${choice === "APPLICATION" ? "Application Software" : "System Software"} — ${current.explanation}` });
      const nextUnplaced = S1_APP_TILES.findIndex((t, i) => i > activeIdx && !sortedMap[t.id]);
      const wrap = S1_APP_TILES.findIndex((t) => t.id !== current.id && !sortedMap[t.id]);
      if (nextUnplaced >= 0) setActiveIdx(nextUnplaced);
      else if (wrap >= 0) setActiveIdx(wrap);
    } else {
      setStreak(0);
      nextScore = Math.max(0, score - 25);
      setScore(nextScore);
      setFeedback({ ok: false, msg: `Oops (-25 pts)! Why? ${current.explanation}` });
      onMistake({
        engine: "S1 · Software Sorting Hat",
        prompt: `${current.name} (${current.tagline})`,
        picked: choice,
        expected: current.category,
        reason: current.explanation,
      });
    }

    // Save score live when finishing or reaching milestones
    if (Object.keys(sortedMap).length + (right ? 1 : 0) === S1_APP_TILES.length || (right && (Object.keys(sortedMap).length + 1) % 4 === 0)) {
      await postSharedEntryAction({
        sessionId,
        kind: "LEADERBOARD_S1",
        title: `${Object.keys(sortedMap).length + (right ? 1 : 0)}/16 Classified`,
        payload: { score: nextScore },
      });
      setLbRefresh((r) => r + 1);
    }
  }

  return (
    <div className="space-y-8">
      {/* Dark Studio OS Game Deck */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 text-white shadow-xl border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
              Live Classification Game · 16 Real Logos
            </span>
            <h3 className="mt-1.5 text-2xl sm:text-3xl font-black tracking-tight">
              Application Software vs. System Software
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {streak >= 2 && (
              <motion.span
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-500 px-3.5 py-2 text-sm font-black text-slate-950"
              >
                <Flame className="h-4 w-4 fill-slate-950" /> {streak}× Streak!
              </motion.span>
            )}
            <div className="rounded-2xl bg-white/10 px-4 py-2 text-base font-black text-emerald-300">
              Score: {score} pts
            </div>
            <button
              type="button"
              onClick={async () => {
                await postSharedEntryAction({
                  sessionId,
                  kind: "LEADERBOARD_S1",
                  title: `${Object.keys(sortedMap).length}/16 Classified`,
                  payload: { score },
                });
                setLbRefresh((r) => r + 1);
              }}
              className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-black text-slate-950 hover:bg-amber-300"
            >
              Post Score ↑
            </button>
          </div>
        </div>

        {/* Visual Logo Launchpad Selector Strip */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {S1_APP_TILES.map((tile, idx) => {
            const done = sortedMap[tile.id];
            const isActive = idx === activeIdx;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => { setActiveIdx(idx); setFeedback(null); }}
                title={tile.name}
                className={`relative rounded-2xl p-1.5 transition ${
                  isActive
                    ? "ring-3 ring-sky-400 scale-110 bg-white/15"
                    : done
                      ? "opacity-45 hover:opacity-80"
                      : "hover:scale-105 opacity-90"
                }`}
              >
                <BrandLogo brand={tile.id} size="sm" />
              </button>
            );
          })}
        </div>

        {/* Center Game Arena: App Tray | Active Real Logo Card | System Tray */}
        <div className="grid gap-5 lg:grid-cols-12 items-stretch">
          {/* Left Dock: Application Software */}
          <div className="lg:col-span-3 rounded-2xl border-2 border-emerald-500/30 bg-emerald-950/30 p-4 flex flex-col justify-between">
            <div>
              <div className="text-sm font-extrabold text-emerald-300 uppercase tracking-wider">
                Application Software ({appTray.length})
              </div>
              <p className="text-xs text-emerald-200/70">Built for end-users (apps, browsers, tools)</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {appTray.map((t) => (
                  <div key={t.id} className="flex items-center gap-1.5 rounded-xl bg-black/40 px-2 py-1 text-xs font-bold">
                    <BrandLogo brand={t.id} size="sm" />
                    <span>{t.name.split(" ")[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            {remaining.length > 0 && (
              <button
                type="button"
                onClick={() => classify("APPLICATION")}
                className="mt-4 w-full rounded-xl bg-emerald-500 py-3.5 text-base font-black text-slate-950 shadow-lg hover:bg-emerald-400 transition"
              >
                ← Sort as APPLICATION
              </button>
            )}
          </div>

          {/* Center Spotlight Card */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            {remaining.length === 0 ? (
              <div className="w-full rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-center text-slate-950 space-y-3">
                <Trophy className="mx-auto h-12 w-12" />
                <h4 className="text-2xl font-black">All 16 Software Logos Classified!</h4>
                <p className="text-lg font-bold">Final Score: {score} pts</p>
                <button
                  type="button"
                  onClick={() => { setSortedMap({}); setScore(0); setStreak(0); setActiveIdx(0); setFeedback(null); }}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white"
                >
                  <RotateCcw className="h-4 w-4" /> Play Again
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ scale: 0.9, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="w-full rounded-3xl border border-white/15 bg-white/10 backdrop-blur p-6 sm:p-8 text-center flex flex-col items-center space-y-4"
                >
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-sky-300">
                    Remaining: {remaining.length} / 16
                  </span>
                  <BrandLogo brand={current.id} size="lg" />
                  <div>
                    <h4 className="text-2xl sm:text-3xl font-black text-white">{current.name}</h4>
                    <p className="mt-1 text-base text-slate-300">{current.tagline}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Right Dock: System Software */}
          <div className="lg:col-span-3 rounded-2xl border-2 border-indigo-500/30 bg-indigo-950/30 p-4 flex flex-col justify-between">
            <div>
              <div className="text-sm font-extrabold text-sky-300 uppercase tracking-wider">
                System Software ({sysTray.length})
              </div>
              <p className="text-xs text-sky-200/70">Runs hardware, OS, drivers, compilers & DBs</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sysTray.map((t) => (
                  <div key={t.id} className="flex items-center gap-1.5 rounded-xl bg-black/40 px-2 py-1 text-xs font-bold">
                    <BrandLogo brand={t.id} size="sm" />
                    <span>{t.name.split(" ")[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            {remaining.length > 0 && (
              <button
                type="button"
                onClick={() => classify("SYSTEM")}
                className="mt-4 w-full rounded-xl bg-sky-400 py-3.5 text-base font-black text-slate-950 shadow-lg hover:bg-sky-300 transition"
              >
                Sort as SYSTEM →
              </button>
            )}
          </div>
        </div>

        {feedback && (
          <motion.div
            key={feedback.msg}
            initial={{ opacity: 0, y: 6 }}
            animate={feedback.ok ? { opacity: 1, y: 0 } : { x: [0, -10, 10, -6, 6, 0], opacity: 1 }}
            className={`rounded-2xl px-5 py-3.5 text-base font-bold ${feedback.ok ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-200" : "bg-rose-500/20 border border-rose-400/50 text-rose-200"}`}
          >
            {feedback.msg}
          </motion.div>
        )}
      </div>

      {/* Live Class Leaderboard + Idea Pitch Wall */}
      <div className="grid gap-6 lg:grid-cols-2">
        <LiveClassLeaderboard sessionId={sessionId} kind="LEADERBOARD_S1" title="Sorting Hat Leaderboard" refreshTrigger={lbRefresh} />

        <div className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm space-y-4">
          <h4 className="text-lg font-extrabold text-slate-900">Mini-Project Pitch Wall (Live Upvotes)</h4>
          <div className="flex gap-2">
            <input value={pitchText} onChange={(e) => setPitchText(e.target.value)} placeholder="Pitch an app idea to solve a campus problem..." className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm" />
            <button
              type="button"
              onClick={async () => {
                if (pitchText.trim().length < 3) return;
                await postSharedEntryAction({ sessionId, kind: "ENGINE_K_S1", title: pitchText.trim(), payload: {} });
                setPitchText("");
                loadPitches();
              }}
              className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              Pitch ↑
            </button>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {pitches.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm">
                <div>
                  <div className="font-bold text-slate-900">{p.title}</div>
                  <div className="text-xs text-slate-500">{p.student?.name ?? "Student"}</div>
                </div>
                <button
                  type="button"
                  onClick={async () => { await upvoteSharedEntryAction({ entryId: p.id }); loadPitches(); }}
                  className="inline-flex items-center gap-1 rounded-lg bg-white border border-purple-200 px-2.5 py-1 text-xs font-bold text-purple-800"
                >
                  <ThumbsUp className="h-3.5 w-3.5" /> {p.votes}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   S2 FLAGSHIP STUDIO: SOFTWARE CRISIS MUSEUM + COURT + LEADERBOARD
============================================================================ */
export function CrisisMuseumArena({
  sessionId,
  onMistake,
}: { sessionId: string } & EngineMistakeHandler) {
  const [exhibitIdx, setExhibitIdx] = useState(0);
  const [diagnosed, setDiagnosed] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [courtVote, setCourtVote] = useState<string>("");
  const [msg, setMsg] = useState<string | null>(null);
  const [lbRefresh, setLbRefresh] = useState(0);

  const ex = S2_FAILURE_CARDS[exhibitIdx] ?? S2_FAILURE_CARDS[0];

  async function pickCause(choice: string) {
    if (diagnosed[ex.id]) return;
    const ok = choice === ex.expected;
    const nextScore = ok ? score + 150 : Math.max(0, score - 25);
    setScore(nextScore);
    if (ok) {
      setDiagnosed((d) => ({ ...d, [ex.id]: true }));
      setMsg(`✓ Case Closed (+150 pts)! ${ex.reason}`);
      await postSharedEntryAction({
        sessionId,
        kind: "LEADERBOARD_S2",
        title: `${Object.keys(diagnosed).length + 1}/6 Disasters Solved`,
        payload: { score: nextScore },
      });
      setLbRefresh((r) => r + 1);
    } else {
      setMsg(`✗ Forensic Mismatch (-25 pts). Clues point elsewhere — look at the failure trace above!`);
      onMistake({ engine: "S2 · Crisis Museum", prompt: ex.title, picked: choice, expected: ex.expected, reason: ex.reason });
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-zinc-900 to-rose-950 p-6 sm:p-8 text-white shadow-xl border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <span className="rounded-full bg-rose-500/20 border border-rose-400/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-300">
              Historical Software Failure Museum · 6 Exhibits
            </span>
            <h3 className="mt-1.5 text-2xl sm:text-3xl font-black">Investigate Each Disaster &amp; Argue the Verdict</h3>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-2 text-base font-black text-amber-300">
            Detective Score: {score} pts
          </div>
        </div>

        {/* Exhibit Selector Tabs */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {S2_FAILURE_CARDS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => { setExhibitIdx(idx); setMsg(null); }}
              className={`rounded-2xl border p-3 text-left transition ${
                idx === exhibitIdx
                  ? "border-rose-400 bg-rose-500/25 ring-2 ring-rose-400/50"
                  : diagnosed[c.id]
                    ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-200"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              <div className="text-[11px] font-bold uppercase text-rose-300">{c.metric}</div>
              <div className="mt-0.5 text-sm font-extrabold truncate">{c.title.split("(")[0]}</div>
            </button>
          ))}
        </div>

        {/* Spotlight Exhibit Diorama + Root Cause Tagging */}
        <div className="grid gap-6 lg:grid-cols-12 items-center rounded-3xl border border-white/10 bg-black/30 p-6">
          <div className="lg:col-span-5">
            <DisasterDioramaSvg id={ex.id} />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-2xl font-black text-white">{ex.title}</h4>
            <p className="text-base text-slate-300">{ex.clue}</p>
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">Tag the True Engineering Root Cause:</div>
              <div className="grid gap-2.5">
                {ex.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => pickCause(opt)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm sm:text-base font-bold transition ${
                      diagnosed[ex.id] && opt === ex.expected
                        ? "border-emerald-400 bg-emerald-500/25 text-emerald-200"
                        : "border-white/15 bg-white/5 hover:border-rose-400 hover:bg-white/10"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            {msg && <div className="rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-amber-200">{msg}</div>}
          </div>
        </div>

        {/* Crisis Court Jury Bench */}
        <div className="rounded-2xl border border-indigo-400/30 bg-indigo-950/50 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-base font-extrabold text-indigo-200">
            <Gavel className="h-5 w-5 text-amber-400" />
            Crisis Court Verdict: Who is guilty?
          </div>
          <div className="flex flex-wrap gap-2.5">
            {["Process & Missing QA Guilty", "Individual Programmer Guilty"].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setCourtVote(v);
                  void postSharedEntryAction({ sessionId, kind: "ENGINE_K_S2", title: v, payload: {} });
                }}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${courtVote === v ? "bg-amber-400 text-slate-950" : "bg-white/10 text-white hover:bg-white/20"}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <LiveClassLeaderboard sessionId={sessionId} kind="LEADERBOARD_S2" title="Crisis Museum Detective Leaderboard" refreshTrigger={lbRefresh} />
    </div>
  );
}

/* ============================================================================
   S13 FLAGSHIP STUDIO: RULE DETECTIVE · MESSY POLICY -> DECISION TREE + TABLE + SWAP-AND-BREAK GAME
============================================================================ */
export function RuleDetectiveGameArena({
  sessionId,
  onMistake,
}: { sessionId: string } & EngineMistakeHandler) {
  const [cLate, setCLate] = useState(true);       // > 7 days
  const [cReserved, setCReserved] = useState(false); // Reserved Book
  const [cVip, setCVip] = useState(false);         // Exam Week Waiver
  const [covered, setCovered] = useState<Record<string, boolean>>({ "TTF": true, "TFF": true });
  const [swapChallengePicked, setSwapChallengePicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [lbRefresh, setLbRefresh] = useState(0);

  const key = `${cLate ? "T" : "F"}${cReserved ? "T" : "F"}${cVip ? "T" : "F"}`;
  const fineOutcome = !cLate
    ? "₹0 (Grace Period)"
    : cVip
      ? "CONFLICT! Policy contradicts itself during Exam Week on Reserved Books!"
      : cReserved
        ? "₹50 / Day Penalty"
        : "₹5 / Day Standard Fine";

  async function markCombo() {
    if (!covered[key]) {
      const nextScore = score + 50;
      setScore(nextScore);
      setCovered((c) => ({ ...c, [key]: true }));
      if (Object.keys(covered).length + 1 >= 4) {
        await postSharedEntryAction({
          sessionId,
          kind: "LEADERBOARD_S13",
          title: `${Object.keys(covered).length + 1}/8 Rules Mapped`,
          payload: { score: nextScore },
        });
        setLbRefresh((r) => r + 1);
      }
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-indigo-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-800">
              Rule Detective Challenge · Policy → Decision Tree &amp; 2³ Table
            </span>
            <h3 className="mt-1.5 text-2xl font-black text-slate-900">
              Untangle the Messy Campus Library Fine Policy
            </h3>
          </div>
          <div className="rounded-2xl bg-slate-900 px-4 py-2 text-base font-black text-amber-300">
            Score: {score} pts ({Object.keys(covered).length}/8 Combos)
          </div>
        </div>

        {/* Messy Policy Banner */}
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-base text-amber-950 font-medium leading-relaxed">
          <strong>Messy Policy:</strong> &quot;Students returning books after 7 days pay ₹5/day unless it is Exam Week (free waiver), except Reserved Course Books cost ₹50/day!&quot;
        </div>

        {/* Split Interactive Visual: Decision Tree + Live 2^3 Rule Tester */}
        <div className="grid gap-6 lg:grid-cols-2 items-center">
          {/* Interactive Visual Decision Tree SVG */}
          <div className="rounded-2xl bg-slate-950 p-5 text-white">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">Live Decision Tree Trace</div>
            <svg viewBox="0 0 420 220" className="w-full h-52">
              <line x1="210" y1="36" x2="105" y2="96" stroke={!cLate ? "#34d399" : "#334155"} strokeWidth={!cLate ? 4 : 2} />
              <line x1="210" y1="36" x2="315" y2="96" stroke={cLate ? "#38bdf8" : "#334155"} strokeWidth={cLate ? 4 : 2} />
              <line x1="315" y1="115" x2="250" y2="175" stroke={cLate && cReserved ? "#f43f5e" : "#334155"} strokeWidth="3" />
              <line x1="315" y1="115" x2="380" y2="175" stroke={cLate && !cReserved ? "#34d399" : "#334155"} strokeWidth="3" />

              <rect x="135" y="10" width="150" height="34" rx="10" fill="#4f46e5" />
              <text x="210" y="32" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">Late &gt; 7 Days?</text>

              <rect x="40" y="96" width="130" height="34" rx="10" fill={!cLate ? "#059669" : "#1e293b"} />
              <text x="105" y="118" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">NO → ₹0 Fine</text>

              <rect x="245" y="96" width="140" height="34" rx="10" fill={cLate ? "#0284c7" : "#1e293b"} />
              <text x="315" y="118" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">YES → Reserved?</text>

              <rect x="180" y="175" width="130" height="34" rx="10" fill={cLate && cReserved ? "#e11d48" : "#1e293b"} />
              <text x="245" y="197" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold">YES → ₹50 / Conflict</text>

              <rect x="320" y="175" width="95" height="34" rx="10" fill={cLate && !cReserved ? "#10b981" : "#1e293b"} />
              <text x="368" y="197" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold">NO → ₹5/d</text>
            </svg>
          </div>

          {/* Interactive Truth Toggle & Swap-and-Break Challenge */}
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2.5 text-sm font-bold">
              <button type="button" onClick={() => setCLate((v) => !v)} className={`rounded-xl border-2 p-3 ${cLate ? "border-indigo-600 bg-indigo-50 text-indigo-950" : "border-slate-200"}`}>
                Late &gt; 7d: {cLate ? "T" : "F"}
              </button>
              <button type="button" onClick={() => setCReserved((v) => !v)} className={`rounded-xl border-2 p-3 ${cReserved ? "border-indigo-600 bg-indigo-50 text-indigo-950" : "border-slate-200"}`}>
                Reserved: {cReserved ? "T" : "F"}
              </button>
              <button type="button" onClick={() => setCVip((v) => !v)} className={`rounded-xl border-2 p-3 ${cVip ? "border-indigo-600 bg-indigo-50 text-indigo-950" : "border-slate-200"}`}>
                Exam Week: {cVip ? "T" : "F"}
              </button>
            </div>

            <div className={`rounded-xl p-4 text-base font-extrabold ${fineOutcome.includes("CONFLICT") ? "bg-rose-600 text-white" : "bg-emerald-100 text-emerald-950"}`}>
              Rule [{key}] → {fineOutcome}
            </div>

            <button type="button" onClick={markCombo} className="w-full rounded-xl bg-slate-900 py-3 text-base font-bold text-white hover:bg-slate-800">
              Log Combination [{key}] to Truth Table (+50 pts)
            </button>

            {/* Swap and Break Challenge */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 space-y-2.5">
              <div className="text-sm font-extrabold text-rose-950">Swap &amp; Break Challenge: Which combo breaks the messy policy?</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "TTF", label: "Late + Reserved + No Exam" },
                  { id: "TTT", label: "Late + Reserved + Exam Week!" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={async () => {
                      setSwapChallengePicked(opt.id);
                      if (opt.id === "TTT") {
                        const nextScore = score + 200;
                        setScore(nextScore);
                        await postSharedEntryAction({ sessionId, kind: "LEADERBOARD_S13", title: "Found Conflict TTT!", payload: { score: nextScore } });
                        setLbRefresh((r) => r + 1);
                      } else {
                        onMistake({ engine: "S13 · Rule Detective", prompt: "Swap & Break Contradiction", picked: opt.label, expected: "Late + Reserved + Exam Week (TTT)", reason: "Exam Week says FREE waiver, while Reserved says ₹50/day — contradicting rules!" });
                      }
                    }}
                    className={`rounded-xl border-2 p-2.5 text-sm font-bold ${swapChallengePicked === opt.id ? (opt.id === "TTT" ? "border-emerald-600 bg-emerald-100" : "border-rose-500 bg-rose-100") : "border-white bg-white"}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <LiveClassLeaderboard sessionId={sessionId} kind="LEADERBOARD_S13" title="Rule Detective Leaderboard" refreshTrigger={lbRefresh} />
    </div>
  );
}

/* ============================================================================
   S14 FLAGSHIP STUDIO: 100-COIN REQUIREMENT AUCTION GAME + LEADERBOARD
============================================================================ */
export function RequirementAuctionGameArena({
  sessionId,
  onMistake,
}: { sessionId: string } & EngineMistakeHandler) {
  const features = [
    { id: "upi", name: "UPI Instant Fee Receipt", moscow: "MUST HAVE", bizValue: 45 },
    { id: "qr", name: "QR Smart Attendance", moscow: "SHOULD HAVE", bizValue: 30 },
    { id: "hall", name: "Exam Hall Ticket PDF", moscow: "MUST HAVE", bizValue: 40 },
    { id: "dark", name: "Animated Rainbow Theme", moscow: "WON'T HAVE (Trap!)", bizValue: 5 },
    { id: "ai", name: "Hologram AI Mascot", moscow: "COULD HAVE", bizValue: 10 },
  ];

  const [bids, setBids] = useState<Record<string, number>>({ upi: 30, qr: 20, hall: 30, dark: 10, ai: 10 });
  const [lockedIn, setLockedIn] = useState(false);
  const [lbRefresh, setLbRefresh] = useState(0);

  const totalSpent = Object.values(bids).reduce((a, b) => a + b, 0);
  const roiScore = features.reduce((sum, f) => sum + Math.round(((bids[f.id] ?? 0) * f.bizValue) / 10), 0);

  async function lockAuction() {
    if (totalSpent > 100) return;
    setLockedIn(true);
    if ((bids.dark ?? 0) > (bids.upi ?? 0)) {
      onMistake({
        engine: "S14 · Req Auction",
        prompt: "Outbid Cosmetics over Core Requirement",
        picked: `Rainbow Theme (${bids.dark} coins)`,
        expected: "Prioritize MUST-HAVE core value (UPI / Hall Ticket)",
        reason: "Funding Won't-Have polish while underfunding core payment fails MoSCoW ROI.",
      });
    }
    await postSharedEntryAction({
      sessionId,
      kind: "LEADERBOARD_S14",
      title: `Portfolio ROI ${roiScore} pts`,
      payload: { score: roiScore },
    });
    setLbRefresh((r) => r + 1);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-6 sm:p-8 text-white shadow-xl border border-purple-500/30 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Coins className="h-3.5 w-3.5" /> Live 100-Coin Budget Auction
            </span>
            <h3 className="mt-1.5 text-2xl sm:text-3xl font-black">Bid Wisely Against MoSCoW Business Value!</h3>
          </div>
          <div className={`rounded-2xl px-5 py-2.5 text-lg font-black ${totalSpent <= 100 ? "bg-amber-400 text-slate-950" : "bg-rose-600 text-white"}`}>
            Budget Remaining: {100 - totalSpent} / 100 Coins
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const amt = bids[f.id] ?? 0;
            return (
              <div key={f.id} className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-lg font-extrabold">{f.name}</div>
                  <span className="rounded-xl bg-amber-400 px-3 py-1 text-sm font-black text-slate-950">{amt} 🪙</span>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => { setLockedIn(false); setBids((b) => ({ ...b, [f.id]: Math.max(0, amt - 10) })); }} className="flex-1 rounded-xl bg-white/10 py-2 font-bold hover:bg-white/20">-10</button>
                  <button type="button" onClick={() => { setLockedIn(false); setBids((b) => ({ ...b, [f.id]: Math.min(100, amt + 10) })); }} className="flex-1 rounded-xl bg-purple-600 py-2 font-bold hover:bg-purple-500">+10</button>
                </div>
                {lockedIn && (
                  <div className="rounded-xl bg-black/40 px-3 py-2 text-xs font-bold text-emerald-300">
                    MoSCoW: {f.moscow} · Value Weight: {f.bizValue}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          {lockedIn ? (
            <div className="text-lg font-extrabold text-emerald-300">
              🔨 SOLD! Portfolio Stakeholder ROI Score: {roiScore} pts (Posted to Leaderboard ✓)
            </div>
          ) : (
            <span className="text-sm text-slate-300">Adjust coin stacks above (total ≤ 100) then lock your auction bid!</span>
          )}
          <button
            type="button"
            disabled={totalSpent > 100}
            onClick={lockAuction}
            className="rounded-2xl bg-amber-400 px-6 py-3 text-base font-black text-slate-950 hover:bg-amber-300 disabled:opacity-40"
          >
            Hammer Down Final Bid 🔨
          </button>
        </div>
      </div>

      <LiveClassLeaderboard sessionId={sessionId} kind="LEADERBOARD_S14" title="100-Coin Auction ROI Leaderboard" refreshTrigger={lbRefresh} />
    </div>
  );
}

/* ============================================================================
   S19 FLAGSHIP STUDIO: VISUAL 2D COLORED LEGO BRICK RACE + LEADERBOARD
============================================================================ */
// Target House Blueprint on 6 cols x 5 rows
const LEGO_TARGET: Record<string, string> = {
  "0-2": "#ef4444", "0-3": "#ef4444", // Red Roof Peak
  "1-1": "#ef4444", "1-2": "#ef4444", "1-3": "#ef4444", "1-4": "#ef4444", // Roof Eaves
  "2-1": "#3b82f6", "2-2": "#fbbf24", "2-3": "#fbbf24", "2-4": "#3b82f6", // Walls + Yellow Window
  "3-1": "#3b82f6", "3-2": "#3b82f6", "3-3": "#3b82f6", "3-4": "#3b82f6", // Walls
  "4-0": "#10b981", "4-1": "#10b981", "4-2": "#a855f7", "4-3": "#a855f7", "4-4": "#10b981", "4-5": "#10b981", // Green Lawn + Door
};

export function LegoBrickRaceGameArena({ sessionId }: { sessionId: string }) {
  const [selectedColor, setSelectedColor] = useState("#ef4444");
  const [grid, setGrid] = useState<Record<string, string>>({});
  const [blueprintOn, setBlueprintOn] = useState(false); // Starts BLIND!
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [lbRefresh, setLbRefresh] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setSecs((s) => s + 1), 1000);
    return () => clearTimeout(t);
  }, [running, secs]);

  const targetKeys = Object.keys(LEGO_TARGET);
  const matchedBricks = targetKeys.filter((k) => grid[k] === LEGO_TARGET[k]).length;
  const totalBricksPlaced = Object.keys(grid).length;
  const isComplete = matchedBricks === targetKeys.length && totalBricksPlaced === targetKeys.length;

  function placeBrick(r: number, c: number) {
    if (!running) setRunning(true);
    const k = `${r}-${c}`;
    setGrid((prev) => {
      const next = { ...prev };
      if (next[k] === selectedColor) delete next[k];
      else next[k] = selectedColor;
      return next;
    });
  }

  async function submitBuild() {
    setRunning(false);
    const finalScore = Math.max(50, matchedBricks * 30 - secs * 2 + (blueprintOn ? 100 : 0));
    await postSharedEntryAction({
      sessionId,
      kind: "LEADERBOARD_S19",
      title: `${matchedBricks}/${targetKeys.length} Bricks in ${secs}s (${blueprintOn ? "With Blueprint" : "Blind"})`,
      payload: { score: finalScore },
    });
    setLbRefresh((r) => r + 1);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="rounded-full bg-amber-100 px-3.5 py-1 text-sm font-bold text-amber-900">
              Lego Brick Blueprint Race · Blind Build vs Architecture Plan
            </span>
            <h3 className="mt-1.5 text-2xl font-black text-slate-900">
              Snap Bricks to Build the Campus Gatehouse
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setBlueprintOn((b) => !b)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow ${blueprintOn ? "bg-indigo-600" : "bg-rose-600"}`}
            >
              {blueprintOn ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {blueprintOn ? "Architecture Blueprint: ON ✓" : "Blind Round (No Blueprint!)"}
            </button>
            <div className="rounded-xl bg-slate-900 px-4 py-2.5 text-base font-black text-emerald-400">
              <Clock className="inline h-4 w-4 mr-1" /> {secs}s
            </div>
            <button type="button" onClick={() => { setGrid({}); setSecs(0); setRunning(false); }} className="rounded-xl border border-slate-200 p-2.5">
              <RotateCcw className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Brick Palette */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-slate-700">Pick Brick Color:</span>
          {[
            { color: "#ef4444", name: "Red Roof" },
            { color: "#3b82f6", name: "Blue Wall" },
            { color: "#fbbf24", name: "Yellow Window" },
            { color: "#a855f7", name: "Purple Door" },
            { color: "#10b981", name: "Green Base" },
          ].map((b) => (
            <button
              key={b.color}
              type="button"
              onClick={() => setSelectedColor(b.color)}
              className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold transition ${selectedColor === b.color ? "border-slate-900 scale-105 shadow" : "border-slate-200"}`}
            >
              <span className="h-5 w-5 rounded-md shadow-inner" style={{ backgroundColor: b.color }} />
              {b.name}
            </button>
          ))}
        </div>

        {/* 6x5 Interactive Colored Lego Grid */}
        <div className="mx-auto max-w-xl rounded-3xl bg-slate-900 p-5 shadow-inner">
          <div className="grid grid-cols-6 gap-2">
            {[0, 1, 2, 3, 4].map((r) =>
              [0, 1, 2, 3, 4, 5].map((c) => {
                const k = `${r}-${c}`;
                const placed = grid[k];
                const ghost = blueprintOn ? LEGO_TARGET[k] : undefined;
                return (
                  <motion.button
                    key={k}
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => placeBrick(r, c)}
                    style={{
                      backgroundColor: placed ?? "rgba(255,255,255,0.06)",
                      borderColor: ghost ?? "rgba(255,255,255,0.12)",
                    }}
                    className={`relative h-14 rounded-xl border-2 flex items-center justify-center transition ${ghost && !placed ? "border-dashed opacity-90" : ""}`}
                  >
                    {/* Lego Stud */}
                    <span
                      className="h-5 w-5 rounded-full shadow-inner"
                      style={{ backgroundColor: placed ? "rgba(255,255,255,0.3)" : ghost ?? "rgba(255,255,255,0.12)" }}
                    />
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-base font-extrabold text-slate-800">
            Accuracy: {matchedBricks} / {targetKeys.length} Target Bricks Matched{" "}
            {isComplete && <span className="text-emerald-600 ml-2">🎉 PERFECT BUILD!</span>}
          </div>
          <button
            type="button"
            onClick={submitBuild}
            className="rounded-xl bg-emerald-600 px-6 py-3 text-base font-bold text-white hover:bg-emerald-700"
          >
            Submit Build Time ({secs}s) to Leaderboard ↑
          </button>
        </div>
      </div>

      <LiveClassLeaderboard sessionId={sessionId} kind="LEADERBOARD_S19" title="Lego Blueprint Race Leaderboard" refreshTrigger={lbRefresh} />
    </div>
  );
}
