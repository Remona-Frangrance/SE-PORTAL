"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label = "Print / Export PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-ghost text-xs">
      <Printer className="mr-1.5 inline h-3.5 w-3.5" /> {label}
    </button>
  );
}
