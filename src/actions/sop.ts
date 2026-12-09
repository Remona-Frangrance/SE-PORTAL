"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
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
