import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlmSession } from "@/lib/plm-activities";

export const dynamic = "force-dynamic";

function esc(value: unknown): string {
  const s = String(value ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET() {
  try {
    await requireRole("FACULTY");

    const [students, sessions, logs, practicalSubs] = await Promise.all([
      prisma.user.findMany({
        where: { role: "STUDENT" },
        orderBy: [{ rollNo: "asc" }, { name: "asc" }],
        select: { id: true, name: true, rollNo: true, email: true },
      }),
      prisma.session.findMany({
        orderBy: { number: "asc" },
        include: { unit: { select: { number: true } }, sopRecord: true },
      }),
      prisma.sessionActivityLog.findMany({
        include: {
          session: { select: { number: true } },
        },
      }),
      prisma.practicalSubmission.findMany({
        include: { practical: { select: { number: true } } },
      }),
    ]);

    const lines: string[] = [];

    // Section 1: Per-Student Summary (Activities + Photos + Practicals)
    lines.push("SECTION 1: STUDENT SEMESTER PROOF MATRIX (ACTIVITIES + PHOTO PROOFS + PRACTICALS)");
    lines.push(
      [
        "Roll No",
        "Student Name",
        "Email",
        "Activities Participated",
        "Session Codes Completed",
        "Photo Proofs Uploaded",
        "Practicals Completed",
        "Practical Codes",
      ]
        .map(esc)
        .join(","),
    );

    for (const stu of students) {
      const sLogs = logs
        .filter(
          (l) =>
            l.studentId === stu.id &&
            (l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0)),
        )
        .sort((a, b) => a.session.number - b.session.number);
      const photoCnt = sLogs.reduce(
        (acc, l) => acc + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0),
        0,
      );
      const pracs = practicalSubs.filter(
        (p) => p.studentId === stu.id && (p.status === "SUBMITTED" || p.status === "REVIEWED" || Boolean(p.submittedAt)),
      );
      lines.push(
        [
          stu.rollNo ?? "",
          stu.name,
          stu.email,
          sLogs.length,
          sLogs.map((l) => `S${l.session.number}`).join(" "),
          photoCnt,
          pracs.length,
          pracs.map((p) => `P${p.practical.number}`).join(" "),
        ]
          .map(esc)
          .join(","),
      );
    }

    lines.push("");
    lines.push("SECTION 2: SESSION-WISE PLM PARTICIPATION & DAILY SOP EXECUTION STATUS");
    lines.push(
      [
        "Unit",
        "Session",
        "SOP Code",
        "Activity Name",
        "Total Attended (Faculty)",
        "Portal Active Students",
        "Total Enrolled",
        "Class Photos Uploaded",
        "SOP Status",
        "SOP Observation Score (/20)",
        "Actual Date",
      ]
        .map(esc)
        .join(","),
    );

    for (const sess of sessions) {
      const sLogs = logs.filter((l) => l.sessionId === sess.id);
      const activeCnt = sLogs.filter(
        (l) => l.activityDone || l.submittedAt || (Array.isArray(l.photoProofs) && l.photoProofs.length > 0),
      ).length;
      const facultyPhotosCnt = Array.isArray(sess.sopRecord?.facultyPhotos)
        ? sess.sopRecord!.facultyPhotos.length
        : 0;
      const photoCnt =
        facultyPhotosCnt +
        sLogs.reduce((acc, l) => acc + (Array.isArray(l.photoProofs) ? l.photoProofs.length : 0), 0);
      const plm = getPlmSession(sess.number);
      const rec = sess.sopRecord;
      lines.push(
        [
          `Unit ${sess.unit.number}`,
          `S${sess.number}`,
          `SOP/SE/S${String(sess.number).padStart(2, "0")}`,
          plm?.activityName ?? sess.title,
          rec?.attendedCount ?? activeCnt,
          activeCnt,
          students.length,
          photoCnt,
          rec?.signedOffAt ? "Signed Off" : rec ? "In Progress" : "Pending",
          rec ? `${rec.totalScore}/20` : "",
          rec?.actualDate ?? "",
        ]
          .map(esc)
          .join(","),
      );
    }

    const csvContent = "\uFEFF" + lines.join("\r\n");
    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="BET1CE12303-PLM-Full-Proof-Report.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Export failed" },
      { status: 500 },
    );
  }
}
