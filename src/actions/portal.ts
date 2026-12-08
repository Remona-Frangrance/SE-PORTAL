"use server";

import { z } from "zod";
import { revalidatePath, revalidateTag } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import type { PublishState } from "@prisma/client";

function revalidateAll() {
  for (const p of [
    "/faculty",
    "/faculty/activities",
    "/faculty/course-information",
    "/faculty/course-file",
    "/faculty/course-file/showcase",
    "/faculty/micro-session-plans",
    "/faculty/syllabus",
    "/faculty/units-sessions",
    "/faculty/materials",
    "/faculty/practicals",
    "/faculty/alas",
    "/faculty/exit-tickets",
    "/faculty/videos",
    "/faculty/important-questions",
    "/faculty/doubts",
    "/faculty/students",
    "/faculty/running-case",
    "/faculty/projects",
    "/faculty/reports",
    "/faculty/announcements",
    "/faculty/settings",
    "/student",
    "/student/materials",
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
  ]) {
    revalidatePath(p);
  }
  revalidatePath("/student/sessions", "layout");
  revalidatePath("/student/practicals", "layout");
  revalidateTag("portal-data");
  revalidateTag("users");
}

export type PublishModel =
  | "courseDocument"
  | "microSession"
  | "learningMaterial"
  | "practical"
  | "ala"
  | "seeTask"
  | "quiz"
  | "video"
  | "importantQuestion"
  | "runningCase"
  | "unit"
  | "session"
  | "outcome";

export async function universalSetPublish(input: {
  model: PublishModel;
  id: string;
  state: PublishState;
  publishAt?: string;
}) {
  await requireRole("FACULTY");
  const d = z
    .object({
      model: z.string(),
      id: z.string(),
      state: z.enum(["FACULTY_ONLY", "PUBLISHED", "SCHEDULED"]),
      publishAt: z.string().optional(),
    })
    .parse(input);

  let publishAt: Date | null = null;
  if (d.state === "SCHEDULED") {
    publishAt = d.publishAt ? new Date(d.publishAt) : null;
    if (!publishAt || isNaN(+publishAt)) throw new Error("Choose a valid date/time.");
  }
  const data = { publishState: d.state, publishAt };
  const pubOnly = { publishState: d.state };

  switch (d.model as PublishModel) {
    case "courseDocument":
      await prisma.courseDocument.update({ where: { id: d.id }, data });
      break;
    case "microSession":
      await prisma.microSession.update({ where: { id: d.id }, data });
      break;
    case "learningMaterial":
      await prisma.learningMaterial.update({ where: { id: d.id }, data });
      break;
    case "practical":
      await prisma.practical.update({ where: { id: d.id }, data });
      break;
    case "ala":
      await prisma.ala.update({ where: { id: d.id }, data });
      break;
    case "seeTask":
      await prisma.seeTask.update({ where: { id: d.id }, data });
      break;
    case "quiz":
      await prisma.quiz.update({ where: { id: d.id }, data: pubOnly });
      break;
    case "video":
      await prisma.video.update({ where: { id: d.id }, data: pubOnly });
      break;
    case "importantQuestion":
      await prisma.importantQuestion.update({ where: { id: d.id }, data: pubOnly });
      break;
    case "runningCase":
      await prisma.runningCase.update({ where: { id: d.id }, data: pubOnly });
      break;
    case "unit":
      await prisma.unit.update({ where: { id: d.id }, data });
      break;
    case "session":
      await prisma.session.update({ where: { id: d.id }, data });
      break;
    case "outcome":
      await prisma.courseOutcome.update({ where: { id: d.id }, data });
      break;
  }
  revalidateAll();
}

// ───────── Course File A-Z ─────────
export async function updateCourseDocument(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      id: z.string(),
      title: z.string().trim().min(2).max(200),
      description: z.string().trim().max(2000).optional(),
      bodyMarkdown: z.string().max(40000).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.courseDocument.update({
    where: { id: d.id },
    data: { title: d.title, description: d.description || null, bodyMarkdown: d.bodyMarkdown || null },
  });
  revalidateAll();
}

