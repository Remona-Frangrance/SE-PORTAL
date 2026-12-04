"use client";

import { useState, useTransition } from "react";
import { universalSetPublish, type PublishModel } from "@/actions/portal";
import type { PublishState } from "@prisma/client";

export function UniversalPublishControl({
  model,
  id,
  state,
  publishAt,
  compact = false,
}: {
  model: PublishModel;
  id: string;
  state: PublishState;
  publishAt?: Date | string | null;
  compact?: boolean;
}) {
  const [selected, setSelected] = useState<PublishState>(state);
  const [when, setWhen] = useState(() => {
    if (!publishAt) return "";
    const d = new Date(publishAt);
    return isNaN(+d) ? "" : new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [err, setErr] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function apply(next: PublishState) {
    setSelected(next);
    setErr(null);
    if (next === "SCHEDULED" && !when) return;
    startTransition(async () => {
      try {
        await universalSetPublish({ model, id, state: next, publishAt: when || undefined });
      } catch (e: any) {
        setErr(e?.message || "Could not update publish state");
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs">
      <select
        value={selected}
        disabled={pending}
        onChange={(e) => apply(e.target.value as PublishState)}
        className={compact ? "rounded border border-line bg-surface px-2 py-1 text-xs" : "input !w-auto !py-1 text-xs"}
        aria-label="Visibility state"
      >
        <option value="FACULTY_ONLY">Faculty Only</option>
        <option value="PUBLISHED">Publish to Students</option>
        <option value="SCHEDULED">Schedule</option>
      </select>
      {selected === "SCHEDULED" && (
        <>
          <input
            type="datetime-local"
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            className="rounded border border-line bg-surface px-2 py-1 text-xs"
          />
          <button
            type="button"
            disabled={pending || !when}
            onClick={() => apply("SCHEDULED")}
            className="btn-ghost !py-1 text-xs"
          >
            Set
          </button>
        </>
      )}
      {err && <span className="text-danger">{err}</span>}
    </div>
  );
}
