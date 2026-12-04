"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Trophy, Clock } from "lucide-react";
import { submitQuizAttempt } from "@/actions/student";

export interface QuizQuestionView {
  id: string;
  position: number;
  type: string;
  prompt: string;
  options: { label: string; text: string }[] | string[] | null;
  marks: number;
}

export function StudentQuizPlayer({
  quizId,
  title,
  mode,
  timeLimitSecs,
  questions,
  existingScore,
  leaderboard = [],
}: {
  quizId: string;
  title: string;
  mode: string;
  timeLimitSecs?: number | null;
  questions: QuizQuestionView[];
  existingScore?: number | null;
  leaderboard?: { studentName: string; score: number | null; submittedAt: string }[];
}) {
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [rating, setRating] = useState<number>(5);
  const [result, setResult] = useState<{ score: number; totalMarks: number } | null>(
    existingScore !== undefined && existingScore !== null
      ? { score: existingScore, totalMarks: questions.reduce((a, q) => a + q.marks, 0) }
      : null
  );
  const [pending, startTransition] = useTransition();

  function submit() {
    startTransition(async () => {
      const res = await submitQuizAttempt({ quizId, answers, rating });
      setResult(res);
    });
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <div>
          <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">{mode}</span>
          <h3 className="mt-1 font-semibold">{title}</h3>
        </div>
        {timeLimitSecs && (
          <span className="flex items-center gap-1 text-xs text-muted">
            <Clock className="h-3.5 w-3.5" /> {Math.round(timeLimitSecs / 60)} min limit
          </span>
        )}
      </div>

      {result && (
        <div className="flex items-center justify-between rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm text-accent">
          <span className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4" /> Recorded! {result.totalMarks > 0 ? `Score: ${result.score} / ${result.totalMarks}` : "Thank you for your feedback."}
          </span>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q) => {
          const opts = Array.isArray(q.options) ? q.options : [];
          return (
            <div key={q.id} className="rounded-lg border border-line bg-bg p-4 space-y-2 text-sm">
              <p className="font-medium">
                {q.position}. {q.prompt} {q.marks > 0 && <span className="text-xs text-muted">({q.marks}m)</span>}
              </p>

              {(q.type === "MCQ" || q.type === "TRUE_FALSE") && (
                <div className="grid gap-1.5 sm:grid-cols-2 pt-1">
                  {opts.map((opt: any) => {
                    const label = typeof opt === "string" ? opt : opt.label;
                    const text = typeof opt === "string" ? opt : `${opt.label}) ${opt.text}`;
                    return (
                      <label key={label} className="flex cursor-pointer items-center gap-2 rounded border border-line bg-surface px-3 py-2 text-xs hover:border-brand">
                        <input
                          type="radio"
                          name={q.id}
                          checked={answers[q.id] === label}
                          onChange={() => setAnswers((p) => ({ ...p, [q.id]: label }))}
                        />
                        <span>{text}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {q.type === "EMOJI" && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {(opts.length ? opts : ["🤩 Confident", "🙂 Good", "🤔 Need Practice", "😵 Stuck"]).map((em: any) => {
                    const val = typeof em === "string" ? em : em.text;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: val }))}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${answers[q.id] === val ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === "RATING" && (
                <div className="flex gap-2 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setRating(star);
                        setAnswers((p) => ({ ...p, [q.id]: star }));
                      }}
                      className={`rounded-lg border px-3 py-1 text-xs font-semibold ${(answers[q.id] ?? rating) >= star ? "border-amber-500 bg-amber-500/15 text-amber-600" : "border-line bg-surface"}`}
                    >
                      ★ {star}
                    </button>
                  ))}
                </div>
              )}

              {(q.type === "SHORT_ANSWER" || q.type === "REFLECTION") && (
                <textarea
                  rows={2}
                  value={answers[q.id] ?? ""}
                  onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                  placeholder="Write your response..."
                  className="input text-xs"
                />
              )}
            </div>
          );
        })}
      </div>

      <button type="button" disabled={pending} onClick={submit} className="btn text-sm">
        {pending ? "Submitting..." : result ? "Update / Resubmit Response" : "Submit Response"}
      </button>

      {leaderboard.length > 0 && (
        <div className="rounded-lg border border-line bg-bg p-4 space-y-2">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
            <Trophy className="h-3.5 w-3.5 text-amber-500" /> Live Leaderboard
          </h4>
          <ul className="space-y-1 text-xs">
            {leaderboard.slice(0, 10).map((r, i) => (
              <li key={i} className="flex justify-between rounded bg-surface px-3 py-1.5">
                <span><strong>#{i + 1}</strong> {r.studentName}</span>
                <span className="font-semibold text-brand">{r.score ?? 0} pts</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
