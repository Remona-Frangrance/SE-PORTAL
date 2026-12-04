"use client";

import { useState, useTransition } from "react";
import { CheckSquare, Square, Save, CheckCircle2 } from "lucide-react";
import { toggleSessionProgress, saveStudentNote } from "@/actions/student";

export function ProgressToggle({
  sessionId,
  itemKey,
  label,
  completed,
  kind = "ACTIVITY",
}: {
  sessionId: string;
  itemKey: string;
  label: string;
  completed: boolean;
  kind?: "PRACTICAL" | "ALA" | "ACTIVITY";
}) {
  const [done, setDone] = useState(completed);
  const [pending, startTransition] = useTransition();

  function toggle() {
    setDone(!done);
    startTransition(async () => {
      await toggleSessionProgress(sessionId, itemKey, kind);
    });
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={toggle}
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${
        done ? "border-accent/50 bg-accent/10 text-accent font-medium" : "border-line bg-bg hover:border-brand"
      }`}
    >
      {done ? <CheckSquare className="h-4 w-4 shrink-0" /> : <Square className="h-4 w-4 shrink-0" />}
      <span>{label}</span>
    </button>
  );
}

export function StudentNoteEditor({ sessionId, initialBody }: { sessionId: string; initialBody: string }) {
  const [body, setBody] = useState(initialBody);
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await saveStudentNote(sessionId, body);
      setSaved(true);
    });
  }

  return (
    <div className="space-y-2">
      <textarea
        rows={5}
        value={body}
        onChange={(e) => { setBody(e.target.value); setSaved(false); }}
        placeholder="Jot down personal notes, formulas, exam tips, or doubts for this session..."
        className="input text-sm"
      />
      <div className="flex items-center gap-3">
        <button type="button" disabled={pending} onClick={handleSave} className="btn text-xs">
          <Save className="mr-1.5 inline h-3.5 w-3.5" /> {pending ? "Saving..." : "Save Personal Notes"}
        </button>
        {saved && (
          <span className="flex items-center gap-1 text-xs text-accent">
            <CheckCircle2 className="h-3.5 w-3.5" /> Notes saved to your account
          </span>
        )}
      </div>
    </div>
  );
}
