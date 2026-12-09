"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { destroyCloudinaryImage } from "@/lib/cloudinary";
import type { ActivityMistakeItem, ActivityPhotoProof } from "@/lib/engine-types";

export async function logActivityMistakeAction(input: {
  sessionId: string;
  engine: string;
  prompt: string;
  picked: string;
  expected: string;
  reason: string;
}) {
  const user = await requireRole("STUDENT");
  const parsed = z
    .object({
      sessionId: z.string().min(1),
      engine: z.string().min(1).max(40),
      prompt: z.string().min(1).max(300),
      picked: z.string().min(1).max(200),
      expected: z.string().min(1).max(200),
      reason: z.string().min(1).max(400),
    })
    .safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid mistake payload" };

  const d = parsed.data;
  const existing = await prisma.sessionActivityLog.findUnique({
    where: { studentId_sessionId: { studentId: user.id, sessionId: d.sessionId } },
    select: { mistakes: true, muddiestPoint: true },
  });

  const prevMistakes: ActivityMistakeItem[] = Array.isArray(existing?.mistakes)
    ? (existing!.mistakes as unknown as ActivityMistakeItem[])
    : [];

  const nextEntry: ActivityMistakeItem = {
    engine: d.engine,
    prompt: d.prompt,
    picked: d.picked,
    expected: d.expected,
    reason: d.reason,
    at: new Date().toISOString(),
  };

  // Deduplicate exact repeated prompt+picked within session while keeping latest 25
  const filtered = prevMistakes.filter((m) => !(m.prompt === d.prompt && m.picked === d.picked));
  const nextMistakes = [...filtered, nextEntry].slice(-25);

  const autoMuddy = existing?.muddiestPoint?.trim()
    ? existing.muddiestPoint
    : `Mistake on "${d.prompt}" (${d.picked} vs ${d.expected})`;

  await prisma.sessionActivityLog.upsert({
    where: { studentId_sessionId: { studentId: user.id, sessionId: d.sessionId } },
    update: {
      mistakes: nextMistakes as unknown as object,
      muddiestPoint: autoMuddy,
    },
    create: {
      studentId: user.id,
      sessionId: d.sessionId,
      mistakes: nextMistakes as unknown as object,
      muddiestPoint: autoMuddy,
    },
  });

  return { ok: true, count: nextMistakes.length };
}

export async function postSharedEntryAction(input: {
  sessionId: string;
  kind: string;
  title?: string;
  payload: Record<string, unknown>;
}) {
  const user = await requireRole("STUDENT");
  const parsed = z
    .object({
      sessionId: z.string().min(1),
      kind: z.string().min(1).max(40),
      title: z.string().max(180).optional(),
      payload: z.record(z.any()),
    })
    .safeParse(input);

  if (!parsed.success) return { ok: false, error: "Invalid entry fields" };
  const d = parsed.data;

  // For class leaderboards, keep one clean best-score row per student per activity
  if (d.kind.startsWith("LEADERBOARD_")) {
    const score = Number(d.payload?.score ?? 0);
    const existing = await prisma.sharedActivityEntry.findFirst({
      where: { sessionId: d.sessionId, studentId: user.id, kind: d.kind },
      orderBy: { votes: "desc" },
    });
    if (existing) {
      if (score >= existing.votes) {
        const updated = await prisma.sharedActivityEntry.update({
          where: { id: existing.id },
          data: { title: d.title ?? existing.title, payload: d.payload as object, votes: score },
          include: { student: { select: { name: true, rollNo: true } } },
        });
        revalidatePath(`/activity/${d.sessionId}`);
        return { ok: true, entry: updated };
      }
      return { ok: true, entry: existing };
    }
    const created = await prisma.sharedActivityEntry.create({
      data: {
        sessionId: d.sessionId,
        studentId: user.id,
        kind: d.kind,
        title: d.title ?? null,
        payload: d.payload as object,
        votes: Math.max(0, Math.round(score)),
      },
      include: { student: { select: { name: true, rollNo: true } } },
    });
    revalidatePath(`/activity/${d.sessionId}`);
    return { ok: true, entry: created };
  }

  const created = await prisma.sharedActivityEntry.create({
    data: {
      sessionId: d.sessionId,
      studentId: user.id,
      kind: d.kind,
      title: d.title ?? null,
      payload: d.payload as object,
    },
    include: {
      student: { select: { name: true, rollNo: true } },
    },
  });

  revalidatePath(`/activity/${d.sessionId}`);
  return { ok: true, entry: created };
}

