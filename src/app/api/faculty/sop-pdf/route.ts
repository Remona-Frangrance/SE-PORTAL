import { NextResponse } from "next/server";
import { PDFDocument, rgb } from "pdf-lib";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildSessionSopTemplate } from "@/lib/sop-templates";
import { cleanPdfText, CONTENT_WIDTH, MARGIN, PdfWriter, wrapPdfLines } from "@/lib/pdf-helpers";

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
        select: { activityDone: true, submittedAt: true, photoProofs: true, confidence: true },
      }),
    ]);

    const tpl = buildSessionSopTemplate(session.number);
    const rec = session.sopRecord;
    const preChecks = (rec?.preChecks as Record<string, boolean>) ?? {};
    const procChecks = (rec?.procedureChecks as Record<string, boolean>) ?? {};
    const postChecks = (rec?.postChecks as Record<string, boolean>) ?? {};
    const obsScores = (rec?.observationScores as Record<string, number>) ?? {};

    const allItemsCount = tpl.preItems.length + tpl.procedureItems.length + tpl.postItems.length;
    const doneCount =
      tpl.preItems.filter((i) => preChecks[i.id]).length +
      tpl.procedureItems.filter((i) => procChecks[i.id]).length +
      tpl.postItems.filter((i) => postChecks[i.id]).length;
    const missingCount = allItemsCount - doneCount;

    const participatedStudents = sessionLogs.filter(
      (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
    ).length;
    const totalPhotosUploaded = sessionLogs.reduce(
      (sum, l) => sum + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
      0,
    );

    const doc = await PDFDocument.create();
    const pdf = new PdfWriter(
      doc,
      `GMIU SE Portal | ${tpl.sopCode} | Unit ${tpl.unitNumber} Session ${session.number}`,
    );
    await pdf.init();

    pdf.drawBanner(
      `GYANMANJARI INSTITUTE OF TECHNOLOGY - DAILY SESSION SOP`,
      `Course: Software Engineering (BET1CE12303) | Unit ${tpl.unitNumber} | Session ${session.number}: ${tpl.topic}`,
      `${tpl.sopCode} (${doneCount}/${allItemsCount})`,
    );

    pdf.drawKeyValueGrid([
      ["SOP No.", `${tpl.sopCode} (v1.0)`],
      ["Delivery Mode", `${tpl.sessionType} (120 min)`],
      ["CO / PO Mapped", `${tpl.coCode} | ${tpl.poCodes}`],
      [
        "Practicals Mapped",
        session.practicals.length > 0
          ? session.practicals.map((p) => `P${p.number}`).join(", ")
          : "Conceptual / In-class PLM",
      ],
      ["Plan Date", rec?.planDate || "____ / ____ / 2026"],
      ["Actual Date", rec?.actualDate || "____ / ____ / 2026"],
      ["Prepared By (Faculty)", rec?.preparedBy || "Course Faculty"],
      ["Reviewed By (HOD)", rec?.reviewedBy || "Head of Department"],
      [
        "Activity Execution",
        `Done: ${doneCount} items | Missing / Pending: ${missingCount} items`,
      ],
      [
        "Live Student Proof",
        `${participatedStudents}/${totalStudents} students participated | ${totalPhotosUploaded} photo proofs`,
      ],
    ]);

    pdf.drawSectionHeader("1. Purpose, Scope & Learning Outcome");
    pdf.drawParagraph(
      "Session Flow",
      `Previous: ${tpl.previousSessionTopic}  |  Next: ${tpl.nextSessionTopic}`,
    );
    pdf.drawParagraph("Learning Outcome & Skills", `${tpl.learningOutcome} | Skills: ${tpl.skills}`);

    pdf.drawSectionHeader("2. Session at a Glance & PLM Activity Brief");
    pdf.drawKeyValueGrid([
      ["Main Activity", tpl.activityName],
      ["Booster & Output", `${tpl.booster} -> ${tpl.studentOutput}`],
      ["Institutional Tags", `EHM: ${tpl.ehmTag} | ALA: ${tpl.alaTag} | ATP: ${tpl.atpTags}`],
      ["TPA / 7M / SP", `TPA: ${tpl.tpaTags} | 7M: ${tpl.sevenMTags} | SP: ${tpl.spTags}`],
    ]);

    pdf.drawSectionHeader("3. Pre-Session Preparation Checklist (Section 5)");
    for (const item of tpl.preItems) {
      pdf.drawChecklistRow(Boolean(preChecks[item.id]), item.phase, item.text);
    }

    pdf.drawSectionHeader("4. 120-Minute Execution Procedure Checklist (Section 6)");
    for (const item of tpl.procedureItems) {
      pdf.drawChecklistRow(Boolean(procChecks[item.id]), item.phase, item.text);
    }

    if (rec?.missingNotes) {
      pdf.drawParagraph("Missing / Carry-Forward Notes", rec.missingNotes);
    }

    pdf.drawSectionHeader("5. Post-Session Checklist (Section 14)");
    for (const item of tpl.postItems) {
      pdf.drawChecklistRow(Boolean(postChecks[item.id]), item.phase, item.text);
    }

    pdf.drawSectionHeader("6. Quality Self-Check - Class Observation Form (Section 18)");
    for (const crit of tpl.observationCriteria) {
      const score = typeof obsScores[crit.id] === "number" ? obsScores[crit.id] : 0;
      const lines = wrapPdfLines(crit.label, pdf.regular, 8.2, CONTENT_WIDTH - 68);
      const rowH = Math.max(17, lines.length * 10 + 6);
      pdf.ensureSpace(rowH + 2);
      pdf.page.drawRectangle({
        x: MARGIN,
        y: pdf.y - rowH,
        width: CONTENT_WIDTH,
        height: rowH,
        borderWidth: 0.5,
        borderColor: rgb(0.84, 0.86, 0.9),
        color: rgb(1, 1, 1),
      });
      lines.forEach((l, idx) => {
        pdf.page.drawText(l, {
          x: MARGIN + 8,
          y: pdf.y - 11 - idx * 10,
          size: 8.2,
          font: pdf.regular,
          color: rgb(0.15, 0.18, 0.25),
        });
      });
      pdf.page.drawText(`${score} / 2`, {
        x: MARGIN + CONTENT_WIDTH - 44,
        y: pdf.y - 11,
        size: 8.5,
        font: pdf.bold,
        color: score === 2 ? rgb(0.08, 0.5, 0.28) : score === 1 ? rgb(0.7, 0.45, 0.05) : rgb(0.5, 0.2, 0.2),
      });
      pdf.y -= rowH;
    }

    const totalObs = tpl.observationCriteria.reduce(
      (sum, c) => sum + (typeof obsScores[c.id] === "number" ? obsScores[c.id] : 0),
      0,
    );
    pdf.ensureSpace(26);
    pdf.page.drawRectangle({
      x: MARGIN,
      y: pdf.y - 22,
      width: CONTENT_WIDTH,
      height: 22,
      color: rgb(0.92, 0.94, 0.99),
      borderWidth: 0.7,
      borderColor: rgb(0.3, 0.36, 0.72),
    });
    pdf.page.drawText(`Total Class Observation Self-Check Score: ${totalObs} / 20`, {
      x: MARGIN + 10,
      y: pdf.y - 14,
      size: 9.5,
      font: pdf.bold,
      color: rgb(0.14, 0.18, 0.36),
    });
    pdf.y -= 30;

    if (rec?.facultyRemark) {
      pdf.drawParagraph("Faculty Session Remark", rec.facultyRemark);
    }

    pdf.drawSectionHeader("7. Official Sign-Off (Section 19)");
    pdf.drawKeyValueGrid([
      [
        "Course Faculty",
        `${rec?.preparedBy || "Faculty"} | Signed: ${
          rec?.signedOffAt ? new Date(rec.signedOffAt).toLocaleDateString() : "____________"
        }`,
      ],
      ["HOD Verification", `${rec?.reviewedBy || "Head of Dept."} | Sign: ____________`],
    ]);

    const bytes = await doc.save();
    const safeFilename = cleanPdfText(tpl.sopCode).replace(/[^\w.-]+/g, "-");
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
