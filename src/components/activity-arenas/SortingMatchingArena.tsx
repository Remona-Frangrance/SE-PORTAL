"use client";

import { useState } from "react";
import { CheckCircle2, Play, RotateCcw, XCircle } from "lucide-react";

type BucketId = string;

interface VisualCard {
  id: string;
  label: string;
  hint: string;
  bucket: BucketId;
  color: string;
  svg: "app" | "os" | "chip" | "ai" | "hardware" | "web" | "doc" | "warn";
}

function CardArtwork({ kind, color }: { kind: VisualCard["svg"]; color: string }) {
  return (
    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${color} shadow-inner`}>
      {kind === "hardware" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <rect x="14" y="8" width="20" height="32" rx="3" />
          <path d="M20 8V5h8v3M18 20h12v14H18z" fill="currentColor" fillOpacity="0.25" />
          <path d="M24 23v8M20 27h8" />
        </svg>
      )}
      {kind === "app" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <rect x="12" y="6" width="24" height="36" rx="4" />
          <rect x="17" y="13" width="6" height="6" rx="1.5" fill="currentColor" />
          <rect x="25" y="13" width="6" height="6" rx="1.5" />
          <rect x="17" y="22" width="14" height="8" rx="1.5" fill="currentColor" fillOpacity="0.2" />
          <circle cx="24" cy="36" r="1.8" fill="currentColor" />
        </svg>
      )}
      {kind === "os" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <circle cx="24" cy="24" r="9" />
          <circle cx="24" cy="24" r="3.5" fill="currentColor" />
          <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" />
        </svg>
      )}
      {kind === "chip" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <rect x="14" y="14" width="20" height="20" rx="3" fill="currentColor" fillOpacity="0.2" />
          <rect x="19" y="19" width="10" height="10" rx="1" />
          <path d="M18 8v6M24 8v6M30 8v6M18 34v6M24 34v6M30 34v6M8 18h6M8 24h6M8 30h6M34 18h6M34 24h6M34 30h6" />
        </svg>
      )}
      {kind === "ai" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M24 8l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="currentColor" fillOpacity="0.25" />
          <circle cx="37" cy="12" r="2.5" fill="currentColor" />
          <circle cx="11" cy="36" r="2.5" fill="currentColor" />
        </svg>
      )}
      {kind === "web" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <circle cx="24" cy="24" r="16" />
          <ellipse cx="24" cy="24" rx="7" ry="16" />
          <path d="M8 24h32M11 15h26M11 33h26" />
        </svg>
      )}
      {kind === "doc" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M13 8h15l7 7v25H13z" fill="currentColor" fillOpacity="0.18" />
          <path d="M28 8v7h7M18 22h12M18 28h12M18 34h8" />
        </svg>
      )}
      {kind === "warn" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M24 8L41 38H7z" fill="currentColor" fillOpacity="0.2" />
          <path d="M24 20v9" />
          <circle cx="24" cy="33" r="1.5" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

const SORTING_CONFIGS: Record<
  number,
  {
    title: string;
    subtitle: string;
    buckets: { id: string; label: string; tone: string }[];
    cards: VisualCard[];
    hasFailureCurveDemo?: boolean;
  }
> = {
  1: {
    title: "Software Sorting Hat · Picture Card Challenge",
    subtitle: "Tap any device/software picture card below, then place it into the matching bucket (spot the Hardware trap!).",
    hasFailureCurveDemo: true,
    buckets: [
      { id: "sys", label: "System Software", tone: "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" },
      { id: "app", label: "Application / Web", tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
      { id: "emb", label: "Embedded Firmware", tone: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
      { id: "ai", label: "Engineering / AI", tone: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300" },
      { id: "not", label: "NOT Software (Hardware!)", tone: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300" },
    ],
    cards: [
      { id: "upi", label: "PhonePe / UPI App", hint: "Consumer mobile payments", bucket: "app", color: "bg-emerald-100 text-emerald-700", svg: "app" },
      { id: "bios", label: "BIOS / Linux Kernel", hint: "Manages CPU, RAM & boot", bucket: "sys", color: "bg-indigo-100 text-indigo-700", svg: "os" },
      { id: "abs", label: "Car ABS Brake Firmware", hint: "Millisecond sensor control", bucket: "emb", color: "bg-amber-100 text-amber-700", svg: "chip" },
      { id: "bat", label: "Li-Ion Phone Battery", hint: "Physical chemical cell", bucket: "not", color: "bg-rose-100 text-rose-700", svg: "hardware" },
      { id: "chatgpt", label: "ChatGPT / AI Assistant", hint: "LLM inference & chat", bucket: "ai", color: "bg-violet-100 text-violet-700", svg: "ai" },
      { id: "cowin", label: "CoWIN / DigiLocker", hint: "National web portal", bucket: "app", color: "bg-sky-100 text-sky-700", svg: "web" },
      { id: "isro", label: "Satellite Navigation Code", hint: "Real-time flight control", bucket: "emb", color: "bg-amber-100 text-amber-700", svg: "chip" },
      { id: "gcc", label: "C / Java Compiler", hint: "Translates code to machine", bucket: "sys", color: "bg-indigo-100 text-indigo-700", svg: "os" },
      { id: "tally", label: "Tally Accounting ERP", hint: "Business ledger software", bucket: "app", color: "bg-emerald-100 text-emerald-700", svg: "doc" },
      { id: "ssd", label: "USB Pendrive Hardware", hint: "Silicon flash chip body", bucket: "not", color: "bg-rose-100 text-rose-700", svg: "hardware" },
    ],
  },
  15: {
    title: "Requirement Types Visual Board (P25, P26, P28)",
    subtitle: "Sort each Pizza/Zomato app requirement card into Functional, Non-Functional, Constraint, or External Interface.",
    buckets: [
      { id: "fr", label: "Functional (FR)", tone: "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" },
      { id: "nfr", label: "Non-Functional (NFR)", tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
      { id: "con", label: "Constraint", tone: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
      { id: "int", label: "External Interface", tone: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300" },
    ],
    cards: [
      { id: "c1", label: "Cancel Order & Trigger Refund", hint: "Core user feature", bucket: "fr", color: "bg-indigo-100 text-indigo-700", svg: "app" },
      { id: "c2", label: "Respond < 1.5s for 95% Calls", hint: "Measurable speed target", bucket: "nfr", color: "bg-emerald-100 text-emerald-700", svg: "warn" },
      { id: "c3", label: "Must Run on PostgreSQL 15", hint: "Fixed tech rule", bucket: "con", color: "bg-amber-100 text-amber-700", svg: "os" },
      { id: "c4", label: "Razorpay / UPI Payment API", hint: "External software gateway", bucket: "int", color: "bg-violet-100 text-violet-700", svg: "web" },
      { id: "c5", label: "99.9% Uptime During IPL", hint: "Availability metric", bucket: "nfr", color: "bg-emerald-100 text-emerald-700", svg: "ai" },
      { id: "c6", label: "Send Live Order OTP via SMS", hint: "Feature action", bucket: "fr", color: "bg-indigo-100 text-indigo-700", svg: "doc" },
      { id: "c7", label: "Kitchen Thermal Printer Port", hint: "Hardware boundary", bucket: "int", color: "bg-violet-100 text-violet-700", svg: "chip" },
      { id: "c8", label: "Comply with RBI Data Residency", hint: "Legal restriction", bucket: "con", color: "bg-amber-100 text-amber-700", svg: "doc" },
    ],
  },
  20: {
    title: "Coupling & Cohesion Tug-of-War",
    subtitle: "Pull each architecture card onto the Clean Design (Goal) or Spaghetti Design (Trap) side!",
    buckets: [
      { id: "good", label: "Goal: High Cohesion / Low Coupling", tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
      { id: "bad", label: "Avoid: Low Cohesion / High Coupling", tone: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300" },
    ],
    cards: [
      { id: "t1", label: "Data Coupling (Pass only userId)", hint: "Clean parameter only", bucket: "good", color: "bg-emerald-100 text-emerald-700", svg: "app" },
      { id: "t2", label: "Content Coupling (Mutate Private Flag)", hint: "Reaches inside another module", bucket: "bad", color: "bg-rose-100 text-rose-700", svg: "warn" },
      { id: "t3", label: "Functional Cohesion (Single Job)", hint: "1 clear tax calculator", bucket: "good", color: "bg-emerald-100 text-emerald-700", svg: "chip" },
      { id: "t4", label: "Transaction() also Prints & Emails", hint: "Coincidental/Logical tangle", bucket: "bad", color: "bg-rose-100 text-rose-700", svg: "warn" },
      { id: "t5", label: "Common Coupling (Shared Global State)", hint: "Hidden side effects", bucket: "bad", color: "bg-rose-100 text-rose-700", svg: "os" },
      { id: "t6", label: "Sequential Cohesion (Clean Pipe)", hint: "Output feeds next step", bucket: "good", color: "bg-emerald-100 text-emerald-700", svg: "doc" },
    ],
  },
  42: {
    title: "Pre-Mortem Risk Classifier + CTC Builder",
    subtitle: "Classify each software risk card into Project, Technical, or Business Risk.",
    buckets: [
      { id: "proj", label: "Project Risk", tone: "border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" },
      { id: "tech", label: "Technical Risk", tone: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
      { id: "biz", label: "Business Risk", tone: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300" },
    ],
    cards: [
      { id: "r1", label: "Lead Backend Dev Leaves Mid-Sprint", hint: "Staff & schedule hit", bucket: "proj", color: "bg-indigo-100 text-indigo-700", svg: "doc" },
      { id: "r2", label: "Payment SDK Fails on Android 15", hint: "Compatibility defect", bucket: "tech", color: "bg-amber-100 text-amber-700", svg: "chip" },
      { id: "r3", label: "Competitor Launches Free Substitute", hint: "Market adoption threat", bucket: "biz", color: "bg-rose-100 text-rose-700", svg: "web" },
      { id: "r4", label: "DB Deadlocks Under 1,000 Users", hint: "Architecture bottleneck", bucket: "tech", color: "bg-amber-100 text-amber-700", svg: "os" },
      { id: "r5", label: "3-Week Hackathon Budget Cut 40%", hint: "Resource & deadline risk", bucket: "proj", color: "bg-indigo-100 text-indigo-700", svg: "warn" },
      { id: "r6", label: "College Cancels Module Pilot", hint: "Sponsor priority shift", bucket: "biz", color: "bg-rose-100 text-rose-700", svg: "app" },
    ],
  },
};

export function SortingHatArena({ sessionNumber }: { sessionNumber: number }) {
  const cfg = SORTING_CONFIGS[sessionNumber] ?? SORTING_CONFIGS[1];
  const [selectedId, setSelectedId] = useState<string | null>(cfg.cards[0]?.id ?? null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [curveStep, setCurveStep] = useState<"hw" | "ideal" | "real">("hw");

  const placedCount = Object.keys(placed).length;
  const correctCount = cfg.cards.filter((c) => placed[c.id] === c.bucket).length;

  function assignToBucket(bucketId: string) {
    if (!selectedId) return;
    setPlaced((prev) => ({ ...prev, [selectedId]: bucketId }));
    setChecked(false);
    const nextUnplaced = cfg.cards.find((c) => c.id !== selectedId && !placed[c.id]);
    setSelectedId(nextUnplaced?.id ?? null);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-indigo-500/30 bg-surface p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-ink">{cfg.title}</h4>
            <p className="text-xs text-muted">{cfg.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              {placedCount} / {cfg.cards.length} Sorted
            </span>
            {placedCount > 0 && (
              <button
                type="button"
                onClick={() => setChecked(true)}
                className="btn !py-1 !px-3 text-xs"
              >
                <Play className="h-3 w-3" /> Check Answers
              </button>
            )}
            <button
              type="button"
              onClick={() => { setPlaced({}); setChecked(false); setSelectedId(cfg.cards[0]?.id ?? null); }}
              className="btn-ghost !py-1 !px-2 text-xs"
              title="Reset board"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Unplaced Visual Picture Cards */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {cfg.cards.map((card) => {
            const curBucket = placed[card.id];
            const isSelected = selectedId === card.id;
            const isRight = checked && curBucket === card.bucket;
            const isWrong = checked && curBucket && curBucket !== card.bucket;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedId(card.id)}
                className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-500/10 ring-2 ring-indigo-500/40 scale-[1.02]"
                    : isRight
                      ? "border-emerald-500 bg-emerald-500/10"
                      : isWrong
                        ? "border-rose-500 bg-rose-500/10"
                        : curBucket
                          ? "border-line bg-bg opacity-75"
                          : "border-line bg-surface hover:border-indigo-400"
                }`}
              >
                <CardArtwork kind={card.svg} color={card.color} />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-ink leading-tight">{card.label}</p>
                  <p className="text-[10px] text-muted">{card.hint}</p>
                </div>
                {curBucket && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold border border-line">
                    {isRight && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                    {isWrong && <XCircle className="h-3 w-3 text-rose-600" />}
                    {cfg.buckets.find((b) => b.id === curBucket)?.label.split(" ")[0]}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Target Floor Concept Buckets */}
        <div className="space-y-1.5 pt-1">
          <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
            {selectedId
              ? `Tap the target bucket for "${cfg.cards.find((c) => c.id === selectedId)?.label}":`
              : "Tap any card above to move or re-sort it:"}
          </p>
          <div className={`grid gap-2 sm:grid-cols-2 ${cfg.buckets.length >= 4 ? "lg:grid-cols-5" : "lg:grid-cols-3"}`}>
            {cfg.buckets.map((b) => {
              const items = cfg.cards.filter((c) => placed[c.id] === b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => assignToBucket(b.id)}
                  className={`flex flex-col items-start justify-between rounded-xl border-2 border-dashed p-3 text-left transition hover:scale-[1.01] ${b.tone}`}
                >
                  <span className="text-xs font-bold">{b.label}</span>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {items.length === 0 ? (
                      <span className="text-[10px] opacity-70">Drop cards here</span>
                    ) : (
                      items.map((it) => (
                        <span key={it.id} className="rounded bg-white/80 dark:bg-black/40 px-1.5 py-0.5 text-[10px] font-medium text-ink">
                          {it.label}
                        </span>
                      ))
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {checked && (
          <div className={`rounded-lg border px-3 py-2 text-xs font-semibold ${correctCount === cfg.cards.length ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300"}`}>
            Score: {correctCount} / {cfg.cards.length} correct!{" "}
            {correctCount === cfg.cards.length
              ? "Every picture card matched cleanly!"
              : "Red cards show mismatches — click them and re-assign to see why!"}
          </div>
        )}
      </div>

      {/* Live Animated Bathtub vs Software Failure Curve for Session 1 */}
      {cfg.hasFailureCurveDemo && (
        <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                Observe Experiment: Hardware Bathtub vs Software Failure Curve
              </h4>
              <p className="text-xs text-muted">Switch curve mode to watch how change spikes make software deteriorate without physical wear-out.</p>
            </div>
            <div className="flex gap-1.5 text-xs">
              {[
                { k: "hw", label: "Hardware Curve" },
                { k: "ideal", label: "Ideal Software" },
                { k: "real", label: "Actual Software (Updates)" },
              ].map((m) => (
                <button
                  key={m.k}
                  type="button"
                  onClick={() => setCurveStep(m.k as any)}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                    curveStep === m.k ? "bg-indigo-600 text-white" : "border border-line bg-bg text-muted hover:text-ink"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white dark:bg-zinc-950 p-3">
            <svg viewBox="0 0 420 150" className="w-full h-36">
              <line x1="35" y1="15" x2="35" y2="125" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="35" y1="125" x2="400" y2="125" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="8" y="70" fontSize="9" fill="#64748b" transform="rotate(-90 12 70)">Failure Rate</text>
              <text x="195" y="142" fontSize="9" fill="#64748b">Time / Releases →</text>

              {curveStep === "hw" && (
                <>
                  <path d="M 40 30 Q 75 110 130 112 L 290 112 Q 350 110 388 22" fill="none" stroke="#e11d48" strokeWidth="3.5" />
                  <text x="55" y="45" fontSize="9" fill="#e11d48" fontWeight="bold">Infant Mortality</text>
                  <text x="315" y="45" fontSize="9" fill="#e11d48" fontWeight="bold">Wear-Out (Battery dies!)</text>
                </>
              )}
              {curveStep === "ideal" && (
                <>
                  <path d="M 40 30 Q 80 108 135 110 L 390 110" fill="none" stroke="#10b981" strokeWidth="3.5" />
                  <text x="150" y="96" fontSize="10" fill="#10b981" fontWeight="bold">Never wears out physically if unchanged!</text>
                </>
              )}
              {curveStep === "real" && (
                <>
                  <path d="M 40 30 Q 78 108 130 110 L 390 110" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M 40 30 Q 75 108 125 110 L 145 55 L 180 102 L 220 42 L 265 96 L 305 32 L 355 86 L 390 80" fill="none" stroke="#4f46e5" strokeWidth="3.2" />
                  <text x="148" y="48" fontSize="8.5" fill="#4f46e5" fontWeight="bold">Change 1</text>
                  <text x="223" y="36" fontSize="8.5" fill="#4f46e5" fontWeight="bold">Change 2</text>
                  <text x="308" y="26" fontSize="8.5" fill="#4f46e5" fontWeight="bold">Deterioration Spike!</text>
                </>
              )}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

export function QualityRadarAuctionArena({ sessionNumber }: { sessionNumber: number }) {
  // S3: Quality Radar + Myth Busters + Brooks Law animator
  // S14: 100-Coin Requirement Auction
  // S44: CMMI 5-Level Ladder
  const [devs, setDevs] = useState(4);
  const [mythsUnlocked, setMythsUnlocked] = useState<Record<number, boolean>>({});
  const [radarScores, setRadarScores] = useState<Record<string, number>>({
    Usability: 8,
    Reliability: 9,
    Security: 9,
    Efficiency: 8,
    Maintainability: 7,
    Portability: 8,
    Functionality: 9,
  });

  // S14 auction coins
  const [bids, setBids] = useState<Record<string, number>>({
    "UPI Fee Payment": 35,
    "Exam Hall Ticket": 25,
    "Attendance QR": 20,
    "Dark Theme Polish": 0,
    "AI Chatbot": 0,
    "Alumni Social Feed": 0,
  });

  // S44 CMMI ladder
  const [cmmiIdx, setCmmiIdx] = useState(0);

  if (sessionNumber === 14) {
    const spent = Object.values(bids).reduce((a, b) => a + b, 0);
    const remaining = 100 - spent;
    return (
      <div className="rounded-xl border border-amber-500/30 bg-surface p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-ink">Requirement Auction Simulator (100 Coins Total!)</h4>
            <p className="text-xs text-muted">Allocate your 100 release coins across features — try forcing everything into &quot;Must Have&quot; and watch your budget run out!</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${remaining < 0 ? "bg-rose-600 text-white" : "bg-emerald-600 text-white"}`}>
            {remaining} Coins Left
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(bids).map(([feat, val]) => {
            const cat = val >= 20 ? "MUST (M)" : val >= 10 ? "SHOULD (S)" : val > 0 ? "COULD (C)" : "WON'T (W)";
            return (
              <div key={feat} className="rounded-xl border border-line bg-bg p-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-ink">{feat}</span>
                  <span className="rounded bg-brand/10 px-2 py-0.5 text-[10px] font-bold text-brand">{cat}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50}
                  step={5}
                  value={val}
                  onChange={(e) => setBids((p) => ({ ...p, [feat]: Number(e.target.value) }))}
                  className="w-full accent-indigo-600"
                />
                <div className="flex justify-between text-muted">
                  <span>Bid: <strong>{val} coins</strong></span>
                  <span>{val >= 20 ? "MVP Core" : val === 0 ? "Deferred" : "Secondary"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (sessionNumber === 44) {
    const levels = [
      { lvl: "Level 1: Initial", desc: "Ad-hoc heroics; success depends on one star coder staying up all night.", color: "bg-rose-500/15 border-rose-500/40" },
      { lvl: "Level 2: Managed", desc: "Basic project schedules, budgets & Git tracking exist per team.", color: "bg-amber-500/15 border-amber-500/40" },
      { lvl: "Level 3: Defined", desc: "Org-wide standard SRS templates, reviews & QA audits used everywhere.", color: "bg-sky-500/15 border-sky-500/40" },
      { lvl: "Level 4: Quantitatively Managed", desc: "Defects/KLOC and cycle-time KPIs measured statistically.", color: "bg-indigo-500/15 border-indigo-500/40" },
      { lvl: "Level 5: Optimizing", desc: "Continuous root-cause prevention & process innovation!", color: "bg-emerald-500/15 border-emerald-500/40" },
    ];
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-surface p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-ink">CMMI Maturity Staircase Animator (Step 1 → Step 5)</h4>
            <p className="text-xs text-muted">Click any maturity rung to inspect what ISO/CMMI auditors look for.</p>
          </div>
          <button type="button" onClick={() => setCmmiIdx((c) => (c + 1) % 5)} className="btn !py-1 !px-3 text-xs">
            Climb Next Rung ↑
          </button>
        </div>
        <div className="grid gap-2 sm:grid-cols-5">
          {levels.map((l, i) => (
            <button
              key={l.lvl}
              type="button"
              onClick={() => setCmmiIdx(i)}
              style={{ marginTop: `${(4 - i) * 10}px` }}
              className={`rounded-xl border-2 p-2.5 text-left text-xs transition ${
                i <= cmmiIdx ? `${l.color} font-semibold shadow-sm` : "border-line bg-bg opacity-55"
              }`}
            >
              <p className="font-bold text-ink">{l.lvl}</p>
              <p className="mt-1 text-[11px] text-muted">{l.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Default S3: Live Brooks' Law Channel Calculator + Interactive Myth Cards + ISO 25010 Sliders
  const channels = (devs * (devs - 1)) / 2;
  const myths = [
    { q: "Management Myth: 'We are 2 weeks late — add 10 programmers!'", a: "REALITY (Brooks' Law): Onboarding & coordination channels explode (n(n-1)/2), making the project even LATER!" },
    { q: "Customer Myth: 'A general 2-line goal is enough; we'll fill details later.'", a: "REALITY: Unclear upfront specs cause massive architectural rework costing 10–50x more later." },
    { q: "Practitioner Myth: 'Once code compiles & runs, our job is done!'", a: "REALITY: 60–75% of software effort happens AFTER first release (testing, docs, maintenance)." },
  ];

  const keys = Object.keys(radarScores);
  const cx = 110;
  const cy = 100;
  const maxR = 72;
  const polyPoints = keys
    .map((k, idx) => {
      const ang = (Math.PI * 2 * idx) / keys.length - Math.PI / 2;
      const r = (radarScores[k] / 10) * maxR;
      return `${cx + r * Math.cos(ang)},${cy + r * Math.sin(ang)}`;
    })
    .join(" ");

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-indigo-500/30 bg-surface p-4 space-y-3 text-xs">
        <h4 className="text-sm font-bold text-ink">Brooks&apos; Law Simulator &amp; Myth Buster Cards</h4>
        <div className="rounded-lg bg-bg p-3 space-y-2">
          <div className="flex justify-between font-semibold">
            <span>Team Size: <strong>{devs} Developers</strong></span>
            <span className="text-rose-600 dark:text-rose-400">{channels} Communication Channels!</span>
          </div>
          <input type="range" min={2} max={16} value={devs} onChange={(e) => setDevs(Number(e.target.value))} className="w-full accent-indigo-600" />
        </div>
        <div className="space-y-2">
          {myths.map((m, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setMythsUnlocked((p) => ({ ...p, [idx]: !p[idx] }))}
              className="w-full rounded-lg border border-line bg-bg p-2.5 text-left hover:border-indigo-400 transition"
            >
              <p className="font-semibold text-ink">{m.q}</p>
              {mythsUnlocked[idx] ? (
                <p className="mt-1 text-emerald-700 dark:text-emerald-300 font-medium">{m.a}</p>
              ) : (
                <p className="mt-1 text-[10px] text-brand font-semibold">Tap to reveal Reality →</p>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-emerald-500/30 bg-surface p-4 space-y-3 text-xs">
        <h4 className="text-sm font-bold text-ink">Interactive ISO 25010 Quality Radar</h4>
        <div className="grid sm:grid-cols-[220px_1fr] gap-3 items-center">
          <svg viewBox="0 0 220 205" className="w-full max-w-[220px] mx-auto">
            {[0.33, 0.66, 1].map((scale) => (
              <circle key={scale} cx={cx} cy={cy} r={maxR * scale} fill="none" stroke="#cbd5e1" strokeWidth="1" />
            ))}
            {keys.map((k, idx) => {
              const ang = (Math.PI * 2 * idx) / keys.length - Math.PI / 2;
              const x2 = cx + (maxR + 18) * Math.cos(ang);
              const y2 = cy + (maxR + 12) * Math.sin(ang);
              return (
                <g key={k}>
                  <line x1={cx} y1={cy} x2={cx + maxR * Math.cos(ang)} y2={cy + maxR * Math.sin(ang)} stroke="#e2e8f0" />
                  <text x={x2} y={y2} fontSize="8" textAnchor="middle" fill="#64748b">{k.slice(0, 6)}</text>
                </g>
              );
            })}
            <polygon points={polyPoints} fill="#4f46e5" fillOpacity="0.28" stroke="#4f46e5" strokeWidth="2.5" />
          </svg>
          <div className="space-y-1.5">
            {keys.map((k) => (
              <label key={k} className="flex items-center justify-between gap-2">
                <span className="w-24 truncate font-medium">{k}</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={radarScores[k]}
                  onChange={(e) => setRadarScores((p) => ({ ...p, [k]: Number(e.target.value) }))}
                  className="flex-1 accent-emerald-600"
                />
                <span className="w-5 text-right font-bold">{radarScores[k]}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