export async function upvoteSharedEntryAction(input: { entryId: string }) {
  await requireRole("STUDENT");
  const updated = await prisma.sharedActivityEntry.update({
    where: { id: input.entryId },
    data: { votes: { increment: 1 } },
  });
  return { ok: true, votes: updated.votes };
}

export async function saveActivityPhotoAction(input: {
  sessionId: string;
  caption: string;
  dataUrl: string;
  publicId?: string;
}) {
  const user = await requireRole("STUDENT");
  const parsed = z
    .object({
      sessionId: z.string().min(1),
      caption: z.string().max(120),
      dataUrl: z.string().min(10).max(550000),
      publicId: z.string().max(260).optional(),
    })
    .safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: "Photo payload invalid or too large." };
  }
  const { sessionId, caption, dataUrl, publicId } = parsed.data;
  const isHttpImage = dataUrl.startsWith("https://") || dataUrl.startsWith("http://");
  const isDataImage = dataUrl.startsWith("data:image/");
  if (!isHttpImage && !isDataImage) {
    return { ok: false as const, error: "Only valid image URLs or JPG/PNG/WebP images are supported." };
  }

  const existing = await prisma.sessionActivityLog.findUnique({
    where: { studentId_sessionId: { studentId: user.id, sessionId } },
    select: { photoProofs: true, submittedAt: true },
  });

  const prevPhotos: ActivityPhotoProof[] = Array.isArray(existing?.photoProofs)
    ? (existing!.photoProofs as unknown as ActivityPhotoProof[])
    : [];

  const nextPhoto: ActivityPhotoProof = {
    id: `ph_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    caption: caption.trim() || "Classroom Activity Photo Proof",
    dataUrl,
    ...(publicId ? { publicId } : {}),
    uploadedAt: new Date().toISOString(),
  };

  // Keep up to 4 proof photos per session per student
  const combined = [...prevPhotos, nextPhoto];
  const overflow = combined.slice(0, Math.max(0, combined.length - 4));
  for (const old of overflow) {
    if (old.publicId) await destroyCloudinaryImage(old.publicId);
  }
  const nextPhotos = combined.slice(-4);

  await prisma.sessionActivityLog.upsert({
    where: { studentId_sessionId: { studentId: user.id, sessionId } },
    update: {
      photoProofs: nextPhotos as unknown as object,
      activityDone: true,
      submittedAt: existing?.submittedAt ?? new Date(),
    },
    create: {
      studentId: user.id,
      sessionId,
      photoProofs: nextPhotos as unknown as object,
      activityDone: true,
      submittedAt: new Date(),
    },
  });

  revalidatePath(`/activity/${sessionId}`);
  revalidatePath("/faculty/activities");
  return { ok: true as const, photos: nextPhotos };
}

export async function deleteActivityPhotoAction(input: { sessionId: string; photoId: string }) {
  const user = await requireRole("STUDENT");
  const existing = await prisma.sessionActivityLog.findUnique({
    where: { studentId_sessionId: { studentId: user.id, sessionId: input.sessionId } },
    select: { photoProofs: true },
  });
  const prevPhotos: ActivityPhotoProof[] = Array.isArray(existing?.photoProofs)
    ? (existing!.photoProofs as unknown as ActivityPhotoProof[])
    : [];
  const removed = prevPhotos.find((p) => p.id === input.photoId);
  if (removed?.publicId) {
    await destroyCloudinaryImage(removed.publicId);
  }
  const nextPhotos = prevPhotos.filter((p) => p.id !== input.photoId);

  await prisma.sessionActivityLog.updateMany({
    where: { studentId: user.id, sessionId: input.sessionId },
    data: { photoProofs: nextPhotos as unknown as object },
  });

  revalidatePath(`/activity/${input.sessionId}`);
  revalidatePath("/faculty/activities");
  return { ok: true as const, photos: nextPhotos };
}
