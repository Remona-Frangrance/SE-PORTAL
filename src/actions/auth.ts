"use server";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { startSession, endSession } from "@/lib/auth";

const signInSchema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(8) });

export async function signIn(_: unknown, form: FormData) {
  const parsed = signInSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: "Enter a valid email and a password of at least 8 characters." };
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (user && !user.passwordHash && user.role === "STUDENT") {
    return { error: "Your account is not registered yet. Click 'New Student? Register' below to set your password." };
  }
  if (!user?.passwordHash || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
    return { error: "Email or password is incorrect." };
  }
  if (!user.isActive) return { error: "This account is not active. Contact your faculty." };
  await startSession(user.id, user.role);
  redirect(user.role === "FACULTY" ? "/faculty" : "/student");
}

const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name.").max(100),
    rollNo: z.string().trim().min(2, "Enter your roll / enrollment number.").max(30),
    email: z.string().trim().toLowerCase().email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters.").max(100),
    confirmPassword: z.string().min(8),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export async function registerStudent(_: unknown, form: FormData) {
  const parsed = registerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check your registration details." };
  }

  const { name, rollNo, email, password } = parsed.data;
  const course = await prisma.course.findFirst({ orderBy: { createdAt: "asc" }, select: { id: true } });

  const existingByEmail = await prisma.user.findUnique({ where: { email } });
  const existingByRoll = await prisma.user.findUnique({ where: { rollNo } });

  if (existingByRoll && (!existingByEmail || existingByRoll.id !== existingByEmail.id)) {
    return { error: "This roll number is already linked to another email address." };
  }

  if (existingByEmail) {
    if (existingByEmail.role !== "STUDENT") {
      return { error: "An account with this email already exists. Please sign in." };
    }
    if (!existingByEmail.isActive) {
      return { error: "This account is deactivated. Contact your faculty." };
    }
    if (existingByEmail.passwordHash) {
      return { error: "This email is already registered. Please sign in on the Login page." };
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const updated = await prisma.user.update({
      where: { id: existingByEmail.id },
      data: {
        name,
        rollNo: existingByEmail.rollNo || rollNo,
        passwordHash,
        ...(course
          ? {
              enrollments: {
                connectOrCreate: {
                  where: { courseId_userId: { courseId: course.id, userId: existingByEmail.id } },
                  create: { courseId: course.id },
                },
              },
            }
          : {}),
      },
    });
    revalidatePath("/faculty/students");
    revalidateTag("users");
    await startSession(updated.id, "STUDENT");
    redirect("/student");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const created = await prisma.user.create({
    data: {
      name,
      rollNo,
      email,
      role: "STUDENT",
      passwordHash,
      isActive: true,
      ...(course ? { enrollments: { create: { courseId: course.id } } } : {}),
    },
  });

  revalidatePath("/faculty/students");
  revalidateTag("users");
  await startSession(created.id, "STUDENT");
  redirect("/student");
}

export async function signOut() {
  await endSession();
  redirect("/login");
}
