"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { getPrimaryCourse } from "@/lib/queries";

function revalidateStudent() {
  for (const p of [
    "/student",
    "/student/sessions",
    "/student/practicals",
    "/student/alas",
    "/student/videos",
    "/student/questions",
    "/student/doubts",
    "/student/project",
    "/student/project/showcase",
    "/student/progress",
    "/student/notifications",
    "/student/live",
    "/faculty",
    "/faculty/practicals",
    "/faculty/alas",
    "/faculty/doubts",
    "/faculty/projects",
    "/faculty/reports",
    "/faculty/exit-tickets",
  ]) {
    revalidatePath(p);
  }
}

export async function toggleSessionProgress(sessionId: string, itemKey: string, kind: "PRACTICAL" | "ALA" | "ACTIVITY" = "ACTIVITY") {
  const user = await requireRole("STUDENT");
  const existing = await prisma.studentProgress.findUnique({
    where: { studentId_sessionId_itemKey: { studentId: user.id, sessionId, itemKey } },
  });
  if (existing) {
    await prisma.studentProgress.delete({ where: { id: existing.id } });
  } else {
    await prisma.studentProgress.create({
      data: { studentId: user.id, sessionId, itemKey, kind },
    });
  }
  revalidateStudent();
}

export async function saveStudentNote(sessionId: string, body: string) {
  const user = await requireRole("STUDENT");
  const clean = z.string().max(20000).parse(body);
  await prisma.studentNote.upsert({
    where: { studentId_sessionId: { studentId: user.id, sessionId } },
    update: { body: clean },
    create: { studentId: user.id, sessionId, body: clean },
  });
  revalidateStudent();
}

export async function savePracticalWorkspace(input: {
  practicalId: string;
  workspace: any;
  submit?: boolean;
}) {
  const user = await requireRole("STUDENT");
  const d = z.object({ practicalId: z.string(), workspace: z.any(), submit: z.boolean().optional() }).parse(input);
  await prisma.practicalSubmission.upsert({
    where: { practicalId_studentId: { practicalId: d.practicalId, studentId: user.id } },
    update: {
      workspace: d.workspace,
      status: d.submit ? "SUBMITTED" : "IN_PROGRESS",
      submittedAt: d.submit ? new Date() : undefined,
    },
    create: {
      practicalId: d.practicalId,
      studentId: user.id,
      workspace: d.workspace,
      status: d.submit ? "SUBMITTED" : "IN_PROGRESS",
      submittedAt: d.submit ? new Date() : null,
    },
  });
  revalidateStudent();
}

export async function submitAlaWork(form: FormData) {
  const user = await requireRole("STUDENT");
  const d = z
    .object({
      alaId: z.string(),
      content: z.string().trim().min(10, "Please enter a detailed response.").max(30000),
      artifactUrl: z.string().trim().max(500).optional(),
      action: z.enum(["draft", "submit"]).default("submit"),
    })
    .parse(Object.fromEntries(form));
  await prisma.alaSubmission.upsert({
    where: { alaId_studentId: { alaId: d.alaId, studentId: user.id } },
    update: {
      content: d.content,
      filePaths: d.artifactUrl ? [d.artifactUrl] : [],
      status: d.action === "submit" ? "SUBMITTED" : "IN_PROGRESS",
      submittedAt: d.action === "submit" ? new Date() : undefined,
    },
    create: {
      alaId: d.alaId,
      studentId: user.id,
      content: d.content,
      filePaths: d.artifactUrl ? [d.artifactUrl] : [],
      status: d.action === "submit" ? "SUBMITTED" : "IN_PROGRESS",
      submittedAt: d.action === "submit" ? new Date() : null,
    },
  });
  revalidateStudent();
}

export async function submitQuizAttempt(input: {
  quizId: string;
  answers: Record<string, string | string[] | number>;
  rating?: number;
}) {
  const user = await requireRole("STUDENT");
  const quiz = await prisma.quiz.findUniqueOrThrow({
    where: { id: input.quizId },
    include: { questions: true },
  });

  let score = 0;
  const answerRows: { questionId: string; value: any; isCorrect: boolean | null }[] = [];

  for (const q of quiz.questions) {
    const val = input.answers[q.id];
    let isCorrect: boolean | null = null;
    if (q.correct && typeof q.correct === "object" && "answer" in (q.correct as any)) {
      const expected = String((q.correct as any).answer ?? "").trim().toUpperCase();
      const got = Array.isArray(val) ? val.join(",") : String(val ?? "").trim().toUpperCase();
      if (expected) {
        isCorrect = got === expected;
        if (isCorrect) score += q.marks;
      }
    }
    answerRows.push({ questionId: q.id, value: val ?? "", isCorrect });
  }

  await prisma.$transaction(async (tx) => {
    const existing = await tx.quizResponse.findUnique({
      where: { quizId_studentId: { quizId: quiz.id, studentId: user.id } },
    });
    if (existing) {
      await tx.quizAnswer.deleteMany({ where: { responseId: existing.id } });
      await tx.quizResponse.update({
        where: { id: existing.id },
        data: { score, rating: input.rating ?? null, submittedAt: new Date() },
      });
      await tx.quizAnswer.createMany({
        data: answerRows.map((a) => ({ responseId: existing.id, ...a })),
      });
    } else {
      await tx.quizResponse.create({
        data: {
          quizId: quiz.id,
          studentId: user.id,
          score,
          rating: input.rating ?? null,
          answers: { create: answerRows },
        },
      });
    }
  });
  revalidateStudent();
  return { score, totalMarks: quiz.questions.reduce((acc, q) => acc + q.marks, 0) };
}

