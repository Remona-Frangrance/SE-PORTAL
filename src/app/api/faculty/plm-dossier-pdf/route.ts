import { NextResponse } from "next/server";
import { PDFDocument, rgb } from "pdf-lib";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlmSession } from "@/lib/plm-activities";
import type { ActivityPhotoProof } from "@/lib/engine-types";
import { cleanPdfText, CONTENT_WIDTH, MARGIN, PdfWriter, wrapPdfLines } from "@/lib/pdf-helpers";

export const dynamic = "force-dynamic";

function decodeDataUrl(dataUrl: string): { kind: "jpg" | "png"; bytes: Uint8Array } | null {
  const match = /^data:image\/(jpeg|jpg|png);base64,(.+)$/i.exec(dataUrl);
  if (!match) return null;
  const kind = match[1].toLowerCase() === "png" ? "png" : "jpg";
  const bytes = Uint8Array.from(Buffer.from(match[2], "base64"));
  return { kind, bytes };
}

export async function GET(req: Request) {
  try {
    await requireRole("FACULTY");
    const { searchParams } = new URL(req.url);
    const unitFilter = searchParams.get("unit") ? Number(searchParams.get("unit")) : null;
    const preview = searchParams.get("preview") === "1";

    const [students, sessions, activityLogs, practicalSubs] = await Promise.all([
      prisma.user.findMany({
        where: { role: "STUDENT" },
        orderBy: [{ rollNo: "asc" }, { name: "asc" }],
        select: { id: true, name: true, rollNo: true, email: true },
      }),
      prisma.session.findMany({
        where: unitFilter ? { unit: { number: unitFilter } } : undefined,
        orderBy: { number: "asc" },
        include: {
          unit: { select: { number: true } },
          sopRecord: true,
        },
      }),
      prisma.sessionActivityLog.findMany({
        where: unitFilter ? { session: { unit: { number: unitFilter } } } : undefined,
        include: {
          student: { select: { id: true, name: true, rollNo: true } },
          session: { select: { number: true, unit: { select: { number: true } } } },
        },
      }),
      prisma.practicalSubmission.findMany({
        include: {
          practical: { select: { number: true, title: true } },
        },
      }),
    ]);

    const doc = await PDFDocument.create();
    const pdf = new PdfWriter(
      doc,
      `GMIU SE Portal (BET1CE12303) | PLM Semester Proof Dossier`,
    );
    await pdf.init();

    const totalParticipatedLogs = activityLogs.filter(
      (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
    ).length;

    const allPhotos: Array<{
      studentName: string;
      rollNo: string;
      sessionNumber: number;
      unitNumber: number;
      caption: string;
      uploadedAt: string;
      dataUrl: string;
    }> = [];

    for (const log of activityLogs) {
      if (Array.isArray(log.photoProofs)) {
        for (const raw of log.photoProofs as unknown as ActivityPhotoProof[]) {
          if (raw?.dataUrl) {
            allPhotos.push({
              studentName: log.student.name,
              rollNo: log.student.rollNo ?? "—",
              sessionNumber: log.session.number,
              unitNumber: log.session.unit.number,
              caption: raw.caption || "Activity Proof",
              uploadedAt: raw.uploadedAt || "",
              dataUrl: raw.dataUrl,
            });
          }
        }
      }
    }

    const signedSopCount = sessions.filter((s) => Boolean(s.sopRecord?.signedOffAt)).length;
    const completedPracticalCount = practicalSubs.filter(
      (p) => p.status === "SUBMITTED" || p.status === "REVIEWED" || Boolean(p.submittedAt),
    ).length;

    pdf.drawBanner(
      "SOFTWARE ENGINEERING (BET1CE12303) - PLM SEMESTER PROOF DOSSIER",
      `Generated on ${new Date().toLocaleDateString()} | ${unitFilter ? `Unit ${unitFilter} Scope` : "All Units (S1-S45)"} | Evidence of Execution, Activities, Practicals & Student Proofs`,
      `${allPhotos.length} Photos`,
    );

    pdf.drawKeyValueGrid([
      ["Enrolled Students", `${students.length} Students`],
      ["Sessions Tracked", `${sessions.length} Sessions (${signedSopCount} SOPs signed off)`],
      ["Student Activity Proofs", `${totalParticipatedLogs} verified logs · ${allPhotos.length} photo proofs`],
      ["Practicals Completed", `${completedPracticalCount} practical submissions recorded`],
    ]);

    // SECTION 1: Session-wise Active Participation & SOP Proof
    pdf.drawSectionHeader("1. Session-by-Session PLM Activity Participation & SOP Summary");
    for (const sess of sessions) {
      const sLogs = activityLogs.filter((l) => l.sessionId === sess.id);
      const activeCnt = sLogs.filter(
        (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
      ).length;
      const photoCnt = sLogs.reduce(
        (acc, l) => acc + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
        0,
      );
      const plm = getPlmSession(sess.number);
      const sopRec = sess.sopRecord;
      const sopDone = sopRec
        ? Object.values((sopRec.preChecks as Record<string, boolean>) ?? {}).filter(Boolean).length +
          Object.values((sopRec.procedureChecks as Record<string, boolean>) ?? {}).filter(Boolean).length +
          Object.values((sopRec.postChecks as Record<string, boolean>) ?? {}).filter(Boolean).length
        : 0;

      const text = `U${sess.unit.number} S${sess.number}: ${plm?.activityName ?? sess.title} | Active: ${activeCnt}/${students.length} | Photos: ${photoCnt} | SOP: ${
        sopRec?.signedOffAt ? "Signed" : `${sopDone}/31`
      }${sopRec ? ` (${sopRec.totalScore}/20)` : ""}`;
      const lines = wrapPdfLines(text, pdf.regular, 8, CONTENT_WIDTH - 12);
      const rowH = Math.max(15, lines.length * 10 + 5);
      pdf.ensureSpace(rowH + 1);
      pdf.page.drawRectangle({
        x: MARGIN,
        y: pdf.y - rowH,
        width: CONTENT_WIDTH,
        height: rowH,
        borderWidth: 0.4,
        borderColor: rgb(0.86, 0.88, 0.92),
        color: activeCnt > 0 ? rgb(0.96, 0.99, 0.97) : rgb(0.99, 0.99, 1),
      });
      lines.forEach((l, idx) => {
        pdf.page.drawText(l, {
          x: MARGIN + 6,
          y: pdf.y - 10 - idx * 10,
          size: 8,
          font: pdf.regular,
          color: rgb(0.15, 0.18, 0.25),
        });
      });
      pdf.y -= rowH;
    }
    pdf.y -= 10;

    // SECTION 2: Per-Student Activities + Photos + Practicals Performed
    pdf.drawSectionHeader("2. Per-Student Proof Matrix (Activities + Photo Proofs + Practicals)");
    for (const stu of students) {
      const stuLogs = activityLogs
        .filter((l) => l.studentId === stu.id && (l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0)))
        .sort((a, b) => a.session.number - b.session.number);
      const stuPhotos = stuLogs.reduce(
        (acc, l) => acc + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
        0,
      );
      const stuPracs = practicalSubs
        .filter((p) => p.studentId === stu.id && (p.status === "SUBMITTED" || p.status === "REVIEWED" || Boolean(p.submittedAt)));

      const sessCodes = stuLogs.length > 0 ? stuLogs.map((l) => `S${l.session.number}`).join(", ") : "None yet";
      const pracCodes =
        stuPracs.length > 0
          ? stuPracs.slice(0, 12).map((p) => `P${p.practical.number}`).join(", ") +
            (stuPracs.length > 12 ? ` (+${stuPracs.length - 12} more)` : "")
          : "None yet";

      const rowText = `${stu.rollNo ?? "NO-ROLL"} | ${stu.name} (${stu.email}) -> Activities: ${stuLogs.length} [${sessCodes}] | Photos: ${stuPhotos} | Practicals: ${stuPracs.length} [${pracCodes}]`;
      const lines = wrapPdfLines(rowText, pdf.regular, 8, CONTENT_WIDTH - 12);
      const rowH = Math.max(16, lines.length * 10 + 6);
      pdf.ensureSpace(rowH + 2);
      pdf.page.drawRectangle({
        x: MARGIN,
        y: pdf.y - rowH,
        width: CONTENT_WIDTH,
        height: rowH,
        borderWidth: 0.5,
        borderColor: rgb(0.84, 0.86, 0.91),
        color: rgb(1, 1, 1),
      });
      lines.forEach((l, idx) => {
        pdf.page.drawText(l, {
          x: MARGIN + 6,
          y: pdf.y - 11 - idx * 10,
          size: 8,
          font: idx === 0 ? pdf.bold : pdf.regular,
          color: rgb(0.14, 0.17, 0.24),
        });
      });
      pdf.y -= rowH;
    }

    // SECTION 3: Embedded Student Photo Proof Gallery
    if (allPhotos.length > 0) {
      pdf.newPage();
      pdf.drawSectionHeader(`3. Student Classroom Activity Photo Proofs (${allPhotos.length} Photos)`);

      const colW = (CONTENT_WIDTH - 12) / 2;
      const cardH = 195;

      for (let i = 0; i < allPhotos.length; i += 2) {
        pdf.ensureSpace(cardH + 10);
        const pair = allPhotos.slice(i, i + 2);
        for (let c = 0; c < pair.length; c++) {
          const item = pair[c];
          const x = MARGIN + c * (colW + 12);
          const topY = pdf.y;

          pdf.page.drawRectangle({
            x,
            y: topY - cardH,
            width: colW,
            height: cardH,
            borderWidth: 0.8,
            borderColor: rgb(0.8, 0.83, 0.9),
            color: rgb(0.99, 0.99, 1),
          });

          const decoded = decodeDataUrl(item.dataUrl);
          if (decoded) {
            try {
              const embedded =
                decoded.kind === "png"
                  ? await doc.embedPng(decoded.bytes)
                  : await doc.embedJpg(decoded.bytes);
              const boxW = colW - 16;
              const boxH = 132;
              const scale = Math.min(boxW / embedded.width, boxH / embedded.height);
              const dw = embedded.width * scale;
              const dh = embedded.height * scale;
              pdf.page.drawImage(embedded, {
                x: x + 8 + (boxW - dw) / 2,
                y: topY - 8 - boxH + (boxH - dh) / 2,
                width: dw,
                height: dh,
              });
            } catch {
              pdf.page.drawText("Image preview unavailable", {
                x: x + 12,
                y: topY - 70,
                size: 8,
                font: pdf.regular,
                color: rgb(0.5, 0.5, 0.5),
              });
            }
          }

          pdf.page.drawText(
            cleanPdfText(`U${item.unitNumber} S${item.sessionNumber} | ${item.studentName} (${item.rollNo})`).slice(0, 46),
            {
              x: x + 8,
              y: topY - 154,
              size: 8,
              font: pdf.bold,
              color: rgb(0.14, 0.18, 0.36),
            },
          );
          pdf.page.drawText(cleanPdfText(item.caption).slice(0, 50), {
            x: x + 8,
            y: topY - 168,
            size: 7.8,
            font: pdf.regular,
            color: rgb(0.25, 0.28, 0.35),
          });
          pdf.page.drawText(
            cleanPdfText(item.uploadedAt ? new Date(item.uploadedAt).toLocaleDateString() : ""),
            {
              x: x + 8,
              y: topY - 181,
              size: 7.2,
              font: pdf.regular,
              color: rgb(0.45, 0.48, 0.54),
            },
          );
        }
        pdf.y -= cardH + 10;
      }
    }

    const bytes = await doc.save();
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${preview ? "inline" : "attachment"}; filename="BET1CE12303-PLM-Proof-Dossier.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to build PLM Proof Dossier PDF" },
      { status: 500 },
    );
  }
}
