"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { destroyCloudinaryImage } from "@/lib/cloudinary";
import type { ActivityPhotoProof } from "@/lib/engine-types";
import { SOP_OBSERVATION_CRITERIA } from "@/lib/sop-templates";

const SopPayloadSchema = z.object({
  sessionId: z.string().min(1),
  planDate: z.string().max(40).optional(),
  actualDate: z.string().max(40).optional(),
  preparedBy: z.string().max(100).optional(),
  reviewedBy: z.string().max(100).optional(),
  preChecks: z.record(z.boolean()),
  procedureChecks: z.record(z.boolean()),
  postChecks: z.record(z.boolean()),
  missingNotes: z.string().max(1500).optional(),
  observationScores: z.record(z.number().int().min(0).max(2)),
  facultyRemark: z.string().max(1500).optional(),
  signOff: z.boolean().optional(),
});

export async function saveSessionSopAction(input: z.infer<typeof SopPayloadSchema>) {
  const user = await requireRole("FACULTY");
  const parsed = SopPayloadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: "Invalid SOP fields provided." };
  }

  const d = parsed.data;
  const totalScore = SOP_OBSERVATION_CRITERIA.reduce((acc, item) => {
    const val = d.observationScores[item.id];
    return acc + (typeof val === "number" ? Math.min(2, Math.max(0, val)) : 0);
  }, 0);

  const existing = await prisma.sessionSopRecord.findUnique({
    where: { sessionId: d.sessionId },
    select: { signedOffAt: true },
  });

  const saved = await prisma.sessionSopRecord.upsert({
    where: { sessionId: d.sessionId },
    update: {
      planDate: d.planDate?.trim() || null,
      actualDate: d.actualDate?.trim() || null,
      preparedBy: d.preparedBy?.trim() || user.name,
      reviewedBy: d.reviewedBy?.trim() || null,
      preChecks: d.preChecks,
      procedureChecks: d.procedureChecks,
      postChecks: d.postChecks,
      missingNotes: d.missingNotes?.trim() || null,
      observationScores: d.observationScores,
      totalScore,
      facultyRemark: d.facultyRemark?.trim() || null,
      signedOffAt: d.signOff ? new Date() : existing?.signedOffAt ?? null,
    },
    create: {
      sessionId: d.sessionId,
      planDate: d.planDate?.trim() || null,
      actualDate: d.actualDate?.trim() || null,
      preparedBy: d.preparedBy?.trim() || user.name,
      reviewedBy: d.reviewedBy?.trim() || null,
      preChecks: d.preChecks,
      procedureChecks: d.procedureChecks,
      postChecks: d.postChecks,
      missingNotes: d.missingNotes?.trim() || null,
      observationScores: d.observationScores,
      totalScore,
      facultyRemark: d.facultyRemark?.trim() || null,
      signedOffAt: d.signOff ? new Date() : null,
    },
  });

  revalidatePath("/faculty/sop");
  revalidatePath("/faculty/activities");
  return {
    ok: true as const,
    totalScore: saved.totalScore,
    signedOffAt: saved.signedOffAt?.toISOString() ?? null,
    updatedAt: saved.updatedAt.toISOString(),
  };
}

export async function saveSessionAttendanceAction(input: {
  sessionId: string;
  attendedCount: number;
  actualDate?: string;
}) {
  const user = await requireRole("FACULTY");
  const parsed = z
    .object({
      sessionId: z.string().min(1),
      attendedCount: z.number().int().min(0).max(500),
      actualDate: z.string().max(40).optional(),
    })
    .safeParse(input);
  if (!parsed.success) return { ok: false as const, error: "Invalid attendance count." };

  const d = parsed.data;
  await prisma.sessionSopRecord.upsert({
    where: { sessionId: d.sessionId },
    update: {
      attendedCount: d.attendedCount,
      ...(d.actualDate !== undefined ? { actualDate: d.actualDate.trim() || null } : {}),
    },
    create: {
      sessionId: d.sessionId,
      preparedBy: user.name,
      attendedCount: d.attendedCount,
      actualDate: d.actualDate?.trim() || null,
    },
  });

  revalidatePath("/faculty/activities");
  revalidatePath("/faculty/sop");
  return { ok: true as const };
}

export async function saveFacultySessionPhotoAction(input: {
  sessionId: string;
  caption: string;
  dataUrl: string;
  publicId?: string;
}) {
  const user = await requireRole("FACULTY");
  const parsed = z
    .object({
      sessionId: z.string().min(1),
      caption: z.string().max(140),
      dataUrl: z.string().min(10).max(550000),
      publicId: z.string().max(260).optional(),
    })
    .safeParse(input);
  if (!parsed.success) return { ok: false as const, error: "Invalid image payload." };

  const { sessionId, caption, dataUrl, publicId } = parsed.data;
  if (!dataUrl.startsWith("https://") && !dataUrl.startsWith("http://") && !dataUrl.startsWith("data:image/")) {
    return { ok: false as const, error: "Unsupported image format." };
  }

  const existing = await prisma.sessionSopRecord.findUnique({
    where: { sessionId },
    select: { facultyPhotos: true },
  });

  const prev: ActivityPhotoProof[] = Array.isArray(existing?.facultyPhotos)
    ? (existing!.facultyPhotos as unknown as ActivityPhotoProof[])
    : [];

  const nextPhoto: ActivityPhotoProof = {
    id: `fph_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    caption: caption.trim() || "Classroom Activity Proof",
    dataUrl,
    ...(publicId ? { publicId } : {}),
    uploadedAt: new Date().toISOString(),
  };

  // Up to 6 classroom photos per session (plenty for HOD/Provost proof, keeps PDFs crisp)
  const combined = [...prev, nextPhoto];
  const overflow = combined.slice(0, Math.max(0, combined.length - 6));
  for (const old of overflow) {
    if (old.publicId) await destroyCloudinaryImage(old.publicId);
  }
  const nextPhotos = combined.slice(-6);

  await prisma.sessionSopRecord.upsert({
    where: { sessionId },
    update: { facultyPhotos: nextPhotos as unknown as object },
    create: {
      sessionId,
      preparedBy: user.name,
      facultyPhotos: nextPhotos as unknown as object,
    },
  });

  revalidatePath("/faculty/activities");
  revalidatePath("/faculty/sop");
  return { ok: true as const, photos: nextPhotos };
}

export async function deleteFacultySessionPhotoAction(input: { sessionId: string; photoId: string }) {
  await requireRole("FACULTY");
  const existing = await prisma.sessionSopRecord.findUnique({
    where: { sessionId: input.sessionId },
    select: { facultyPhotos: true },
  });
  const prev: ActivityPhotoProof[] = Array.isArray(existing?.facultyPhotos)
    ? (existing!.facultyPhotos as unknown as ActivityPhotoProof[])
    : [];
  const removed = prev.find((p) => p.id === input.photoId);
  if (removed?.publicId) {
    await destroyCloudinaryImage(removed.publicId);
  }
  const nextPhotos = prev.filter((p) => p.id !== input.photoId);

  await prisma.sessionSopRecord.updateMany({
    where: { sessionId: input.sessionId },
    data: { facultyPhotos: nextPhotos as unknown as object },
  });

  revalidatePath("/faculty/activities");
  revalidatePath("/faculty/sop");
  return { ok: true as const, photos: nextPhotos };
}
