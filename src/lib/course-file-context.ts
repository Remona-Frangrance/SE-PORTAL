import { prisma } from "@/lib/prisma";
import type { CourseFilePreviewData } from "@/components/course-file-preview";

export async function getCourseFilePreviewData(
  courseId: string,
  includeRoster: boolean,
  onlySection?: string | string[],
  preloadedCourse?: any,
): Promise<CourseFilePreviewData | null> {
  const secs = onlySection
    ? new Set((Array.isArray(onlySection) ? onlySection : [onlySection]).map((s) => s.toUpperCase()))
    : null;
  const needAll = !secs;
  const has = (code: string) => Boolean(secs?.has(code));
  const course = preloadedCourse ?? (await prisma.course.findUnique({ where: { id: courseId } }));
  if (!course) return null;

  const needOutcomes = needAll || has("C");
  const needUnits = needAll || has("B");
  const needPracticals = needAll || has("K") || has("F");
  const needAlas = needAll || has("E") || has("F");
  const needSee = needAll || has("L");
  const needMaterials = needAll || has("I");
  const needQuestions = needAll || has("J") || has("V");
  const needQuizzes = needAll || has("W");
  const needMicro = needAll || has("G") || has("H");
  const needRoster = includeRoster && (needAll || has("F"));

  const [
    outcomes,
    units,
    practicals,
    alas,
    seeTasks,
    materials,
    questions,
    quizzes,
    trackers,
    totalMicro,
    enrollments,
  ] = await Promise.all([
    needOutcomes ? prisma.courseOutcome.findMany({ where: { courseId }, orderBy: { code: "asc" } }) : Promise.resolve([]),
    needUnits
      ? prisma.unit.findMany({
          where: { courseId },
          orderBy: { number: "asc" },
          include: { _count: { select: { sessions: true } } },
        })
      : Promise.resolve([]),
    needPracticals
      ? prisma.practical.findMany({
          where: { courseId },
          orderBy: { number: "asc" },
          select: { id: true, number: true, unitNumber: true, title: true, toolsUsed: true, publishState: true },
        })
      : Promise.resolve([]),
    needAlas
      ? prisma.ala.findMany({
          where: { courseId },
          orderBy: { number: "asc" },
          select: { id: true, number: true, title: true, type: true, maxMarks: true },
        })
      : Promise.resolve([]),
    needSee
      ? prisma.seeTask.findMany({
          where: { courseId },
          orderBy: { number: "asc" },
          select: { id: true, number: true, title: true, maxMarks: true, toolsOutput: true, prepSessions: true },
        })
      : Promise.resolve([]),
    needMaterials
      ? prisma.learningMaterial.findMany({
          where: { session: { unit: { courseId } } },
          select: { id: true, type: true, title: true, session: { select: { number: true } } },
          orderBy: [{ session: { number: "asc" } }, { position: "asc" }],
        })
      : Promise.resolve([]),
    needQuestions
      ? prisma.importantQuestion.findMany({
          where: { courseId },
          select: { id: true, code: true, category: true, prompt: true, marks: true },
          orderBy: [{ unitNumber: "asc" }, { code: "asc" }],
        })
      : Promise.resolve([]),
    needQuizzes
      ? prisma.quiz.findMany({
          where: { courseId },
          select: { id: true, title: true, joinCode: true, isLive: true, publishState: true },
          orderBy: { title: "asc" },
        })
      : Promise.resolve([]),
    needMicro
      ? prisma.sessionTracker.findMany({
          where: { session: { unit: { courseId } } },
          select: { status: true, remarks: true, session: { select: { id: true, number: true, title: true } } },
        })
      : Promise.resolve([]),
    needMicro ? prisma.microSession.count({ where: { session: { unit: { courseId } } } }) : Promise.resolve(0),
    needRoster
      ? prisma.enrollment.findMany({
          where: { courseId },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                rollNo: true,
                email: true,
                progress: { select: { sessionId: true } },
                practicalSubs: { where: { status: { in: ["SUBMITTED", "REVIEWED"] } }, select: { id: true } },
                alaSubs: { where: { status: { in: ["SUBMITTED", "REVIEWED"] } }, select: { id: true } },
              },
            },
          },
          orderBy: { user: { rollNo: "asc" } },
        })
      : Promise.resolve([]),
  ]);

  const matCounts = new Map<string, number>();
  for (const m of materials) matCounts.set(m.type, (matCounts.get(m.type) ?? 0) + 1);

  const qCounts = new Map<string, number>();
  for (const q of questions) {
    const k = q.category || "General";
    qCounts.set(k, (qCounts.get(k) ?? 0) + 1);
  }

  return {
    course: {
      id: course.id,
      code: course.code,
      title: course.title,
      facultyName: course.facultyName,
      prerequisite: course.prerequisite,
      teachingScheme: course.teachingScheme,
      coPoMatrix: course.coPoMatrix,
      referenceBooks: course.referenceBooks,
    },
    outcomes,
    units,
    practicals,
    alas,
    seeTasks,
    materialsCountByType: Array.from(matCounts.entries()).map(([type, count]) => ({ type, count })),
    sampleMaterials: materials.map((m) => ({
      id: m.id,
      type: m.type,
      title: m.title,
      sessionNumber: m.session.number,
    })),
    questionsCountByCategory: Array.from(qCounts.entries()).map(([category, count]) => ({ category, count })),
    assignmentQuestions: questions.filter((q) => /assignment/i.test(q.category ?? "")),
    quizzes,
    microSummary: {
      total: totalMicro,
      planned: trackers.filter((t) => t.status === "PLANNED").length || totalMicro,
      conducted: trackers.filter((t) => t.status === "CONDUCTED").length,
      postponed: trackers.filter((t) => t.status === "POSTPONED").length,
    },
    postponedSessions: trackers
      .filter((t) => t.status === "POSTPONED")
      .map((t) => ({ id: t.session.id, number: t.session.number, title: t.session.title, remarks: t.remarks })),
    studentRoster: needRoster
      ? enrollments.map((e) => ({
          id: e.user.id,
          name: e.user.name,
          rollNo: e.user.rollNo,
          email: e.user.email,
          sessionsDone: new Set(e.user.progress.map((p) => p.sessionId)).size,
          practicalsDone: e.user.practicalSubs.length,
          alasDone: e.user.alaSubs.length,
        }))
      : undefined,
  };
}