export async function addCourseDocument(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      courseId: z.string(),
      category: z.enum([
        "COURSE_FILE",
        "COURSE_INFO",
        "OUTCOMES",
        "TEACHING_PLAN",
        "SYLLABUS",
        "SCHEDULE",
        "ALA_DOC",
        "ASSESSMENT_RECORD",
        "METHODOLOGY",
        "PERFORMANCE",
        "EVIDENCE",
        "OBSERVATION",
        "COMPLETION_REPORT",
        "DEPARTMENT",
        "OTHER",
      ]),
      sectionCode: z.string().trim().max(5).optional(),
      title: z.string().trim().min(2).max(200),
      description: z.string().trim().max(2000).optional(),
      bodyMarkdown: z.string().max(40000).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.courseDocument.create({
    data: {
      courseId: d.courseId,
      category: d.category,
      sectionCode: d.sectionCode || null,
      title: d.title,
      description: d.description || null,
      bodyMarkdown: d.bodyMarkdown || null,
      publishState: "FACULTY_ONLY",
    },
  });
  revalidateAll();
}

export async function addDocumentVersionRecord(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      documentId: z.string(),
      fileName: z.string().trim().min(1).max(200),
      mimeType: z.string().trim().min(1).max(120).default("application/pdf"),
      storagePath: z.string().trim().min(1).max(500),
      note: z.string().trim().max(500).optional(),
    })
    .parse(Object.fromEntries(form));
  const last = await prisma.documentVersion.findFirst({
    where: { documentId: d.documentId },
    orderBy: { version: "desc" },
  });
  await prisma.documentVersion.create({
    data: {
      documentId: d.documentId,
      version: (last?.version ?? 0) + 1,
      fileName: d.fileName,
      mimeType: d.mimeType,
      storagePath: d.storagePath,
      sizeBytes: 0,
      note: d.note || null,
    },
  });
  revalidateAll();
}

export async function deleteCourseDocument(id: string) {
  await requireRole("FACULTY");
  await prisma.courseDocument.delete({ where: { id } });
  revalidateAll();
}

// ───────── Micro Session Plans & Tracker ─────────
export async function updateMicroSessionPlan(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      sessionId: z.string(),
      methodology: z.string().max(4000).optional(),
      durationMins: z.coerce.number().int().min(10).max(360).optional(),
      activities: z.string().max(8000).optional(),
      alaMapping: z.string().max(500).optional(),
      assessment: z.string().max(4000).optional(),
      outcomes: z.string().max(4000).optional(),
      homework: z.string().max(4000).optional(),
      resources: z.string().max(4000).optional(),
      hookText: z.string().max(2000).optional(),
      gameDetails: z.string().max(2000).optional(),
      realLifeExamples: z.string().max(2000).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.microSession.upsert({
    where: { sessionId: d.sessionId },
    update: { ...d },
    create: { ...d, publishState: "FACULTY_ONLY" },
  });
  revalidateAll();
}

