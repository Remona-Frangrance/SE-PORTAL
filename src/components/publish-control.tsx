"use client";
import { useState } from "react";
import { setPublish } from "@/actions/course";
import { ActionForm } from "@/components/action-form";

const label = { FACULTY_ONLY: "Faculty only", PUBLISHED: "Published", SCHEDULED: "Scheduled" } as const;
export function StateBadge({ state, at }: { state: keyof typeof label; at?: Date | string | null }) {
  const tone = state === "PUBLISHED" ? "bg-brand/10 text-brand" : state === "SCHEDULED" ? "bg-accent/15 text-accent" : "bg-line text-muted";
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone}`}>{label[state]}{state === "SCHEDULED" && at ? ` · ${new Date(at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}` : ""}</span>;
}

export function PublishControl({ model, id, state }: { model: "unit" | "session" | "outcome"; id: string; state: keyof typeof label }) {
  const [s, setS] = useState(state);
  return (
    <ActionForm action={setPublish} successMessage="Visibility applied!" className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="model" value={model} /><input type="hidden" name="id" value={id} />
      <select name="state" value={s} onChange={(e) => setS(e.target.value as typeof s)} className="input w-auto py-1" aria-label="Visibility">
        <option value="FACULTY_ONLY">Faculty only</option><option value="PUBLISHED">Publish to students</option><option value="SCHEDULED">Schedule publication</option>
      </select>
      {s === "SCHEDULED" && <input type="datetime-local" name="publishAt" required className="input w-auto py-1" />}
      <button type="submit" className="btn-ghost py-1">Apply</button>
    </ActionForm>
  );
}
