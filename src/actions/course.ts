"use server";
import Papa from "papaparse";
import { z } from "zod";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";

const paths = () => {
  [
    "/faculty",
    "/faculty/course-information",
    "/faculty/course-file",
    "/faculty/course-file/showcase",
    "/faculty/micro-session-plans",
    "/faculty/syllabus",
    "/faculty/units-sessions",
    "/faculty/materials",
    "/student",
    "/student/materials",
    "/student/sessions",
  ].forEach((p) => revalidatePath(p));
  revalidatePath("/student/sessions", "layout");
  revalidateTag("portal-data");
};
const txt = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);
const int = z.coerce.number().int().min(1).max(999);

// ───── Course ─────
const courseSchema = z.object({
  id: z.string().min(1), code: z.string().trim().min(1).max(20), title: z.string().trim().min(2).max(150),
  description: txt(4000), objectives: txt(6000), semester: txt(30), academicYear: txt(30),
});
export async function updateCourse(form: FormData) {
  await requireRole("FACULTY");
  const parsed = courseSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check course details." };
  const { id, ...data } = parsed.data;
  await prisma.course.update({ where: { id }, data });
  paths();
  return { ok: true, message: "Course details saved!" };
}

// ───── Course outcomes ─────
const coSchema = z.object({ courseId: z.string(), code: z.string().trim().min(2).max(10), description: z.string().trim().min(3).max(1000), bloomLevel: txt(30) });
export async function addOutcome(form: FormData) {
  await requireRole("FACULTY");
  const parsed = coSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check outcome details." };
  const d = parsed.data;
  await prisma.courseOutcome.upsert({
    where: { courseId_code: { courseId: d.courseId, code: d.code.toUpperCase() } },
    update: { description: d.description, bloomLevel: d.bloomLevel },
    create: { ...d, code: d.code.toUpperCase() },
  });
  paths();
  return { ok: true, message: `Outcome ${d.code.toUpperCase()} saved!` };
}
export async function deleteOutcome(id: string) { await requireRole("FACULTY"); await prisma.courseOutcome.delete({ where: { id } }); paths(); }

// ───── Units ─────
const unitSchema = z.object({ courseId: z.string(), number: int, title: z.string().trim().min(2).max(200), description: txt(3000) });
export async function addUnit(form: FormData) {
  await requireRole("FACULTY");
  const parsed = unitSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check unit details." };
  const d = parsed.data;
  if (await prisma.unit.findUnique({ where: { courseId_number: { courseId: d.courseId, number: d.number } } })) {
    return { ok: false, error: `Unit ${d.number} already exists.` };
  }
  await prisma.unit.create({ data: d });
  paths();
  return { ok: true, message: `Unit ${d.number} added!` };
}
export async function updateUnit(form: FormData) {
  await requireRole("FACULTY");
  const { id, ...d } = z.object({ id: z.string(), title: z.string().trim().min(2).max(200), description: txt(3000) }).parse(Object.fromEntries(form));
  await prisma.unit.update({ where: { id }, data: d });
  paths();
}
export async function deleteUnit(id: string) { await requireRole("FACULTY"); await prisma.unit.delete({ where: { id } }); paths(); }

// ───── Sessions ─────
const sessionSchema = z.object({ unitId: z.string(), number: int, title: z.string().trim().min(2).max(200), overview: txt(4000), objectives: txt(4000) });
export async function addSession(form: FormData) {
  await requireRole("FACULTY");
  const parsed = sessionSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check session details." };
  const d = parsed.data;
  const unit = await prisma.unit.findUniqueOrThrow({ where: { id: d.unitId } });
  const clash = await prisma.session.findFirst({ where: { number: d.number, unit: { courseId: unit.courseId } } });
  if (clash) return { ok: false, error: `Session ${d.number} already exists in this course.` };
  await prisma.session.create({ data: d });
  paths();
  return { ok: true, message: `Session ${d.number} added!` };
}
export async function updateSession(form: FormData) {
  await requireRole("FACULTY");
  const { id, ...d } = z.object({ id: z.string(), title: z.string().trim().min(2).max(200), overview: txt(4000), objectives: txt(4000) }).parse(Object.fromEntries(form));
  await prisma.session.update({ where: { id }, data: d });
  paths();
}
export async function deleteSession(id: string) { await requireRole("FACULTY"); await prisma.session.delete({ where: { id } }); paths(); }