export async function generateAndApproveSessionFromMicro(sessionId: string) {
  const faculty = await requireRole("FACULTY");
  const s = await prisma.session.findUniqueOrThrow({
    where: { id: sessionId },
    include: { micro: true, unit: true },
  });
  if (!s.micro) throw new Error("Micro session plan not found.");
  const overview = [
    s.micro.methodology ? `Teaching Methodology:\n${s.micro.methodology}` : "",
    s.micro.hookText ? `Class Hook / Context:\n${s.micro.hookText}` : "",
    s.micro.realLifeExamples ? `Real-World Examples:\n${s.micro.realLifeExamples}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  const objectives = [
    s.micro.outcomes ? `Expected Outcome: ${s.micro.outcomes}` : "",
    s.micro.homework ? `Homework & Practice:\n${s.micro.homework}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  await prisma.$transaction([
    prisma.session.update({
      where: { id: s.id },
      data: { overview: overview || s.overview, objectives: objectives || s.objectives, publishState: "PUBLISHED" },
    }),
    prisma.microSession.update({
      where: { id: s.micro.id },
      data: {
        approvedAt: new Date(),
        approvedById: faculty.id,
        generatedDraft: { overview, objectives, approvedAt: new Date().toISOString() },
      },
    }),
  ]);
  revalidateAll();
}

export async function updateSessionTracker(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      sessionId: z.string(),
      status: z.enum(["PLANNED", "CONDUCTED", "POSTPONED", "CANCELLED"]),
      plannedOn: z.string().optional(),
      conductedOn: z.string().optional(),
      topicsCovered: z.string().max(2000).optional(),
      activitiesDone: z.string().max(2000).optional(),
      remarks: z.string().max(2000).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.sessionTracker.upsert({
    where: { sessionId: d.sessionId },
    update: {
      status: d.status,
      plannedOn: d.plannedOn ? new Date(d.plannedOn) : null,
      conductedOn: d.conductedOn ? new Date(d.conductedOn) : null,
      topicsCovered: d.topicsCovered || null,
      activitiesDone: d.activitiesDone || null,
      remarks: d.remarks || null,
    },
    create: {
      sessionId: d.sessionId,
      status: d.status,
      plannedOn: d.plannedOn ? new Date(d.plannedOn) : null,
      conductedOn: d.conductedOn ? new Date(d.conductedOn) : null,
      topicsCovered: d.topicsCovered || null,
      activitiesDone: d.activitiesDone || null,
      remarks: d.remarks || null,
    },
  });
  revalidateAll();
}

// ───────── Learning Materials ─────────
export async function addLearningMaterial(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      sessionId: z.string(),
      type: z.enum(["PPT", "NOTES", "PDF", "VIDEO", "EXAMPLE", "INTERACTIVE", "LINK", "CODE_SPECIMEN", "SELF_STUDY"]),
      title: z.string().trim().min(2).max(200),
      url: z.string().trim().max(1000).optional(),
      body: z.string().max(40000).optional(),
      publishState: z.enum(["FACULTY_ONLY", "PUBLISHED", "SCHEDULED"]).default("PUBLISHED"),
    })
    .parse(Object.fromEntries(form));
  const last = await prisma.learningMaterial.findFirst({ where: { sessionId: d.sessionId }, orderBy: { position: "desc" } });
  await prisma.learningMaterial.create({
    data: {
      sessionId: d.sessionId,
      type: d.type,
      title: d.title,
      url: d.url || null,
      body: d.body || null,
      position: (last?.position ?? 0) + 1,
      publishState: d.publishState,
    },
  });
  revalidateAll();
}

export async function deleteLearningMaterial(id: string) {
  await requireRole("FACULTY");
  await prisma.learningMaterial.delete({ where: { id } });
  revalidateAll();
}

// ───────── Practicals ─────────
export async function updatePractical(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      id: z.string(),
      title: z.string().trim().min(2).max(300),
      aim: z.string().max(2000).optional(),
      theory: z.string().max(8000).optional(),
      instructions: z.string().max(8000).optional(),
      toolsUsed: z.string().max(1000).optional(),
      toolType: z.string().max(40).optional(),
      conclusion: z.string().max(2000).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.practical.update({
    where: { id: d.id },
    data: {
      title: d.title,
      aim: d.aim || null,
      theory: d.theory || null,
      instructions: d.instructions || null,
      toolsUsed: d.toolsUsed || null,
      toolType: d.toolType || null,
      conclusion: d.conclusion || null,
    },
  });
  revalidateAll();
}