export async function submitDoubt(form: FormData) {
  const user = await requireRole("STUDENT");
  const d = z
    .object({
      sessionId: z.string().optional(),
      title: z.string().trim().min(3).max(200),
      body: z.string().trim().min(5).max(8000),
      attachmentUrl: z.string().trim().max(500).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.doubt.create({
    data: {
      studentId: user.id,
      sessionId: d.sessionId || null,
      title: d.title,
      body: d.body,
      attachments: d.attachmentUrl ? [d.attachmentUrl] : [],
      status: "PENDING",
    },
  });
  revalidateStudent();
}

export async function addStudentDoubtFollowUp(form: FormData) {
  const user = await requireRole("STUDENT");
  const d = z.object({ doubtId: z.string(), body: z.string().trim().min(2).max(4000) }).parse(Object.fromEntries(form));
  const doubt = await prisma.doubt.findUniqueOrThrow({ where: { id: d.doubtId } });
  if (doubt.studentId !== user.id) throw new Error("Forbidden");
  await prisma.doubtReply.create({ data: { doubtId: doubt.id, authorId: user.id, body: d.body, attachments: [] } });
  if (doubt.status === "RESOLVED") {
    await prisma.doubt.update({ where: { id: doubt.id }, data: { status: "PENDING" } });
  }
  revalidateStudent();
}

export async function toggleVideoState(videoId: string, field: "completed" | "favourite") {
  const user = await requireRole("STUDENT");
  const cur = await prisma.videoState.findUnique({ where: { videoId_studentId: { videoId, studentId: user.id } } });
  const nextVal = cur ? !cur[field] : true;
  await prisma.videoState.upsert({
    where: { videoId_studentId: { videoId, studentId: user.id } },
    update: { [field]: nextVal },
    create: { videoId, studentId: user.id, [field]: nextVal },
  });
  revalidateStudent();
}

export async function saveStudentProject(form: FormData) {
  const user = await requireRole("STUDENT");
  const course = await getPrimaryCourse();
  if (!course) throw new Error("Course not initialized");
  const d = z
    .object({
      title: z.string().trim().min(2).max(200),
      problemStatement: z.string().max(4000).optional(),
      targetUsers: z.string().max(2000).optional(),
      solution: z.string().max(4000).optional(),
      processModel: z.string().max(2000).optional(),
      functionalReqs: z.string().max(8000).optional(),
      nonFunctionalReqs: z.string().max(8000).optional(),
      architectureNotes: z.string().max(6000).optional(),
      diagramLinks: z.string().max(4000).optional(),
      testSummary: z.string().max(6000).optional(),
      wbsTimeline: z.string().max(6000).optional(),
      presentationUrl: z.string().max(500).optional(),
      showcaseEnabled: z.string().optional(),
    })
    .parse(Object.fromEntries(form));

  const sections = {
    processModel: d.processModel || "",
    functionalReqs: (d.functionalReqs || "").split("\n").map((s) => s.trim()).filter(Boolean),
    nonFunctionalReqs: (d.nonFunctionalReqs || "").split("\n").map((s) => s.trim()).filter(Boolean),
    architectureNotes: d.architectureNotes || "",
    diagramLinks: d.diagramLinks || "",
    testSummary: d.testSummary || "",
    wbsTimeline: d.wbsTimeline || "",
    presentationUrl: d.presentationUrl || "",
  };

  await prisma.studentProject.upsert({
    where: { studentId: user.id },
    update: {
      title: d.title,
      problemStatement: d.problemStatement || null,
      targetUsers: d.targetUsers || null,
      solution: d.solution || null,
      sections,
      showcaseEnabled: d.showcaseEnabled === "on",
    },
    create: {
      courseId: course.id,
      studentId: user.id,
      title: d.title,
      problemStatement: d.problemStatement || null,
      targetUsers: d.targetUsers || null,
      solution: d.solution || null,
      sections,
      showcaseEnabled: d.showcaseEnabled === "on",
    },
  });
  revalidateStudent();
}

export async function updateMilestoneSubmission(form: FormData) {
  const user = await requireRole("STUDENT");
  const d = z
    .object({
      templateId: z.string(),
      notes: z.string().trim().min(5).max(8000),
      artifactUrl: z.string().trim().max(500).optional(),
      action: z.enum(["progress", "submit"]).default("submit"),
    })
    .parse(Object.fromEntries(form));
  const project = await prisma.studentProject.findUnique({ where: { studentId: user.id } });
  if (!project) throw new Error("Save your project charter first.");
  await prisma.milestone.upsert({
    where: { projectId_templateId: { projectId: project.id, templateId: d.templateId } },
    update: {
      status: d.action === "submit" ? "SUBMITTED" : "IN_PROGRESS",
      content: { notes: d.notes, artifactUrl: d.artifactUrl || "" },
      submittedAt: d.action === "submit" ? new Date() : undefined,
    },
    create: {
      projectId: project.id,
      templateId: d.templateId,
      status: d.action === "submit" ? "SUBMITTED" : "IN_PROGRESS",
      content: { notes: d.notes, artifactUrl: d.artifactUrl || "" },
      submittedAt: d.action === "submit" ? new Date() : null,
    },
  });
  revalidateStudent();
}

export async function markNotificationRead(id: string) {
  const user = await requireRole("STUDENT");
  await prisma.notification.updateMany({ where: { id, userId: user.id }, data: { readAt: new Date() } });
  revalidateStudent();
}

export async function markAllNotificationsRead() {
  const user = await requireRole("STUDENT");
  await prisma.notification.updateMany({ where: { userId: user.id, readAt: null }, data: { readAt: new Date() } });
  revalidateStudent();
}
