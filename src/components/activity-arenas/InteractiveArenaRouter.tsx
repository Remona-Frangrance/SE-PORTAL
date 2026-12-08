"use client";

import { Lock, Eye } from "lucide-react";
import { SortingHatArena, QualityRadarAuctionArena } from "./SortingMatchingArena";
import { ProcessAnimationArena } from "./ProcessAnimationArena";
import { RoleplaySecurityArena } from "./RoleplaySecurityArena";
import { EngineeringLabArena } from "./EngineeringLabArena";

function renderArenaForSession(sessionNumber: number) {
  if ([1, 15, 20, 42].includes(sessionNumber)) {
    return <SortingHatArena sessionNumber={sessionNumber} />;
  }
  if ([3, 14, 44].includes(sessionNumber)) {
    return <QualityRadarAuctionArena sessionNumber={sessionNumber} />;
  }
  if ([4, 6, 7, 8, 9, 10, 21, 26, 27, 40].includes(sessionNumber)) {
    return <ProcessAnimationArena sessionNumber={sessionNumber} />;
  }
  if ([2, 5, 11, 12, 23, 33, 36, 37, 45].includes(sessionNumber)) {
    return <RoleplaySecurityArena sessionNumber={sessionNumber} />;
  }
  return <EngineeringLabArena sessionNumber={sessionNumber} />;
}

export function InteractiveArenaRouter({
  sessionNumber,
  unlockedObserve,
}: {
  sessionNumber: number;
  unlockedObserve: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
          <Eye className="h-4 w-4" />
          Interactive Live Simulator · Session {sessionNumber}
        </span>
        {!unlockedObserve && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
            <Lock className="h-3 w-3" /> Lock your Predict hypothesis above to record official Observation
          </span>
        )}
      </div>

      <div className={unlockedObserve ? "" : "opacity-90"}>
        {renderArenaForSession(sessionNumber)}
      </div>
    </div>
  );
}