export async function addPractical(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      courseId: z.string(),
      sessionId: z.string().optional(),
      unitNumber: z.coerce.number().int().min(1).max(10),
      number: z.coerce.number().int().min(1).max(500),
      title: z.string().trim().min(2).max(300),
      aim: z.string().max(2000).optional(),
      instructions: z.string().max(8000).optional(),
      toolsUsed: z.string().max(1000).optional(),
      toolType: z.string().max(40).default("REPORT"),
    })
    .parse(Object.fromEntries(form));
  await prisma.practical.create({
    data: {
      courseId: d.courseId,
      sessionId: d.sessionId || null,
      unitNumber: d.unitNumber,
      number: d.number,
      title: d.title,
      aim: d.aim || null,
      instructions: d.instructions || null,
      toolsUsed: d.toolsUsed || null,
      toolType: d.toolType,
      publishState: "FACULTY_ONLY",
    },
  });
  revalidateAll();
}

export async function reviewPracticalSubmission(form: FormData) {
  const faculty = await requireRole("FACULTY");
  const d = z
    .object({
      submissionId: z.string(),
      status: z.enum(["REVIEWED", "RETURNED", "SUBMITTED", "IN_PROGRESS"]),
      marks: z.coerce.number().int().min(0).max(100).optional(),
      feedback: z.string().trim().min(1).max(4000),
    })
    .parse(Object.fromEntries(form));
  const sub = await prisma.practicalSubmission.update({
    where: { id: d.submissionId },
    data: { status: d.status },
    include: { practical: true },
  });
  await prisma.feedback.create({
    data: {
      authorId: faculty.id,
      practicalSubmissionId: sub.id,
      body: d.feedback,
      marks: d.marks ?? null,
    },
  });
  await prisma.notification.create({
    data: {
      userId: sub.studentId,
      title: `Feedback on P${sub.practical.number}: ${sub.practical.title}`,
      body: d.feedback,
      link: `/student/practicals/${sub.practicalId}`,
    },
  });
  revalidateAll();
}

// ───────── ALAs & SEE Tasks ─────────
export async function updateAla(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      id: z.string(),
      title: z.string().trim().min(2).max(200),
      type: z.enum(["INDIVIDUAL", "GROUP", "RESEARCH", "CASE_STUDY", "PRACTICAL", "PRESENTATION"]),
      description: z.string().max(4000).optional(),
      instructions: z.string().max(6000).optional(),
      submissionFormat: z.string().max(500).optional(),
      criteria: z.string().max(4000).optional(),
      maxMarks: z.coerce.number().int().min(1).max(100).default(10),
      deadline: z.string().optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.ala.update({
    where: { id: d.id },
    data: {
      title: d.title,
      type: d.type,
      description: d.description || null,
      instructions: d.instructions || null,
      submissionFormat: d.submissionFormat || null,
      criteria: d.criteria || null,
      maxMarks: d.maxMarks,
      deadline: d.deadline ? new Date(d.deadline) : null,
    },
  });
  revalidateAll();
}

export async function gradeAlaSubmission(form: FormData) {
  const faculty = await requireRole("FACULTY");
  const d = z
    .object({
      submissionId: z.string(),
      status: z.enum(["REVIEWED", "RETURNED"]),
      marks: z.coerce.number().int().min(0).max(100),
      feedback: z.string().trim().min(1).max(4000),
    })
    .parse(Object.fromEntries(form));
  const sub = await prisma.alaSubmission.update({
    where: { id: d.submissionId },
    data: { status: d.status, marks: d.marks },
    include: { ala: true },
  });
  await prisma.feedback.create({
    data: { authorId: faculty.id, alaSubmissionId: sub.id, body: d.feedback, marks: d.marks },
  });
  await prisma.notification.create({
    data: {
      userId: sub.studentId,
      title: `ALA ${sub.ala.number} Graded (${d.marks}/${sub.ala.maxMarks ?? 10})`,
      body: d.feedback,
      link: `/student/alas`,
    },
  });
  revalidateAll();
}

