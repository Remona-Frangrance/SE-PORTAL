import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import {
  getCachedSessionsSummary,
  getCachedUnits,
  isVisibleToStudent,
  publishedOnlyWhere,
  visibleWhere,
} from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { ProgressToggle, StudentNoteEditor } from "@/components/student-session-widgets";
import { StudentQuizPlayer } from "@/components/student-quiz-player";
import { ActionForm } from "@/components/action-form";
import { getPlmSession } from "@/lib/plm-activities";
import { submitDoubt } from "@/actions/student";

export const dynamic = "force-dynamic";

export default async function StudentSessionLearningPage({ params }: { params: { id: string } }) {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();
  const pub = publishedOnlyWhere();

  const [session, cachedUnits, cachedSessions] = await Promise.all([
    prisma.session.findUnique({
      where: { id: params.id },
      include: {
        unit: true,
        topics: { orderBy: { position: "asc" } },
        materials: { where: vis, orderBy: { position: "asc" } },
        practicals: { where: vis, orderBy: { number: "asc" } },
        alas: { include: { ala: true } },
        videos: { where: pub },
        questions: { where: pub, orderBy: { code: "asc" } },
        quizzes: {
          where: pub,
          include: {
            questions: { orderBy: { position: "asc" } },
            responses: { where: { studentId: user.id } },
          },
        },
        micro: true,
      },
    }),
    getCachedUnits(),
    getCachedSessionsSummary(),
  ]);

  if (!session || !isVisibleToStudent(session.publishState, session.publishAt) || !isVisibleToStudent(session.unit.publishState, session.unit.publishAt)) {
    notFound();
  }

  const visibleUnitIds = new Set(
    cachedUnits.filter((u) => isVisibleToStudent(u.publishState, u.publishAt)).map((u) => u.id),
  );
  const allVisibleSessions = cachedSessions.filter(
    (s) => visibleUnitIds.has(s.unitId) && isVisibleToStudent(s.publishState, s.publishAt),
  );

  const [progressList, note, practicalSubs, sessionDoubts, activityLog] = await Promise.all([
    prisma.studentProgress.findMany({ where: { studentId: user.id, sessionId: session.id } }),
    prisma.studentNote.findUnique({ where: { studentId_sessionId: { studentId: user.id, sessionId: session.id } } }),
    prisma.practicalSubmission.findMany({ where: { studentId: user.id, practicalId: { in: session.practicals.map((p) => p.id) } } }),
    prisma.doubt.findMany({
      where: { studentId: user.id, sessionId: session.id },
      orderBy: { createdAt: "desc" },
      include: { replies: { include: { author: { select: { name: true, role: true } } }, orderBy: { createdAt: "asc" } } },
    }),
    prisma.sessionActivityLog.findUnique({
      where: { studentId_sessionId: { studentId: user.id, sessionId: session.id } },
      select: {
        id: true,
        predictedAt: true,
        submittedAt: true,
        confidence: true,
        feedbackRating: true,
        explanation: true,
        muddiestPoint: true,
        facultyRemark: true,
      },
    }),
  ]);
  const plmPlan = getPlmSession(session.number);

  const idx = allVisibleSessions.findIndex((x) => x.id === session.id);
  const prev = idx > 0 ? allVisibleSessions[idx - 1] : null;
  const next = idx >= 0 && idx + 1 < allVisibleSessions.length ? allVisibleSessions[idx + 1] : null;
  const completedKeys = new Set(progressList.map((p) => p.itemKey));
  const subMap = new Map(practicalSubs.map((s) => [s.practicalId, s.status]));

  // Only show MicroSession details if faculty explicitly published the MicroSession itself (otherwise students only see approved overview/materials!)
  const microPublic = session.micro && isVisibleToStudent(session.micro.publishState, session.micro.publishAt) ? session.micro : null;

  return (
    <div className="space-y-8">
      {/* Prev / Next Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/student/sessions" className="text-xs font-medium text-brand hover:underline">← All Sessions</Link>
        <div className="flex gap-2">
          {prev && <Link href={`/student/sessions/${prev.id}`} className="btn-ghost text-xs">← S{prev.number}</Link>}
          {next && <Link href={`/student/sessions/${next.id}`} className="btn-ghost text-xs">S{next.number} →</Link>}
        </div>
      </div>

      <PageTitle
        title={`Session ${session.number}: ${session.title}`}
        sub={`Unit ${session.unit.number}: ${session.unit.title}`}
      />

      {/* Clean New-Tab Launcher Card for Interactive Flashcard Activity */}
      {plmPlan && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-5 shadow-sm">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 font-bold text-white">
                Interactive Lab
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-slate-600 border border-slate-200">
                {plmPlan.sessionType}
              </span>
              {activityLog?.submittedAt ? (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                  Completed ✓
                </span>
              ) : activityLog?.predictedAt ? (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800">
                  In Progress
                </span>
              ) : null}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">{plmPlan.activityName}</h2>
          </div>

          <a
            href={`/activity/${session.id}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95"
          >
            Open Interactive Activity in New Tab ↗
          </a>
        </section>
      )}

      {/* Overview & Learning Objectives */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Session Overview</h2>
            <ProgressToggle sessionId={session.id} itemKey="overview" label="Mark Read" completed={completedKeys.has("overview")} />
          </div>
          <p className="text-sm text-muted whitespace-pre-line">{session.overview || "Explore the topics, examples, and practical activities below."}</p>
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 space-y-2">
          <h2 className="font-semibold">Learning Objectives</h2>
          <p className="text-sm text-muted whitespace-pre-line">{session.objectives || "Understand key concepts and apply them to your mini-project."}</p>
          {microPublic?.homework && (
            <div className="mt-3 rounded-lg border border-line bg-bg p-3 text-xs">
              <strong>Homework & Practice:</strong>
              <p className="mt-1 whitespace-pre-line text-muted">{microPublic.homework}</p>
            </div>
          )}
        </section>
      </div>

      {/* Topics & Activity Checklist */}
      {session.topics.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Topics & Concepts (Click to mark completed)</h2>
          <div className="grid gap-2.5 md:grid-cols-2">
            {session.topics.map((t) => (
              <div key={t.id} className="rounded-lg border border-line bg-bg p-3 space-y-2">
                <ProgressToggle sessionId={session.id} itemKey={`topic:${t.id}`} label={`${t.position}. ${t.title}`} completed={completedKeys.has(`topic:${t.id}`)} />
                {t.detail && <p className="text-xs text-muted pl-1">{t.detail}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Linked Practicals */}
      {session.practicals.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Hands-on Practical Activities & Interactive Tools</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {session.practicals.map((p) => (
              <div key={p.id} className="rounded-xl border border-line bg-bg p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">Practical {p.number} · {p.toolType}</span>
                  <span className="text-muted">{subMap.get(p.id) ?? "NOT_STARTED"}</span>
                </div>
                <h3 className="font-semibold text-sm">{p.title}</h3>
                <p className="text-xs text-muted">{p.aim ?? p.description}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-muted">Tools: {p.toolsUsed ?? "Portal Workbench"}</span>
                  <Link href={`/student/practicals/${p.id}`} className="btn !py-1.5 text-xs">Open Workbench →</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mapped ALAs */}
      {session.alas.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Mapped ALA Activities</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {session.alas.map(({ ala }) => (
              <Link key={ala.id} href="/student/alas" className="rounded-lg border border-line bg-bg p-4 hover:border-brand">
                <span className="text-xs font-semibold text-brand">ALA {ala.number} ({ala.maxMarks ?? 10} Marks)</span>
                <h3 className="font-semibold text-sm">{ala.title}</h3>
                <p className="mt-1 text-xs text-muted line-clamp-2">{ala.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* PPTs, Notes, Java Code Specimens, Self Study & Examples */}
      {session.materials.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Notes, PPTs, Real-World Examples & Code Specimens</h2>
          <div className="space-y-3">
            {session.materials.map((m) => (
              <div key={m.id} className="rounded-lg border border-line bg-bg p-4 space-y-2 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">{m.type}</span>
                    <h3 className="font-semibold">{m.title}</h3>
                  </div>
                  <ProgressToggle sessionId={session.id} itemKey={`mat:${m.id}`} label="Reviewed" completed={completedKeys.has(`mat:${m.id}`)} />
                </div>
                {m.url && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <a href={m.url} target="_blank" rel="noreferrer" className="btn !py-1 !px-3 text-xs">
                        {m.type === "PPT" ? "Download / Open PPT Slides ↗" : `Open ${m.type} ↗`}
                      </a>
                      <a href={m.url} download className="btn-ghost !py-1 !px-3 text-xs">
                        Download
                      </a>
                    </div>
                    {(m.type === "PDF" || m.url.toLowerCase().includes(".pdf")) && (
                      <iframe src={`${m.url}#view=FitH`} title={m.title} className="h-[520px] w-full rounded-lg border border-line bg-white" />
                    )}
                  </div>
                )}
                {m.body && <pre className="rounded border border-line bg-surface p-3 text-xs whitespace-pre-wrap overflow-x-auto">{m.body}</pre>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Embedded Videos */}
      {session.videos.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Video Lectures</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {session.videos.map((v) => (
              <div key={v.id} className="overflow-hidden rounded-lg border border-line bg-bg">
                <div className="aspect-video w-full">
                  <iframe src={`https://www.youtube.com/embed/${v.youtubeId}`} title={v.title} className="h-full w-full" allowFullScreen />
                </div>
                <div className="p-3 text-xs font-medium">{v.title}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Important Questions */}
      {session.questions.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Session Important Questions (Real-Life, Case-Based, Open-Book & Unsolved)</h2>
          <div className="space-y-2.5 text-sm">
            {session.questions.map((q) => (
              <div key={q.id} className="rounded-lg border border-line bg-bg p-3.5 space-y-1">
                <div className="flex flex-wrap gap-2 text-xs text-muted">
                  {q.code && <span className="font-mono font-semibold text-brand">{q.code}</span>}
                  {q.category && <span>{q.category}</span>}
                  {q.bloomLevel && <span>Bloom: {q.bloomLevel}</span>}
                </div>
                <p className="font-medium">{q.prompt}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Exit Tickets & Quizzes */}
      {session.quizzes.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Exit Ticket & Quick Check</h2>
          {session.quizzes.map((qz) => (
            <StudentQuizPlayer
              key={qz.id}
              quizId={qz.id}
              title={qz.title}
              mode={qz.mode}
              timeLimitSecs={qz.timeLimitSecs}
              questions={qz.questions.map((x) => ({
                id: x.id,
                position: x.position,
                type: x.type,
                prompt: x.prompt,
                options: x.options as any,
                marks: x.marks,
              }))}
              existingScore={qz.responses[0]?.score}
            />
          ))}
        </section>
      )}

      {/* Student Personal Notes + Inline Doubt Submission */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">My Session Notes (Private)</h2>
          <StudentNoteEditor sessionId={session.id} initialBody={note?.body ?? ""} />
        </section>

        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">Ask a Doubt on Session {session.number}</h2>
            <Link href="/student/doubts" prefetch={false} className="text-xs font-medium text-brand hover:underline">
              All My Doubts →
            </Link>
          </div>
          <ActionForm
            action={submitDoubt}
            resetOnSuccess
            successMessage="Doubt submitted to faculty!"
            successLink={{ href: "/student/doubts", label: "Track in My Doubts →" }}
            className="space-y-2.5 text-sm"
          >
            <input type="hidden" name="sessionId" value={session.id} />
            <input name="title" required minLength={2} placeholder="Short doubt summary" className="input" />
            <textarea name="body" rows={3} required minLength={2} placeholder="Describe your question or where you got stuck..." className="input" />
            <input name="attachmentUrl" placeholder="Screenshot / Drive URL (optional)" className="input text-xs" />
            <button type="submit" className="btn text-xs">Submit Doubt to Faculty</button>
          </ActionForm>
          {sessionDoubts.length > 0 && (
            <div className="space-y-2 border-t border-line pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Your Doubts on Session {session.number} ({sessionDoubts.length})
              </p>
              {sessionDoubts.map((d) => (
                <div key={d.id} className="rounded-lg border border-line bg-bg p-3 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-ink">{d.title}</span>
                    <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">{d.status}</span>
                  </div>
                  <p className="text-muted whitespace-pre-line">{d.body}</p>
                  {d.replies.map((r) => (
                    <div key={r.id} className="rounded border border-brand/20 bg-surface p-2">
                      <span className="font-semibold">{r.author.name} ({r.author.role}):</span> {r.body}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
