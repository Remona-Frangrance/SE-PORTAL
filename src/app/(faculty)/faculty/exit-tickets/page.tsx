import { prisma } from "@/lib/prisma";
import { getPrimaryCourseSummary, getCachedSessionsSummary } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionButton, ActionForm } from "@/components/action-form";
import { ConfirmButton } from "@/components/confirm-button";
import { createQuiz, addQuizQuestion, toggleQuizLive, deleteQuiz } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyExitTickets() {
  const [course, sessions, quizzes] = await Promise.all([
    getPrimaryCourseSummary(),
    getCachedSessionsSummary(),
    prisma.quiz.findMany({
      orderBy: [{ mode: "desc" }, { createdAt: "desc" }],
      include: {
        session: { select: { number: true } },
        questions: { orderBy: { position: "asc" } },
        responses: { include: { student: { select: { name: true } } }, orderBy: [{ score: "desc" }, { submittedAt: "asc" }] },
      },
    }),
  ]);

  return (
    <div className="space-y-6">
      <PageTitle
        title="Exit Tickets & Kahoot-Style Quizzes"
        sub="Build session exit tickets (What did you learn?, Difficulty, Rating, Emoji) and host live classroom quizzes with join codes & leaderboards."
      />

      {course && (
        <ActionForm action={createQuiz} resetOnSuccess successMessage="Quiz / Exit Ticket created!" className="grid gap-3 rounded-xl border border-line bg-surface p-5 md:grid-cols-4 text-sm">
          <input type="hidden" name="courseId" value={course.id} />
          <input name="title" placeholder="Quiz or Exit Ticket title" required className="input md:col-span-2" />
          <select name="mode" className="input" defaultValue="EXIT_TICKET">
            <option value="EXIT_TICKET">Exit Ticket</option>
            <option value="QUIZ">Scheduled Quiz</option>
            <option value="LIVE">Live Classroom (Kahoot Style)</option>
          </select>
          <select name="sessionId" className="input">
            <option value="">Course-wide (no single session)</option>
            {sessions.map((s) => <option key={s.id} value={s.id}>Session {s.number}: {s.title}</option>)}
          </select>
          <input name="timeLimitSecs" type="number" min={30} placeholder="Timer secs (optional)" className="input" />
          <input name="joinCode" placeholder="Join Code (auto for Live)" className="input" />
          <label className="flex items-center gap-2 text-xs text-muted md:col-span-2">
            <input type="checkbox" name="includeStandardExitTicket" defaultChecked />
            Include standard reflection questions (Learned, Difficult, Doubts, 1-5 Rating, Emoji)
          </label>
          <div><button type="submit" className="btn text-xs">+ Create Quiz / Exit Ticket</button></div>
        </ActionForm>
      )}

      <div className="space-y-4">
        {quizzes.map((q) => {
          const avgRating = q.responses.filter((r) => r.rating).length
            ? (q.responses.reduce((a, r) => a + (r.rating ?? 0), 0) / q.responses.filter((r) => r.rating).length).toFixed(1)
            : "—";
          return (
            <details key={q.id} className="rounded-xl border border-line bg-surface p-5">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">{q.mode}</span>
                    {q.joinCode && <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono font-bold text-emerald-700 dark:text-emerald-300">CODE: {q.joinCode}</span>}
                    {q.isLive && <span className="rounded bg-rose-500/15 px-2 py-0.5 font-bold text-rose-600">LIVE NOW</span>}
                    <span className="text-muted">{q.session ? `Session ${q.session.number}` : "Course-Wide"}</span>
                  </div>
                  <p className="mt-1 font-semibold">{q.title}</p>
                  <p className="text-xs text-muted">{q.questions.length} questions · {q.responses.length} responses · Avg rating: {avgRating}</p>
                </div>
                <UniversalPublishControl model="quiz" id={q.id} state={q.publishState} compact />
              </summary>

              <div className="mt-4 space-y-5 border-t border-line pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <ActionButton action={toggleQuizLive.bind(null, q.id, !q.isLive)} className="btn-ghost text-xs">
                    {q.isLive ? "Stop Live Classroom Mode" : "Start Live Kahoot Mode"}
                  </ActionButton>
                  <ConfirmButton action={deleteQuiz.bind(null, q.id)} message={`Delete "${q.title}"?`}>Delete Quiz</ConfirmButton>
                </div>

                {/* Add Question */}
                <ActionForm action={addQuizQuestion} resetOnSuccess successMessage="Question added!" className="rounded-lg border border-line bg-bg p-3 grid gap-2 md:grid-cols-4 text-xs">
                  <input type="hidden" name="quizId" value={q.id} />
                  <select name="type" className="input !py-1 text-xs" defaultValue="MCQ">
                    <option value="MCQ">MCQ</option>
                    <option value="TRUE_FALSE">True / False</option>
                    <option value="MULTI_SELECT">Multiple Select</option>
                    <option value="SHORT_ANSWER">Short Answer</option>
                    <option value="RATING">Rating (1-5)</option>
                    <option value="EMOJI">Emoji Feedback</option>
                    <option value="REFLECTION">Reflection</option>
                  </select>
                  <input name="prompt" placeholder="Question prompt" required className="input !py-1 md:col-span-2 text-xs" />
                  <input name="marks" type="number" defaultValue={1} min={0} className="input !py-1 text-xs" placeholder="Marks" />
                  <input name="optionA" placeholder="Option A" className="input !py-1 text-xs" />
                  <input name="optionB" placeholder="Option B" className="input !py-1 text-xs" />
                  <input name="optionC" placeholder="Option C" className="input !py-1 text-xs" />
                  <input name="optionD" placeholder="Option D" className="input !py-1 text-xs" />
                  <input name="correctAnswer" placeholder="Correct key (e.g. B or True)" className="input !py-1 md:col-span-2 text-xs" />
                  <div><button type="submit" className="btn !py-1 text-xs">+ Add Question</button></div>
                </ActionForm>

                {/* Questions */}
                <div className="max-h-64 overflow-y-auto space-y-1.5 text-xs">
                  {q.questions.map((ques) => (
                    <div key={ques.id} className="rounded border border-line bg-bg p-2.5">
                      <span className="font-semibold">Q{ques.position} ({ques.type}, {ques.marks}m):</span> {ques.prompt}
                      {(ques.correct as any)?.answer && (
                        <span className="ml-2 text-accent font-semibold">[Key: {(ques.correct as any).answer}]</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Live Leaderboard & Individual Responses */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Participation & Leaderboard ({q.responses.length})</h4>
                  {q.responses.length === 0 ? (
                    <p className="text-xs text-muted">No student responses yet.</p>
                  ) : (
                    <div className="overflow-x-auto rounded-lg border border-line">
                      <table className="w-full text-xs">
                        <thead className="border-b border-line bg-bg text-left text-muted">
                          <tr><th className="p-2">Rank</th><th className="p-2">Student</th><th className="p-2">Score</th><th className="p-2">Rating</th><th className="p-2">Submitted</th></tr>
                        </thead>
                        <tbody>
                          {q.responses.map((r, i) => (
                            <tr key={r.id} className="border-b border-line last:border-0">
                              <td className="p-2 font-bold">#{i + 1}</td>
                              <td className="p-2 font-medium">{r.student.name}</td>
                              <td className="p-2">{r.score ?? "—"}</td>
                              <td className="p-2">{r.rating ? `${r.rating}/5` : "—"}</td>
                              <td className="p-2 text-muted">{r.submittedAt.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