// ───────── Exit Tickets & Quizzes ─────────
export async function createQuiz(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      courseId: z.string(),
      sessionId: z.string().optional(),
      title: z.string().trim().min(2).max(200),
      mode: z.enum(["EXIT_TICKET", "QUIZ", "LIVE"]),
      timeLimitSecs: z.coerce.number().int().min(30).max(7200).optional(),
      joinCode: z.string().trim().max(20).optional(),
      includeStandardExitTicket: z.string().optional(),
    })
    .parse(Object.fromEntries(form));
  const joinCode = d.joinCode || (d.mode === "LIVE" ? `SE${Math.floor(1000 + Math.random() * 9000)}` : null);
  const defaultQuestions = d.includeStandardExitTicket === "on"
    ? [
        { position: 1, type: "REFLECTION" as const, prompt: "What did you learn today?", marks: 0 },
        { position: 2, type: "REFLECTION" as const, prompt: "What was difficult or unclear?", marks: 0 },
        { position: 3, type: "REFLECTION" as const, prompt: "Any remaining doubts?", marks: 0 },
        { position: 4, type: "RATING" as const, prompt: "Rate today's session (1-5)", marks: 0 },
        { position: 5, type: "EMOJI" as const, prompt: "How confident are you?", options: ["🤩 Confident", "🙂 Good", "🤔 Need Practice", "😵 Stuck"], marks: 0 },
      ]
    : [];
  await prisma.quiz.create({
    data: {
      courseId: d.courseId,
      sessionId: d.sessionId || null,
      title: d.title,
      mode: d.mode,
      timeLimitSecs: d.timeLimitSecs ?? null,
      joinCode,
      isLive: d.mode === "LIVE",
      publishState: "PUBLISHED",
      questions: { create: defaultQuestions },
    },
  });
  revalidateAll();
}

export async function addQuizQuestion(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      quizId: z.string(),
      type: z.enum(["MCQ", "MULTI_SELECT", "TRUE_FALSE", "SHORT_ANSWER", "RATING", "EMOJI", "REFLECTION"]),
      prompt: z.string().trim().min(2).max(1000),
      optionA: z.string().optional(),
      optionB: z.string().optional(),
      optionC: z.string().optional(),
      optionD: z.string().optional(),
      correctAnswer: z.string().optional(),
      marks: z.coerce.number().int().min(0).max(20).default(1),
    })
    .parse(Object.fromEntries(form));
  const last = await prisma.quizQuestion.findFirst({ where: { quizId: d.quizId }, orderBy: { position: "desc" } });
  const options =
    d.type === "MCQ" || d.type === "MULTI_SELECT"
      ? [
          { label: "A", text: d.optionA || "Option A" },
          { label: "B", text: d.optionB || "Option B" },
          { label: "C", text: d.optionC || "Option C" },
          { label: "D", text: d.optionD || "Option D" },
        ]
      : d.type === "TRUE_FALSE"
      ? [
          { label: "True", text: "True" },
          { label: "False", text: "False" },
        ]
      : undefined;
  await prisma.quizQuestion.create({
    data: {
      quizId: d.quizId,
      position: (last?.position ?? 0) + 1,
      type: d.type,
      prompt: d.prompt,
      options,
      correct: d.correctAnswer ? { answer: d.correctAnswer } : undefined,
      marks: d.marks,
    },
  });
  revalidateAll();
}

export async function toggleQuizLive(quizId: string, isLive: boolean) {
  await requireRole("FACULTY");
  await prisma.quiz.update({ where: { id: quizId }, data: { isLive, publishState: "PUBLISHED" } });
  revalidateAll();
}

export async function deleteQuiz(quizId: string) {
  await requireRole("FACULTY");
  await prisma.quiz.delete({ where: { id: quizId } });
  revalidateAll();
}

// ───────── Videos & Important Questions ─────────
function extractYoutubeId(raw: string): string {
  const m = raw.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : raw.trim();
}

export async function addVideo(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      courseId: z.string(),
      sessionId: z.string().optional(),
      youtubeUrl: z.string().trim().min(4).max(500),
      title: z.string().trim().min(2).max(200),
      topic: z.string().trim().max(200).optional(),
      description: z.string().trim().max(2000).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.video.create({
    data: {
      courseId: d.courseId,
      sessionId: d.sessionId || null,
      youtubeId: extractYoutubeId(d.youtubeUrl),
      title: d.title,
      topic: d.topic || null,
      description: d.description || null,
      publishState: "PUBLISHED",
    },
  });
  revalidateAll();
}

