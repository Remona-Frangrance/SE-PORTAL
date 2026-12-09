import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getRichSopDocumentData } from "@/lib/sop-templates";
import { cleanPdfText } from "@/lib/pdf-helpers";
import { renderOfficialSessionSopPdf } from "@/lib/pdf-sop-renderer";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    await requireRole("FACULTY");
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");
    const preview = searchParams.get("preview") === "1";

    const session = sessionId
      ? await prisma.session.findUnique({
          where: { id: sessionId },
          include: {
            unit: true,
            sopRecord: true,
            practicals: { select: { number: true, title: true } },
          },
        })
      : await prisma.session.findFirst({
          orderBy: { number: "asc" },
          include: {
            unit: true,
            sopRecord: true,
            practicals: { select: { number: true, title: true } },
          },
        });

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    const [totalStudents, sessionLogs] = await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.sessionActivityLog.findMany({
        where: { sessionId: session.id },
        select: { activityDone: true, submittedAt: true, photoProofs: true },
      }),
    ]);

    const rich = getRichSopDocumentData(session.number);
    const rec = session.sopRecord;

    const participatedStudents = Math.max(
      rec?.attendedCount ?? 0,
      sessionLogs.filter(
        (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
      ).length,
    );
    const facultyPhotoCount = Array.isArray(rec?.facultyPhotos) ? rec!.facultyPhotos.length : 0;
    const totalPhotos =
      facultyPhotoCount +
      sessionLogs.reduce(
        (sum, l) => sum + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
        0,
      );

    const bytes = await renderOfficialSessionSopPdf(rich, {
      practicalsLabel:
        session.practicals.length > 0
          ? session.practicals.map((p) => `P${p.number} ${p.title}`).join(", ")
          : "Conceptual / In-class PLM",
      planDate: rec?.planDate ?? "",
      actualDate: rec?.actualDate ?? "",
      preparedBy: rec?.preparedBy ?? "",
      reviewedBy: rec?.reviewedBy ?? "",
      preChecks: (rec?.preChecks as Record<string, boolean>) ?? {},
      procedureChecks: (rec?.procedureChecks as Record<string, boolean>) ?? {},
      postChecks: (rec?.postChecks as Record<string, boolean>) ?? {},
      missingNotes: rec?.missingNotes ?? "",
      observationScores: (rec?.observationScores as Record<string, number>) ?? {},
      facultyRemark: rec?.facultyRemark ?? "",
      signedOffAt: rec?.signedOffAt?.toISOString() ?? null,
      participatedStudents,
      totalStudents,
      totalPhotos,
    });

    const safeFilename = cleanPdfText(rich.template.sopCode).replace(/[^\w.-]+/g, "-");
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${preview ? "inline" : "attachment"}; filename="${safeFilename}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate SOP PDF" },
      { status: 500 },
    );
  }
}
