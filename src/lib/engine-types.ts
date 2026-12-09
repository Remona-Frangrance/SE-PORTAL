export type EngineCode = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K";

export interface ActivityMistakeItem {
  engine: string;
  prompt: string;
  picked: string;
  expected: string;
  reason: string;
  at: string;
}

export interface ActivityPhotoProof {
  id: string;
  caption: string;
  dataUrl: string;
  publicId?: string;
  uploadedAt: string;
}

export interface EngineMistakeHandler {
  onMistake: (m: Omit<ActivityMistakeItem, "at">) => void;
}

export interface EngineSessionMeta {
  sessionNumber: number;
  title: string;
  physicalCompanion?: boolean;
  engines: EngineCode[];
  engineSummary: string;
}

export const ENGINE_LABELS: Record<EngineCode, { name: string; color: string }> = {
  A: { name: "Predict → Commit → Reveal", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  B: { name: "Drag & Drop Match", color: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  C: { name: "Live Quiz & Leaderboard", color: "bg-amber-100 text-amber-800 border-amber-200" },
  D: { name: "Diagram Builder & Checker", color: "bg-violet-100 text-violet-800 border-violet-200" },
  E: { name: "Animated Simulator", color: "bg-sky-100 text-sky-800 border-sky-200" },
  F: { name: "Scenario & Role-Play", color: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200" },
  G: { name: "Spot-the-Defect", color: "bg-rose-100 text-rose-800 border-rose-200" },
  H: { name: "Calculator & Worksheet", color: "bg-teal-100 text-teal-800 border-teal-200" },
  I: { name: "Escape Room", color: "bg-orange-100 text-orange-800 border-orange-200" },
  J: { name: "Peer-Review Gallery", color: "bg-cyan-100 text-cyan-800 border-cyan-200" },
  K: { name: "Realtime Vote / Auction / Poker", color: "bg-purple-100 text-purple-800 border-purple-200" },
};
