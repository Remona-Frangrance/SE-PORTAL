"use server";
import Papa from "papaparse";
import { z } from "zod";
import { revalidatePath, revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";

const row = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  rollNo: z.string().trim().max(30).optional().or(z.literal("")),
});

export type ImportResult = {
  ok: boolean;
  created: { email: string; name: string }[];
  errors: { line: number; message: string }[];
};

async function createStudent(d: z.infer<typeof row>, courseId?: string) {
  try {
    await prisma.user.create({
      data: {
        email: d.email,
        name: d.name,
        role: "STUDENT",
        rollNo: d.rollNo || null,
        passwordHash: null, // Students set their own password on /register
        ...(courseId ? { enrollments: { create: { courseId } } } : {}),
      },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      throw new Error("A student with this email or roll number already exists.");
    }
    throw e;
  }
}

async function defaultCourseId() {
  return (await prisma.course.findFirst({ orderBy: { createdAt: "asc" }, select: { id: true } }))?.id;
}

export async function addStudent(_: unknown, form: FormData): Promise<ImportResult> {
  await requireRole("FACULTY");
  const parsed = row.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, created: [], errors: [{ line: 1, message: parsed.error.issues[0].message }] };
  try {
    await createStudent(parsed.data, await defaultCourseId());
    revalidatePath("/faculty/students");
    revalidateTag("users");
    return { ok: true, created: [{ email: parsed.data.email, name: parsed.data.name }], errors: [] };
  } catch (e) {
    return { ok: false, created: [], errors: [{ line: 1, message: (e as Error).message }] };
  }
}

export async function importStudentsCsv(_: unknown, form: FormData): Promise<ImportResult> {
  await requireRole("FACULTY");
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, created: [], errors: [{ line: 0, message: "Choose a CSV file." }] };
  if (file.size > 1_000_000) return { ok: false, created: [], errors: [{ line: 0, message: "File is larger than 1 MB." }] };

  const parsed = Papa.parse<Record<string, string>>(await file.text(), {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, ""),
  });
  const courseId = await defaultCourseId();
  const result: ImportResult = { ok: true, created: [], errors: [] };
  const seen = new Set<string>();

  for (const [i, raw] of parsed.data.entries()) {
    const line = i + 2;
    const r = row.safeParse({ name: raw.name, email: raw.email, rollNo: raw.rollno ?? raw.rollNo });
    if (!r.success) {
      result.errors.push({ line, message: r.error.issues[0].message });
      continue;
    }
    if (seen.has(r.data.email)) {
      result.errors.push({ line, message: "Duplicate email in file" });
      continue;
    }
    seen.add(r.data.email);
    try {
      await createStudent(r.data, courseId);
      result.created.push({ email: r.data.email, name: r.data.name });
    } catch (e) {
      result.errors.push({ line, message: (e as Error).message });
    }
  }
  result.ok = result.errors.length === 0;
  revalidatePath("/faculty/students");
  revalidateTag("users");
  return result;
}

export async function setStudentActive(id: string, active: boolean) {
  await requireRole("FACULTY");
  await prisma.user.updateMany({ where: { id, role: "STUDENT" }, data: { isActive: active } });
  revalidatePath("/faculty/students");
  revalidateTag("users");
}