export async function deleteVideo(id: string) {
  await requireRole("FACULTY");
  await prisma.video.delete({ where: { id } });
  revalidateAll();
}

export async function addImportantQuestion(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      courseId: z.string(),
      sessionId: z.string().optional(),
      unitNumber: z.coerce.number().int().min(1).max(10).optional(),
      kind: z.enum(["SHORT", "MCQ", "LONG", "DIAGRAM", "APPLICATION", "PREVIOUS_EXAM"]),
      difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
      marks: z.coerce.number().int().min(1).max(20).optional(),
      category: z.string().max(100).optional(),
      bloomLevel: z.string().max(40).optional(),
      prompt: z.string().trim().min(3).max(4000),
      modelAnswer: z.string().max(8000).optional(),
      reference: z.string().max(500).optional(),
      examYear: z.string().max(50).optional(),
    })
    .parse(Object.fromEntries(form));
  await prisma.importantQuestion.create({
    data: {
      ...d,
      sessionId: d.sessionId || null,
      publishState: "PUBLISHED",
    },
  });
  revalidateAll();
}

export async function deleteImportantQuestion(id: string) {
  await requireRole("FACULTY");
  await prisma.importantQuestion.delete({ where: { id } });
  revalidateAll();
}

// ───────── Doubts ─────────
export async function replyDoubt(form: FormData) {
  const faculty = await requireRole("FACULTY");
  const parsed = z
    .object({
      doubtId: z.string().min(1),
      body: z.string().trim().min(2, "Please write a reply (at least 2 characters).").max(6000),
      resourceLink: z.string().trim().max(500).optional(),
      status: z.enum(["PENDING", "IN_PROGRESS", "ANSWERED", "RESOLVED"]).default("ANSWERED"),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check reply details." };
  const d = parsed.data;
  const doubt = await prisma.doubt.update({
    where: { id: d.doubtId },
    data: { status: d.status },
  });
  await prisma.doubtReply.create({
    data: {
      doubtId: d.doubtId,
      authorId: faculty.id,
      body: d.body,
      attachments: d.resourceLink ? [d.resourceLink] : [],
    },
  });
  await prisma.notification.create({
    data: {
      userId: doubt.studentId,
      title: `Faculty responded to your doubt: ${doubt.title}`,
      body: d.body.slice(0, 180),
      link: `/student/doubts`,
    },
  });
  revalidateAll();
  return { ok: true, message: "Reply sent and student notified!" };
}

export async function updateDoubtStatus(doubtId: string, status: "PENDING" | "IN_PROGRESS" | "ANSWERED" | "RESOLVED") {
  await requireRole("FACULTY");
  await prisma.doubt.update({ where: { id: doubtId }, data: { status } });
  revalidateAll();
}

// ───────── Running Case & Student Projects ─────────
export async function updateRunningCase(form: FormData) {
  await requireRole("FACULTY");
  const d = z
    .object({
      id: z.string(),
      title: z.string().trim().min(2).max(200),
      problemStatement: z.string().max(8000).optional(),
      stagesJson: z.string().optional(),
    })
    .parse(Object.fromEntries(form));
  let content: any = undefined;
  if (d.stagesJson) {
    content = { stages: JSON.parse(d.stagesJson) };
  }
  await prisma.runningCase.update({
    where: { id: d.id },
    data: { title: d.title, problemStatement: d.problemStatement || null, ...(content ? { content } : {}) },
  });
  revalidateAll();
}

export async function reviewProjectMilestone(form: FormData) {
  const faculty = await requireRole("FACULTY");
  const d = z
    .object({
      milestoneId: z.string(),
      status: z.enum(["NOT_STARTED", "IN_PROGRESS", "SUBMITTED", "APPROVED", "CHANGES_REQUESTED"]),
      marks: z.coerce.number().int().min(0).max(50).optional(),
      feedback: z.string().trim().min(1).max(3000),
    })
    .parse(Object.fromEntries(form));
  const m = await prisma.milestone.update({
    where: { id: d.milestoneId },
    data: { status: d.status, marks: d.marks ?? null },
    include: { project: true, template: true },
  });
  await prisma.feedback.create({
    data: { authorId: faculty.id, milestoneId: m.id, body: d.feedback, marks: d.marks ?? null },
  });
  await prisma.notification.create({
    data: {
      userId: m.project.studentId,
      title: `Project Milestone Reviewed: ${m.template.title}`,
      body: d.feedback,
      link: `/student/project`,
    },
  });
  revalidateAll();
}

// ───────── Announcements & Settings ─────────
export async function createAnnouncement(form: FormData) {
  const faculty = await requireRole("FACULTY");
  const d = z
    .object({
      courseId: z.string(),
      title: z.string().trim().min(2).max(200),
      body: z.string().trim().min(2).max(6000),
      kind: z.enum(["GENERAL", "DEADLINE", "MATERIAL", "ACTIVITY", "ASSESSMENT", "PROJECT"]).default("GENERAL"),
    })
    .parse(Object.fromEntries(form));
  await prisma.announcement.create({ data: { ...d, authorId: faculty.id } });
  const students = await prisma.user.findMany({ where: { role: "STUDENT", isActive: true }, select: { id: true } });
  if (students.length) {
    await prisma.notification.createMany({
      data: students.map((s) => ({
        userId: s.id,
        title: `[${d.kind}] ${d.title}`,
        body: d.body.slice(0, 200),
        link: "/student/notifications",
      })),
    });
  }
  revalidateAll();
}

export async function deleteAnnouncement(id: string) {
  await requireRole("FACULTY");
  await prisma.announcement.delete({ where: { id } });
  revalidateAll();
}

export async function addFacultyMember(form: FormData) {
  await requireRole("FACULTY");
  const parsed = z
    .object({
      name: z.string().trim().min(2, "Enter full name.").max(120),
      email: z.string().trim().email("Enter a valid email.").transform((s) => s.toLowerCase()),
      password: z.string().min(8, "Password must be at least 8 characters.").max(100),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check faculty details." };
  const d = parsed.data;
  const passwordHash = await bcrypt.hash(d.password, 12);
  await prisma.user.upsert({
    where: { email: d.email },
    update: { name: d.name, role: "FACULTY", passwordHash, isActive: true },
    create: { name: d.name, email: d.email, role: "FACULTY", passwordHash },
  });
  revalidateAll();
  return { ok: true, message: `Saved faculty account for ${d.email}!` };
}

export async function resetUserPassword(form: FormData) {
  await requireRole("FACULTY");
  const parsed = z
    .object({
      userId: z.string().min(1),
      newPassword: z.string().min(8, "New password must be at least 8 characters.").max(100),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check password." };
  const d = parsed.data;
  const passwordHash = await bcrypt.hash(d.newPassword, 12);
  await prisma.user.update({ where: { id: d.userId }, data: { passwordHash } });
  revalidateAll();
  return { ok: true, message: "Password updated successfully!" };
}

export async function reviewActivityEvidence(form: FormData) {
  await requireRole("FACULTY");
  const parsed = z
    .object({
      logId: z.string().min(1),
      facultyRemark: z.string().trim().min(2, "Please write a brief faculty remark.").max(2000),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check remark." };
  const d = parsed.data;
  const updated = await prisma.sessionActivityLog.update({
    where: { id: d.logId },
    data: { facultyRemark: d.facultyRemark, reviewedAt: new Date() },
    include: { session: { select: { number: true, title: true } } },
  });
  await prisma.notification.create({
    data: {
      userId: updated.studentId,
      title: `Activity Evidence Reviewed (Session ${updated.session.number})`,
      body: d.facultyRemark,
      link: `/student/sessions/${updated.sessionId}`,
    },
  });
  revalidateAll();
  return { ok: true, message: "Evidence remark saved & student notified!" };
}