// ───── Topics ─────
export async function addTopic(form: FormData) {
  await requireRole("FACULTY");
  const d = z.object({ sessionId: z.string(), title: z.string().trim().min(2).max(300), detail: txt(2000) }).parse(Object.fromEntries(form));
  const last = await prisma.topic.findFirst({ where: { sessionId: d.sessionId }, orderBy: { position: "desc" } });
  await prisma.topic.create({ data: { ...d, position: (last?.position ?? 0) + 1 } });
  paths();
}
export async function deleteTopic(id: string) { await requireRole("FACULTY"); await prisma.topic.delete({ where: { id } }); paths(); }

// ───── Publishing (Faculty Only / Publish to Students / Schedule) ─────
const pubSchema = z.object({
  model: z.enum(["unit", "session", "outcome"]), id: z.string(),
  state: z.enum(["FACULTY_ONLY", "PUBLISHED", "SCHEDULED"]), publishAt: z.string().optional(),
});
export async function setPublish(form: FormData) {
  await requireRole("FACULTY");
  const d = pubSchema.parse(Object.fromEntries(form));
  let publishAt: Date | null = null;
  if (d.state === "SCHEDULED") {
    publishAt = d.publishAt ? new Date(d.publishAt) : null;
    if (!publishAt || isNaN(+publishAt) || publishAt <= new Date()) {
      return { ok: false, error: "Pick a future date and time to schedule." };
    }
  }
  const data = { publishState: d.state, publishAt };
  if (d.model === "unit") {
    // Publishing a unit never exposes its sessions; each session is approved on its own.
    await prisma.unit.update({ where: { id: d.id }, data });
  } else if (d.model === "session") await prisma.session.update({ where: { id: d.id }, data });
  else await prisma.courseOutcome.update({ where: { id: d.id }, data });
  paths();
  return { ok: true, message: "Visibility updated!" };
}

// ───── Syllabus CSV import (your real structure, nothing invented) ─────
export async function importSyllabus(form: FormData) {
  await requireRole("FACULTY");
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0 || file.size > 1_000_000) {
    return { ok: false, error: "Choose a CSV file under 1 MB." };
  }
  const course = await prisma.course.findFirst({ orderBy: { createdAt: "asc" } });
  if (!course) return { ok: false, error: "Course not initialized." };
  const parsed = Papa.parse<Record<string, string>>(await file.text(), { header: true, skipEmptyLines: true, transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, "") });
  const rowSchema = z.object({ unit: int, unittitle: z.string().trim().min(2), session: int, sessiontitle: z.string().trim().min(2), topics: z.string().optional() });
  const rows: z.infer<typeof rowSchema>[] = [];
  for (const [i, r] of parsed.data.entries()) {
    const p = rowSchema.safeParse(r);
    if (!p.success) return { ok: false, error: `Line ${i + 2}: ${p.error.issues[0].path.join(".")} ${p.error.issues[0].message}` };
    rows.push(p.data);
  }
  try {
    await prisma.$transaction(async (tx) => {
      for (const r of rows) {
        const unit = await tx.unit.upsert({
          where: { courseId_number: { courseId: course.id, number: r.unit } },
          update: { title: r.unittitle }, create: { courseId: course.id, number: r.unit, title: r.unittitle },
        });
        const clash = await tx.session.findFirst({ where: { number: r.session, unit: { courseId: course.id }, NOT: { unitId: unit.id } } });
        if (clash) throw new Error(`Session ${r.session} is already in another unit`);
        const s = await tx.session.upsert({
          where: { unitId_number: { unitId: unit.id, number: r.session } },
          update: { title: r.sessiontitle }, create: { unitId: unit.id, number: r.session, title: r.sessiontitle },
        });
        const topics = (r.topics ?? "").split(";").map((t) => t.trim()).filter(Boolean);
        if (topics.length) {
          await tx.topic.deleteMany({ where: { sessionId: s.id } });
          await tx.topic.createMany({ data: topics.map((title, i) => ({ sessionId: s.id, title, position: i + 1 })) });
        }
      }
    }, { timeout: 30_000 });
  } catch (e: any) {
    return { ok: false, error: e?.message || "Syllabus import failed." };
  }
  paths();
  return { ok: true, message: `Imported ${rows.length} syllabus row(s)!` };
}
