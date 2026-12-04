import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { UNITS_DATA, SESSIONS_DATA } from "./data/micro-sessions";
import { SESSION_QUESTIONS_DATA } from "./data/session-questions";
import { PRACTICALS_DATA } from "./data/practicals";
import { INSTITUTIONAL_MAPS } from "./data/maps";
import {
  COURSE_META,
  ALAS_DATA,
  SEE_TASKS_DATA,
  MCQS_BANK,
  SHORT_QUESTIONS_BANK,
  ASSIGNMENTS_BANK,
  JAVA_SPECIMENS,
  SELF_STUDY_NOTES,
  COURSE_FILE_SECTIONS,
  VIDEOS_DATA,
  RUNNING_CASE_DATA,
  MILESTONE_TEMPLATES_DATA,
} from "./data/course-file";

const prisma = new PrismaClient();

async function main() {
  const facEmail = (process.env.SEED_FACULTY_EMAIL || "faculty@college.edu").toLowerCase();
  const facPassword = process.env.SEED_FACULTY_PASSWORD || "REMO0831";
  const facHash = await bcrypt.hash(facPassword, 12);

  const faculty = await prisma.user.upsert({
    where: { email: facEmail },
    update: { name: COURSE_META.facultyName, passwordHash: facHash, role: "FACULTY", isActive: true },
    create: { email: facEmail, name: COURSE_META.facultyName, role: "FACULTY", passwordHash: facHash },
  });

  const stuHash = await bcrypt.hash("STUDENT123", 12);
  const student1 = await prisma.user.upsert({
    where: { email: "student@college.edu" },
    update: { name: "Aarav Sharma", rollNo: "24BCE001", passwordHash: stuHash, role: "STUDENT", isActive: true },
    create: { email: "student@college.edu", name: "Aarav Sharma", rollNo: "24BCE001", role: "STUDENT", passwordHash: stuHash },
  });
  const student2 = await prisma.user.upsert({
    where: { email: "diya@college.edu" },
    update: { name: "Diya Patel", rollNo: "24BCE002", passwordHash: stuHash, role: "STUDENT", isActive: true },
    create: { email: "diya@college.edu", name: "Diya Patel", rollNo: "24BCE002", role: "STUDENT", passwordHash: stuHash },
  });

  // Migrate old "SE" shell if present without real data
  const oldSe = await prisma.course.findUnique({ where: { code: "SE" }, include: { _count: { select: { units: true } } } });
  const targetCourse = await prisma.course.findUnique({ where: { code: COURSE_META.code } });
  if (oldSe && !targetCourse && oldSe._count.units === 0) {
    await prisma.course.update({ where: { id: oldSe.id }, data: { code: COURSE_META.code } });
  }

  const course = await prisma.course.upsert({
    where: { code: COURSE_META.code },
    update: {
      title: COURSE_META.title,
      description: COURSE_META.description,
      objectives: COURSE_META.objectives,
      semester: COURSE_META.semester,
      academicYear: COURSE_META.academicYear,
      department: COURSE_META.department,
      programme: COURSE_META.programme,
      facultyName: COURSE_META.facultyName,
      prerequisite: COURSE_META.prerequisite,
      teachingScheme: COURSE_META.teachingScheme,
      coPoMatrix: COURSE_META.coPoMatrix,
      referenceBooks: COURSE_META.referenceBooks,
      courseFileMeta: { institutionalMaps: INSTITUTIONAL_MAPS },
    },
    create: {
      code: COURSE_META.code,
      title: COURSE_META.title,
      description: COURSE_META.description,
      objectives: COURSE_META.objectives,
      semester: COURSE_META.semester,
      academicYear: COURSE_META.academicYear,
      department: COURSE_META.department,
      programme: COURSE_META.programme,
      facultyName: COURSE_META.facultyName,
      prerequisite: COURSE_META.prerequisite,
      teachingScheme: COURSE_META.teachingScheme,
      coPoMatrix: COURSE_META.coPoMatrix,
      referenceBooks: COURSE_META.referenceBooks,
      courseFileMeta: { institutionalMaps: INSTITUTIONAL_MAPS },
    },
  });

  for (const stu of [student1, student2]) {
    await prisma.enrollment.upsert({
      where: { courseId_userId: { courseId: course.id, userId: stu.id } },
      update: {},
      create: { courseId: course.id, userId: stu.id },
    });
  }

  // Outcomes CO1-CO5
  for (const co of COURSE_META.outcomes) {
    await prisma.courseOutcome.upsert({
      where: { courseId_code: { courseId: course.id, code: co.code } },
      update: { description: co.description, bloomLevel: co.bloomLevel, publishState: "PUBLISHED" },
      create: { courseId: course.id, code: co.code, description: co.description, bloomLevel: co.bloomLevel, publishState: "PUBLISHED" },
    });
  }

  // Units 1-5
  const unitMap = new Map<number, string>();
  for (const u of UNITS_DATA) {
    const row = await prisma.unit.upsert({
      where: { courseId_number: { courseId: course.id, number: u.number } },
      update: { title: u.title, description: u.description, hours: u.hours, weightagePct: u.weightagePct, coCode: u.coCode, publishState: "PUBLISHED" },
      create: { courseId: course.id, number: u.number, title: u.title, description: u.description, hours: u.hours, weightagePct: u.weightagePct, coCode: u.coCode, publishState: "PUBLISHED" },
    });
    unitMap.set(u.number, row.id);
  }

  // Sessions 1-45 + Topics + MicroSession (FACULTY_ONLY) + SessionTracker
  const sessionMap = new Map<number, string>();
  for (const s of SESSIONS_DATA) {
    const unitId = unitMap.get(s.unitNumber)!;
    const sess = await prisma.session.upsert({
      where: { unitId_number: { unitId, number: s.number } },
      update: { title: s.title, overview: s.overview, objectives: s.objectives, publishState: "PUBLISHED" },
      create: { unitId, number: s.number, title: s.title, overview: s.overview, objectives: s.objectives, publishState: "PUBLISHED" },
    });
    sessionMap.set(s.number, sess.id);

    await prisma.topic.deleteMany({ where: { sessionId: sess.id } });
    if (s.topics.length) {
      await prisma.topic.createMany({
        data: s.topics.map((t) => ({ sessionId: sess.id, position: t.position, title: t.title, detail: t.detail })),
      });
    }

    await prisma.microSession.upsert({
      where: { sessionId: sess.id },
      update: { ...s.micro, publishState: "FACULTY_ONLY" },
      create: { sessionId: sess.id, ...s.micro, publishState: "FACULTY_ONLY" },
    });

    await prisma.sessionTracker.upsert({
      where: { sessionId: sess.id },
      update: {},
      create: { sessionId: sess.id, status: s.number <= 4 ? "CONDUCTED" : "PLANNED", topicsCovered: s.number <= 4 ? s.title : null },
    });
  }

  // Self Study & Java Code Specimens as LearningMaterial
  await prisma.learningMaterial.deleteMany({ where: { session: { unit: { courseId: course.id } } } });
  let matPos = 1;
  for (const note of SELF_STUDY_NOTES) {
    const sessionId = sessionMap.get(note.sessionNumber);
    if (sessionId) {
      await prisma.learningMaterial.create({
        data: { sessionId, type: "SELF_STUDY", title: note.title, body: note.body, position: matPos++, publishState: "PUBLISHED" },
      });
    }
  }
  for (const spec of JAVA_SPECIMENS) {
    const sessionId = sessionMap.get(spec.sessionNumber);
    if (sessionId) {
      await prisma.learningMaterial.create({
        data: { sessionId, type: "CODE_SPECIMEN", title: spec.title, body: spec.body, position: matPos++, publishState: "PUBLISHED" },
      });
    }
  }
  // Session lecture notes for each session from MicroSession Plan items
  for (const s of SESSIONS_DATA) {
    const sessionId = sessionMap.get(s.number)!;
    await prisma.learningMaterial.create({
      data: {
        sessionId,
        type: "NOTES",
        title: `Session ${s.number} Study Guide: ${s.title}`,
        body: `Hook / Real-Life Context:\n${s.micro.hookText}\n\nReal-Life Examples:\n${s.micro.realLifeExamples}\n\nHands-on Deliverable:\n${s.micro.outcomes}\n\nRecommended Tools:\n${s.micro.toolsProps}`,
        position: matPos++,
        publishState: "PUBLISHED",
      },
    });
  }

  // Course File A-Z Sections
  const studentVisibleSections = new Set(["B", "C", "D", "E", "M", "N", "O", "T", "U", "X", "Y"]);
  await prisma.courseDocument.deleteMany({ where: { courseId: course.id } });
  for (const sec of COURSE_FILE_SECTIONS) {
    const pub = studentVisibleSections.has(sec.code) ? "PUBLISHED" : "FACULTY_ONLY";
    await prisma.courseDocument.create({
      data: {
        courseId: course.id,
        category: sec.category,
        sectionCode: sec.code,
        srNo: sec.srNo,
        title: sec.title,
        description: sec.description,
        structuredData: "items" in sec && sec.items ? { items: sec.items } : { section: sec.code },
        publishState: pub,
      },
    });
  }

  // Practicals P1-P75
  for (const p of PRACTICALS_DATA) {
    const sessionId = sessionMap.get(p.sessionNumber) ?? null;
    await prisma.practical.upsert({
      where: { courseId_number: { courseId: course.id, number: p.number } },
      update: {
        sessionId,
        unitNumber: p.unitNumber,
        sessionNumbers: p.sessionNumbers,
        hours: p.hours,
        title: p.title,
        description: p.description,
        aim: p.aim,
        theory: p.theory,
        instructions: p.instructions,
        toolsUsed: p.toolsUsed,
        toolType: p.toolType,
        externalTools: p.externalTools,
        observationTemplate: p.observationTemplate,
        conclusion: p.conclusion,
        publishState: "PUBLISHED",
      },
      create: {
        courseId: course.id,
        sessionId,
        unitNumber: p.unitNumber,
        sessionNumbers: p.sessionNumbers,
        number: p.number,
        hours: p.hours,
        title: p.title,
        description: p.description,
        aim: p.aim,
        theory: p.theory,
        instructions: p.instructions,
        toolsUsed: p.toolsUsed,
        toolType: p.toolType,
        externalTools: p.externalTools,
        observationTemplate: p.observationTemplate,
        conclusion: p.conclusion,
        publishState: "PUBLISHED",
      },
    });
  }

  // ALAs 1-5
  for (const a of ALAS_DATA) {
    const ala = await prisma.ala.upsert({
      where: { courseId_number: { courseId: course.id, number: a.number } },
      update: {
        title: a.title,
        type: a.type,
        description: a.description,
        instructions: a.instructions,
        outcomes: a.outcomes,
        resources: a.resources,
        submissionFormat: a.submissionFormat,
        criteria: a.criteria,
        maxMarks: a.maxMarks,
        publishState: "PUBLISHED",
      },
      create: {
        courseId: course.id,
        number: a.number,
        title: a.title,
        type: a.type,
        description: a.description,
        instructions: a.instructions,
        outcomes: a.outcomes,
        resources: a.resources,
        submissionFormat: a.submissionFormat,
        criteria: a.criteria,
        maxMarks: a.maxMarks,
        publishState: "PUBLISHED",
      },
    });
    await prisma.alaSession.deleteMany({ where: { alaId: ala.id } });
    for (const sNum of a.sessionNumbers) {
      const sid = sessionMap.get(sNum);
      if (sid) await prisma.alaSession.create({ data: { alaId: ala.id, sessionId: sid } });
    }
  }

  // SEE Practical Tasks 1-5
  for (const st of SEE_TASKS_DATA) {
    await prisma.seeTask.upsert({
      where: { courseId_number: { courseId: course.id, number: st.number } },
      update: {
        title: st.title,
        description: st.description,
        toolsOutput: st.toolsOutput,
        prepSessions: st.prepSessions,
        maxMarks: st.maxMarks,
        criteria: st.criteria,
        publishState: "PUBLISHED",
      },
      create: {
        courseId: course.id,
        number: st.number,
        title: st.title,
        description: st.description,
        toolsOutput: st.toolsOutput,
        prepSessions: st.prepSessions,
        maxMarks: st.maxMarks,
        criteria: st.criteria,
        publishState: "PUBLISHED",
      },
    });
  }

  // Videos
  await prisma.video.deleteMany({ where: { courseId: course.id } });
  for (const v of VIDEOS_DATA) {
    await prisma.video.create({
      data: {
        courseId: course.id,
        sessionId: sessionMap.get(v.sessionNumber) ?? null,
        youtubeId: v.youtubeId,
        title: v.title,
        topic: v.topic,
        description: v.description,
        publishState: "PUBLISHED",
      },
    });
  }

  // Important Questions: 225 Session Questions + 30 MCQs + 24 Short + 24 Assignment Questions
  await prisma.importantQuestion.deleteMany({ where: { courseId: course.id } });
  const qRows: any[] = [];
  for (const q of SESSION_QUESTIONS_DATA) {
    const isMcq = /Quick Quiz/i.test(q.category);
    qRows.push({
      courseId: course.id,
      sessionId: sessionMap.get(q.sessionNumber) ?? null,
      code: q.code,
      unitNumber: q.unitNumber,
      category: q.category,
      bloomLevel: q.bloomLevel,
      kind: isMcq ? "MCQ" : /Case-Based/i.test(q.category) ? "APPLICATION" : "LONG",
      difficulty: q.bloomLevel === "Remember" ? "EASY" : q.bloomLevel === "Create" ? "HARD" : "MEDIUM",
      marks: isMcq ? 1 : 5,
      prompt: q.prompt,
      options: q.options ?? undefined,
      modelAnswer: q.modelAnswer,
      reference: `Session ${q.sessionNumber} (${q.category})`,
      publishState: "PUBLISHED",
    });
  }
  for (const m of MCQS_BANK) {
    qRows.push({
      courseId: course.id,
      code: `MCQ-${String(m.n).padStart(2, "0")}`,
      unitNumber: m.unit,
      category: "Unit MCQ Bank",
      bloomLevel: "Remember",
      kind: "MCQ",
      difficulty: "EASY",
      marks: 1,
      prompt: m.prompt,
      options: m.options.map((t, i) => ({ label: ["A", "B", "C", "D"][i], text: t })),
      modelAnswer: m.correct,
      reference: `Course File Section W — Unit ${m.unit}`,
      publishState: "PUBLISHED",
    });
  }
  for (const sa of SHORT_QUESTIONS_BANK) {
    qRows.push({
      courseId: course.id,
      code: sa.code,
      unitNumber: sa.unit,
      category: "Short Answer",
      bloomLevel: "Understand",
      kind: "SHORT",
      difficulty: "EASY",
      marks: 2,
      prompt: sa.prompt,
      modelAnswer: sa.answer,
      reference: `Course File Section W — Unit ${sa.unit}`,
      publishState: "PUBLISHED",
    });
  }
  for (const asgn of ASSIGNMENTS_BANK) {
    qRows.push({
      courseId: course.id,
      code: asgn.code,
      unitNumber: asgn.unit,
      category: "Assignment / Tutorial",
      bloomLevel: "Apply",
      kind: "PREVIOUS_EXAM",
      difficulty: "MEDIUM",
      marks: asgn.marks,
      prompt: asgn.prompt,
      reference: `Course File Section V — Unit ${asgn.unit}`,
      publishState: "PUBLISHED",
    });
  }
  await prisma.importantQuestion.createMany({ data: qRows });

  // Quizzes: 1 Course-wide 30-MCQ Live Assessment + 5 Module Exit Tickets
  await prisma.quiz.deleteMany({ where: { courseId: course.id } });
  const masterQuiz = await prisma.quiz.create({
    data: {
      courseId: course.id,
      title: "BET1CE12303 Master SE Concept Quiz (30 MCQs)",
      mode: "LIVE",
      timeLimitSecs: 900,
      joinCode: "SE2026",
      isLive: true,
      publishState: "PUBLISHED",
      questions: {
        create: MCQS_BANK.map((m) => ({
          position: m.n,
          type: "MCQ",
          prompt: m.prompt,
          options: m.options.map((t, i) => ({ label: ["A", "B", "C", "D"][i], text: t })),
          correct: { answer: m.correct },
          marks: 1,
        })),
      },
    },
  });

  // Sample Exit Ticket for Sessions 1, 2, 3, 4 (plus quick quiz MCQs from session plan)
  for (const sNum of [1, 2, 3, 4, 9, 18, 27, 36, 45]) {
    const sid = sessionMap.get(sNum)!;
    const sMcqs = SESSION_QUESTIONS_DATA.filter((q) => q.sessionNumber === sNum && /Quick Quiz/i.test(q.category));
    const qs: any[] = sMcqs.map((q, i) => ({
      position: i + 1,
      type: "MCQ",
      prompt: q.prompt,
      options: q.options ?? [],
      correct: { answer: q.modelAnswer },
      marks: 1,
    }));
    qs.push(
      { position: qs.length + 1, type: "REFLECTION", prompt: "What did you learn today?", marks: 0 },
      { position: qs.length + 2, type: "REFLECTION", prompt: "What was difficult or muddy?", marks: 0 },
      { position: qs.length + 3, type: "RATING", prompt: "Rate today's session (1-5 stars)", marks: 0 },
      { position: qs.length + 4, type: "EMOJI", prompt: "How confident do you feel about this topic?", options: ["🤩 Confident", "🙂 Good", "🤔 Need Practice", "😵 Stuck"], marks: 0 }
    );
    await prisma.quiz.create({
      data: {
        courseId: course.id,
        sessionId: sid,
        title: `Session ${sNum} Exit Ticket & Quick Check`,
        mode: "EXIT_TICKET",
        publishState: "PUBLISHED",
        questions: { create: qs },
      },
    });
  }

  // Running Case (GMIU Smart Campus)
  await prisma.runningCase.upsert({
    where: { courseId: course.id },
    update: { title: RUNNING_CASE_DATA.title, problemStatement: RUNNING_CASE_DATA.problemStatement, content: { stages: RUNNING_CASE_DATA.stages }, publishState: "PUBLISHED" },
    create: { courseId: course.id, title: RUNNING_CASE_DATA.title, problemStatement: RUNNING_CASE_DATA.problemStatement, content: { stages: RUNNING_CASE_DATA.stages }, publishState: "PUBLISHED" },
  });

  // Milestone Templates (linked to SE Sessions)
  await prisma.milestoneTemplate.deleteMany({ where: { session: { unit: { courseId: course.id } } } });
  const tplIds: string[] = [];
  for (const mt of MILESTONE_TEMPLATES_DATA) {
    const sid = sessionMap.get(mt.sessionNumber)!;
    const created = await prisma.milestoneTemplate.create({
      data: { sessionId: sid, title: mt.title, description: mt.description, position: mt.position },
    });
    tplIds.push(created.id);
  }

  // Seed Demo Student Project for student1 so Student Showcase & Faculty Review have a live example
  const demoProj = await prisma.studentProject.upsert({
    where: { studentId: student1.id },
    update: {},
    create: {
      courseId: course.id,
      studentId: student1.id,
      title: "CampusFit — Student Wellness & Habit Tracker",
      problemStatement: "Hostel and day-scholar students struggle to balance daily step goals, hydration, sleep schedules, and exam-week fitness routines in one simple offline-first app.",
      targetUsers: "College students, hostelers, sports coordinators",
      solution: "Incremental Agile mobile-first web app with daily step/water tracking, exam-mode reminders, and personal streak analytics.",
      sections: {
        processModel: "Incremental + Agile Scrum (2-week sprints) selected because core logging features are clear while reminder personalization evolves from peer feedback.",
        functionalReqs: [
          "FR-1: The system shall allow students to log daily steps, water intake, and sleep hours.",
          "FR-2: The system shall send customizable hydration and movement reminders.",
          "FR-3: The system shall display weekly habit streak analytics charts.",
        ],
        nonFunctionalReqs: [
          "NFR-1: Dashboard pages shall load within 1.5 seconds on mobile 4G networks.",
          "NFR-2: Personal health metrics shall be encrypted in transit (HTTPS) and private per student account.",
        ],
      },
      showcaseEnabled: true,
    },
  });

  for (let i = 0; i < tplIds.length; i++) {
    await prisma.milestone.upsert({
      where: { projectId_templateId: { projectId: demoProj.id, templateId: tplIds[i] } },
      update: {},
      create: {
        projectId: demoProj.id,
        templateId: tplIds[i],
        status: i === 0 ? "APPROVED" : i === 1 ? "SUBMITTED" : "NOT_STARTED",
        marks: i === 0 ? 10 : null,
      },
    });
  }

  // Initial Announcement & Notification
  const existingAnn = await prisma.announcement.count({ where: { courseId: course.id } });
  if (existingAnn === 0) {
    await prisma.announcement.createMany({
      data: [
        {
          courseId: course.id,
          authorId: faculty.id,
          title: "Welcome to Software Engineering (BET1CE12303) — Academic Year 2026-27",
          body: "Review Unit 1 Sessions 1–4, complete Practicals P1 & P2 in the interactive workbench, and submit your unique Personal Mini-Project idea for ALA 1 before Session 9.",
          kind: "GENERAL",
        },
        {
          courseId: course.id,
          authorId: faculty.id,
          title: "ALA 1: Process Model Selection for Your Mini-Project",
          body: "Launch in Session 1, draft in Session 7, submit in Session 9 (10 CCE Marks). Use the ALA Workspace to pick a unique mini-project idea.",
          kind: "DEADLINE",
        },
      ],
    });
    for (const stu of [student1, student2]) {
      await prisma.notification.create({
        data: {
          userId: stu.id,
          title: "Welcome to BET1CE12303 Portal",
          body: "75 interactive Practicals, 45 Sessions, 5 ALAs, and your Personal Project Workspace are ready.",
          link: "/student/practicals",
        },
      });
    }
  }

  console.log(
    `Seeded ${COURSE_META.code}: 5 Units, 45 Sessions, ${PRACTICALS_DATA.length} Practicals, ${ALAS_DATA.length} ALAs, ${SEE_TASKS_DATA.length} SEE Tasks, ${qRows.length} Questions, ${masterQuiz.joinCode} Live Quiz.`
  );
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
