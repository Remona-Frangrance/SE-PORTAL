import { NextResponse } from "next/server";
import { PDFDocument, rgb } from "pdf-lib";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlmSession } from "@/lib/plm-activities";
import type { ActivityPhotoProof } from "@/lib/engine-types";
import { cleanPdfText, CONTENT_WIDTH, MARGIN, PdfWriter, wrapPdfLines } from "@/lib/pdf-helpers";
import { cloudinaryPdfThumbUrl } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

async function loadImageBytes(src: string): Promise<{ kind: "jpg" | "png"; bytes: Uint8Array } | null> {
  if (src.startsWith("data:image/")) {
    const match = /^data:image\/(jpeg|jpg|png);base64,(.+)$/i.exec(src);
    if (!match) return null;
    const kind = match[1].toLowerCase() === "png" ? "png" : "jpg";
    return { kind, bytes: Uint8Array.from(Buffer.from(match[2], "base64")) };
  }
  if (src.startsWith("https://") || src.startsWith("http://")) {
    try {
      const thumbUrl = cloudinaryPdfThumbUrl(src);
      const res = await fetch(thumbUrl);
      if (!res.ok) return null;
      const buf = new Uint8Array(await res.arrayBuffer());
      const ct = (res.headers.get("content-type") ?? "").toLowerCase();
      return { kind: ct.includes("png") ? "png" : "jpg", bytes: buf };
    } catch {
      return null;
    }
  }
  return null;
}

