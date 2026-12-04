"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Heart } from "lucide-react";
import { toggleVideoState } from "@/actions/student";

export function StudentVideoActions({
  videoId,
  initialCompleted,
  initialFavourite,
}: {
  videoId: string;
  initialCompleted: boolean;
  initialFavourite: boolean;
}) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [favourite, setFavourite] = useState(initialFavourite);
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setCompleted(!completed);
          startTransition(() => toggleVideoState(videoId, "completed"));
        }}
        className={`btn-ghost !py-1 text-xs ${completed ? "!border-accent !text-accent" : ""}`}
      >
        <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />
        {completed ? "Watched" : "Mark Watched"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          setFavourite(!favourite);
          startTransition(() => toggleVideoState(videoId, "favourite"));
        }}
        className={`btn-ghost !py-1 text-xs ${favourite ? "!border-rose-500 !text-rose-500" : ""}`}
      >
        <Heart className="mr-1 inline h-3.5 w-3.5" />
        {favourite ? "Saved" : "Favourite"}
      </button>
    </div>
  );
}
