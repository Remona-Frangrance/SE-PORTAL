import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { publishedOnlyWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { StudentQuizPlayer } from "@/components/student-quiz-player";

export const dynamic = "force-dynamic";

export default async function StudentLiveQuizRoom({ searchParams }: { searchParams: { code?: string } }) {
  const user = await requirePageRole("STUDENT");
  const pub = publishedOnlyWhere();
  const code = searchParams.code?.trim().toUpperCase();

  const liveQuizzes = await prisma.quiz.findMany({
    where: {
      ...pub,
      ...(code ? { joinCode: code } : { OR: [{ isLive: true }, { mode: "QUIZ" }] }),
    },
    orderBy: [{ isLive: "desc" }, { createdAt: "desc" }],
    include: {
      questions: { orderBy: { position: "asc" } },
      responses: { include: { student: true }, orderBy: [{ score: "desc" }, { submittedAt: "asc" }] },
    },
  });

  const active = liveQuizzes[0] ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Live Classroom Quiz Arena (Kahoot-Style)"
          sub="Enter the classroom join code shared by your faculty (default demo code: SE2026) to compete on the live leaderboard."
        />
        <Link href="/student" className="text-xs text-brand hover:underline">← Back to Dashboard</Link>
      </div>

      <form className="flex flex-wrap gap-2 rounded-xl border border-line bg-surface p-4 text-sm">
        <input name="code" defaultValue={code ?? active?.joinCode ?? "SE2026"} placeholder="Enter Join Code (e.g. SE2026)" className="input max-w-xs font-mono uppercase" />
        <button className="btn text-xs">Join Room</button>
      </form>

      {active ? (
        <StudentQuizPlayer
          quizId={active.id}
          title={active.title}
          mode={active.mode}
          timeLimitSecs={active.timeLimitSecs}
          questions={active.questions.map((x) => ({
            id: x.id,
            position: x.position,
            type: x.type,
            prompt: x.prompt,
            options: x.options as any,
            marks: x.marks,
          }))}
          existingScore={active.responses.find((r) => r.studentId === user.id)?.score}
          leaderboard={active.responses.map((r) => ({
            studentName: r.student.name,
            score: r.score,
            submittedAt: r.submittedAt.toISOString(),
          }))}
        />
      ) : (
        <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
          No live quiz found for code &quot;{code}&quot;. Ask faculty to enable Live Mode or try SE2026.
        </div>
      )}
    </div>
  );
}