export async function GET(req: Request) {
  try {
    await requireRole("FACULTY");
    const { searchParams } = new URL(req.url);
    const unitFilter = searchParams.get("unit") ? Number(searchParams.get("unit")) : null;
    const sessionFilter = searchParams.get("session") ? Number(searchParams.get("session")) : null;
    const preview = searchParams.get("preview") === "1";

    const sessionWhere = {
      ...(unitFilter ? { unit: { number: unitFilter } } : {}),
      ...(sessionFilter ? { number: sessionFilter } : {}),
    };

    const [students, sessions, activityLogs, practicalSubs] = await Promise.all([
      prisma.user.findMany({
        where: { role: "STUDENT" },
        orderBy: [{ rollNo: "asc" }, { name: "asc" }],
        select: { id: true, name: true, rollNo: true, email: true },
      }),
      prisma.session.findMany({
        where: Object.keys(sessionWhere).length > 0 ? sessionWhere : undefined,
        orderBy: { number: "asc" },
        include: {
          unit: { select: { number: true } },
          sopRecord: true,
        },
      }),
      prisma.sessionActivityLog.findMany({
        where: Object.keys(sessionWhere).length > 0 ? { session: sessionWhere } : undefined,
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
      label: string;
      subLabel: string;
      sessionNumber: number;
      unitNumber: number;
      caption: string;
      uploadedAt: string;
      dataUrl: string;
    }> = [];

    for (const sess of sessions) {
      const sLogs = activityLogs.filter((l) => l.sessionId === sess.id);
      const onlineActive = sLogs.filter((l) => l.activityDone || l.submittedAt).length;
      const attended = sess.sopRecord?.attendedCount ?? onlineActive;
      const actName = getPlmSession(sess.number)?.activityName ?? sess.title;
      const fPhotos = Array.isArray(sess.sopRecord?.facultyPhotos)
        ? (sess.sopRecord!.facultyPhotos as unknown as ActivityPhotoProof[])
        : [];
      for (const raw of fPhotos) {
        if (raw?.dataUrl) {
          allPhotos.push({
            label: `U${sess.unit.number} S${sess.number} | Attended: ${attended} | Class Photo`,
            subLabel: actName,
            sessionNumber: sess.number,
            unitNumber: sess.unit.number,
            caption: raw.caption || "Classroom Activity Proof",
            uploadedAt: sess.sopRecord?.actualDate || raw.uploadedAt || "",
            dataUrl: raw.dataUrl,
          });
        }
      }
    }

    for (const log of activityLogs) {
      if (Array.isArray(log.photoProofs)) {
        for (const raw of log.photoProofs as unknown as ActivityPhotoProof[]) {
          if (raw?.dataUrl) {
            allPhotos.push({
              label: `U${log.session.unit.number} S${log.session.number} | ${log.student.name} (${log.student.rollNo ?? "-"})`,
              subLabel: getPlmSession(log.session.number)?.activityName ?? "",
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
    const executedSessionsCount = sessions.filter((s) => {
      const sLogs = activityLogs.filter((l) => l.sessionId === s.id);
      const activeCnt = sLogs.filter((l) => l.activityDone || l.submittedAt).length;
      const fPhotoCnt = Array.isArray(s.sopRecord?.facultyPhotos) ? s.sopRecord!.facultyPhotos.length : 0;
      return (s.sopRecord?.attendedCount ?? activeCnt) > 0 || fPhotoCnt > 0 || Boolean(s.sopRecord?.signedOffAt);
    }).length;
    const totalAttendanceSum = sessions.reduce((sum, s) => {
      const activeCnt = activityLogs.filter(
        (l) => l.sessionId === s.id && (l.activityDone || l.submittedAt),
      ).length;
      return sum + (s.sopRecord?.attendedCount ?? activeCnt);
    }, 0);
    const completedPracticalCount = practicalSubs.filter(
      (p) => p.status === "SUBMITTED" || p.status === "REVIEWED" || Boolean(p.submittedAt),
    ).length;

    pdf.drawBanner(
      "SOFTWARE ENGINEERING (BET1CE12303) - PLM SEMESTER PROOF DOSSIER",
      `Generated on ${new Date().toLocaleDateString()} | ${
        sessionFilter
          ? `Session S${sessionFilter} Scope`
          : unitFilter
            ? `Unit ${unitFilter} Scope`
            : "All Units (S1-S45)"
      } | Evidence of Execution, Attendance, Practicals & Classroom Photos`,
      `${allPhotos.length} Photos`,
    );

    pdf.drawKeyValueGrid([
      ["Enrolled Students", `${students.length} Students`],
      ["Activities Executed", `${executedSessionsCount} / ${sessions.length} Sessions (${signedSopCount} SOPs signed)`],
      ["Total Participated / Attended", `${totalAttendanceSum} attendance entries | ${totalParticipatedLogs} online logs`],
      ["Classroom Photos & Practicals", `${allPhotos.length} activity photos | ${completedPracticalCount} practicals completed`],
    ]);

    // SECTION 1: Session-wise Active Participation & SOP Proof
    pdf.drawSectionHeader("1. Session-by-Session Execution, Attendance & Classroom Photos");
    for (const sess of sessions) {
      const sLogs = activityLogs.filter((l) => l.sessionId === sess.id);
      const onlineActive = sLogs.filter(
        (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
      ).length;
      const attended = sess.sopRecord?.attendedCount ?? onlineActive;
      const facultyPhotoCnt = Array.isArray(sess.sopRecord?.facultyPhotos) ? sess.sopRecord!.facultyPhotos.length : 0;
      const legacyPhotoCnt = sLogs.reduce(
        (acc, l) => acc + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
        0,
      );
      const photoCnt = facultyPhotoCnt + legacyPhotoCnt;
      const plm = getPlmSession(sess.number);
      const sopRec = sess.sopRecord;
      const sopDone = sopRec
        ? Object.values((sopRec.preChecks as Record<string, boolean>) ?? {}).filter(Boolean).length +
          Object.values((sopRec.procedureChecks as Record<string, boolean>) ?? {}).filter(Boolean).length +
          Object.values((sopRec.postChecks as Record<string, boolean>) ?? {}).filter(Boolean).length
        : 0;

      const text = `U${sess.unit.number} S${sess.number}: ${plm?.activityName ?? sess.title} | Attended: ${attended} (Portal: ${onlineActive}) | Photos: ${photoCnt} | SOP: ${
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
        color:
          (sess.sopRecord?.attendedCount ?? onlineActive) > 0 || photoCnt > 0
            ? rgb(0.96, 0.99, 0.97)
            : rgb(0.99, 0.99, 1),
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

    // SECTION 3: Embedded Student Photo Proof Gallery (capped cleanly for Vercel serverless response limit)
    if (allPhotos.length > 0) {
      const isScoped = Boolean(unitFilter || sessionFilter);
      const photosForPdf = isScoped ? allPhotos : allPhotos.slice(0, 80);

      // Fetch external Cloudinary thumbnails in parallel batches of 10
      const loadedBuffers = new Array<{ kind: "jpg" | "png"; bytes: Uint8Array } | null>(photosForPdf.length).fill(null);
      for (let i = 0; i < photosForPdf.length; i += 10) {
        const chunk = photosForPdf.slice(i, i + 10);
        const results = await Promise.all(chunk.map((item) => loadImageBytes(item.dataUrl)));
        results.forEach((res, idx) => {
          loadedBuffers[i + idx] = res;
        });
      }

      pdf.newPage();
      pdf.drawSectionHeader(
        photosForPdf.length < allPhotos.length
          ? `3. Classroom Photo Proofs (Showing ${photosForPdf.length} of ${allPhotos.length} - filter by Unit/Session for all)`
          : `3. Classroom Activity Photo Proofs (${allPhotos.length} Photos)`,
      );

      const colW = (CONTENT_WIDTH - 12) / 2;
      const cardH = 195;

      for (let i = 0; i < photosForPdf.length; i += 2) {
        pdf.ensureSpace(cardH + 10);
        const pair = photosForPdf.slice(i, i + 2);
        for (let c = 0; c < pair.length; c++) {
          const item = pair[c];
          const decoded = loadedBuffers[i + c];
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

          pdf.page.drawText(cleanPdfText(item.label).slice(0, 50), {
            x: x + 8,
            y: topY - 154,
            size: 8,
            font: pdf.bold,
            color: rgb(0.14, 0.18, 0.36),
          });
          pdf.page.drawText(cleanPdfText(item.caption || item.subLabel).slice(0, 52), {
            x: x + 8,
            y: topY - 168,
            size: 7.8,
            font: pdf.regular,
            color: rgb(0.25, 0.28, 0.35),
          });
          pdf.page.drawText(
            cleanPdfText(
              `${item.subLabel ? `${item.subLabel.slice(0, 34)} | ` : ""}${
                item.uploadedAt ? new Date(item.uploadedAt).toLocaleDateString() || item.uploadedAt : ""
              }`,
            ).slice(0, 56),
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
