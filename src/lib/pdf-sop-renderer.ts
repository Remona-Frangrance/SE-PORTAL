import { PDFDocument, PDFFont, PDFPage, rgb, StandardFonts } from "pdf-lib";
import { cleanPdfText, wrapPdfLines } from "./pdf-helpers";
import type { RichSopData } from "./sop-templates";

const A4_W = 595.28;
const A4_H = 841.89;
const M = 38;
const CW = A4_W - M * 2; // 519.28
const HEADER_H = 48;
const FOOTER_STOP = 46;

const NAVY = rgb(0.09, 0.196, 0.333); // #173255
const NAVY_SUBTLE = rgb(0.84, 0.89, 0.96);
const SHADE = rgb(0.925, 0.945, 0.973); // #ECF1F8
const CODE_BG = rgb(0.969, 0.976, 0.992);
const BORDER = rgb(0.45, 0.52, 0.62);
const TEXT_DARK = rgb(0.11, 0.14, 0.19);
const TEXT_MUTED = rgb(0.39, 0.44, 0.51);
const GREEN_BG = rgb(0.867, 0.937, 0.835);
const GREEN_FG = rgb(0.145, 0.333, 0.157);
const BLUE_BG = rgb(0.855, 0.894, 0.957);
const ROSE_BG = rgb(0.99, 0.91, 0.91);
const ROSE_FG = rgb(0.65, 0.12, 0.15);

export interface SopPdfRuntimeState {
  practicalsLabel: string;
  planDate: string;
  actualDate: string;
  preparedBy: string;
  reviewedBy: string;
  preChecks: Record<string, boolean>;
  procedureChecks: Record<string, boolean>;
  postChecks: Record<string, boolean>;
  missingNotes: string;
  observationScores: Record<string, number>;
  facultyRemark: string;
  signedOffAt: string | null;
  participatedStudents: number;
  totalStudents: number;
  totalPhotos: number;
}

class OfficialSopDoc {
  doc!: PDFDocument;
  page!: PDFPage;
  y = 0;
  regular!: PDFFont;
  bold!: PDFFont;
  italic!: PDFFont;
  mono!: PDFFont;
  sopCode: string;
  sessionNum: number;
  unitNum: number;

  constructor(sopCode: string, sessionNum: number, unitNum: number) {
    this.sopCode = cleanPdfText(sopCode);
    this.sessionNum = sessionNum;
    this.unitNum = unitNum;
  }

  async init() {
    this.doc = await PDFDocument.create();
    this.regular = await this.doc.embedFont(StandardFonts.Helvetica);
    this.bold = await this.doc.embedFont(StandardFonts.HelveticaBold);
    this.italic = await this.doc.embedFont(StandardFonts.HelveticaOblique);
    this.mono = await this.doc.embedFont(StandardFonts.Courier);
    this.newPage();
  }

  newPage() {
    this.page = this.doc.addPage([A4_W, A4_H]);
    // Full-width Top Navy Header Band
    this.page.drawRectangle({
      x: 0,
      y: A4_H - HEADER_H,
      width: A4_W,
      height: HEADER_H,
      color: NAVY,
    });
    this.page.drawText("Software Engineering (BET1CE12303)", {
      x: M,
      y: A4_H - 19,
      size: 10,
      font: this.bold,
      color: rgb(1, 1, 1),
    });
    this.page.drawText("B.Tech Semester-3 (Gyanmanjari Institute of Technology, GMIU)", {
      x: M,
      y: A4_H - 33,
      size: 8.2,
      font: this.regular,
      color: NAVY_SUBTLE,
    });

    const r1 = "SESSION SOP";
    const r2 = `${this.sopCode}  |  Session ${this.sessionNum} of 45  |  Unit ${this.unitNum}`;
    this.page.drawText(r1, {
      x: A4_W - M - this.bold.widthOfTextAtSize(r1, 10),
      y: A4_H - 19,
      size: 10,
      font: this.bold,
      color: rgb(1, 1, 1),
    });
    this.page.drawText(r2, {
      x: A4_W - M - this.regular.widthOfTextAtSize(r2, 8.2),
      y: A4_H - 33,
      size: 8.2,
      font: this.regular,
      color: NAVY_SUBTLE,
    });

    this.y = A4_H - HEADER_H - 18;
  }

  ensureSpace(need: number) {
    if (this.y - need < FOOTER_STOP) {
      this.newPage();
    }
  }

  drawSectionHeader(num: number | string, title: string) {
    this.ensureSpace(28);
    this.y -= 4;
    const badgeSize = 16;
    const numStr = cleanPdfText(String(num));
    this.page.drawRectangle({
      x: M,
      y: this.y - badgeSize,
      width: badgeSize,
      height: badgeSize,
      color: NAVY,
    });
    const nw = this.bold.widthOfTextAtSize(numStr, 9.5);
    this.page.drawText(numStr, {
      x: M + (badgeSize - nw) / 2,
      y: this.y - 11.5,
      size: 9.5,
      font: this.bold,
      color: rgb(1, 1, 1),
    });
    this.page.drawText(cleanPdfText(title), {
      x: M + badgeSize + 7,
      y: this.y - 12,
      size: 11,
      font: this.bold,
      color: NAVY,
    });
    this.page.drawLine({
      start: { x: M, y: this.y - 20 },
      end: { x: M + CW, y: this.y - 20 },
      thickness: 1.1,
      color: NAVY,
    });
    this.y -= 26;
  }

  drawPara(text: string, fontSize = 8.6, font = this.regular, color = TEXT_DARK, indent = 0) {
    const lines = wrapPdfLines(text, font, fontSize, CW - indent);
    const lh = fontSize + 3.2;
    for (const line of lines) {
      this.ensureSpace(lh + 2);
      this.page.drawText(line, { x: M + indent, y: this.y - fontSize, size: fontSize, font, color });
      this.y -= lh;
    }
    this.y -= 4;
  }

  drawSubHeading(text: string) {
    this.ensureSpace(16);
    this.page.drawText(cleanPdfText(text), {
      x: M,
      y: this.y - 9,
      size: 8.8,
      font: this.bold,
      color: NAVY,
    });
    this.y -= 13;
  }

  drawCheckbox(x: number, yBottom: number, checked: boolean) {
    const sz = 8.5;
    this.page.drawRectangle({
      x,
      y: yBottom,
      width: sz,
      height: sz,
      borderWidth: 0.9,
      borderColor: checked ? GREEN_FG : BORDER,
      color: checked ? GREEN_BG : rgb(1, 1, 1),
    });
    if (checked) {
      this.page.drawLine({
        start: { x: x + 1.8, y: yBottom + 4.2 },
        end: { x: x + 3.6, y: yBottom + 2.0 },
        thickness: 1.4,
        color: GREEN_FG,
      });
      this.page.drawLine({
        start: { x: x + 3.6, y: yBottom + 2.0 },
        end: { x: x + 6.9, y: yBottom + 6.7 },
        thickness: 1.4,
        color: GREEN_FG,
      });
    }
  }

  drawCheckboxLine(checked: boolean, text: string) {
    const lines = wrapPdfLines(text, this.regular, 8.4, CW - 18);
    const h = Math.max(13, lines.length * 11.4 + 2);
    this.ensureSpace(h);
    this.drawCheckbox(M + 2, this.y - 9.5, checked);
    lines.forEach((line, idx) => {
      this.page.drawText(line, {
        x: M + 15,
        y: this.y - 8.5 - idx * 11.4,
        size: 8.4,
        font: this.regular,
        color: TEXT_DARK,
      });
    });
    this.y -= h;
  }

  /** Renders bordered table cells with shaded headers/label columns matching the GMIU SOP style. */
  drawTable(
    colWidths: number[],
    rows: Array<{
      cells: Array<{
        text: string;
        bold?: boolean;
        shaded?: boolean;
        color?: ReturnType<typeof rgb>;
        checkboxes?: boolean[];
      }>;
      isHeader?: boolean;
    }>,
    fontSize = 8.1,
  ) {
    const padX = 5.5;
    const padY = 4.5;
    const lh = fontSize + 2.8;

    const headerRow = rows[0]?.isHeader ? rows[0] : null;

    const drawSingleRow = (row: (typeof rows)[number]) => {
      let maxLines = 1;
      const wrapped = row.cells.map((cell, cIdx) => {
        const w = colWidths[cIdx] - padX * 2;
        if (cell.checkboxes && cell.checkboxes.length > 0) return [];
        const f = row.isHeader || cell.bold ? this.bold : this.regular;
        const lines = wrapPdfLines(cell.text, f, fontSize, Math.max(18, w));
        if (lines.length > maxLines) maxLines = lines.length;
        return lines;
      });
      const rowH = Math.max(17, maxLines * lh + padY * 2);

      if (this.y - rowH < FOOTER_STOP) {
        this.newPage();
        if (headerRow && row !== headerRow) {
          drawSingleRow(headerRow);
        }
      }

      let curX = M;
      row.cells.forEach((cell, cIdx) => {
        const w = colWidths[cIdx];
        const fill = row.isHeader || cell.shaded ? SHADE : rgb(1, 1, 1);
        this.page.drawRectangle({
          x: curX,
          y: this.y - rowH,
          width: w,
          height: rowH,
          borderWidth: 0.6,
          borderColor: BORDER,
          color: fill,
        });

        if (cell.checkboxes && cell.checkboxes.length > 0) {
          const cbX = curX + (w - 8.5) / 2;
          const cbY = this.y - (rowH + 8.5) / 2;
          this.drawCheckbox(cbX, cbY, Boolean(cell.checkboxes[0]));
        } else {
          const f = row.isHeader || cell.bold ? this.bold : this.regular;
          const col = cell.color ?? (row.isHeader || cell.shaded ? NAVY : TEXT_DARK);
          wrapped[cIdx].forEach((line, lIdx) => {
            this.page.drawText(line, {
              x: curX + padX,
              y: this.y - padY - fontSize - lIdx * lh + 1,
              size: fontSize,
              font: f,
              color: col,
            });
          });
        }
        curX += w;
      });
      this.y -= rowH;
    };

    for (const r of rows) {
      drawSingleRow(r);
    }
    this.y -= 8;
  }

  stampAllFooters() {
    const pages = this.doc.getPages();
    const total = pages.length;
    pages.forEach((p, idx) => {
      p.drawLine({
        start: { x: M, y: 34 },
        end: { x: M + CW, y: 34 },
        thickness: 0.6,
        color: BORDER,
      });
      const leftText = `${this.sopCode}  |  Version 1.0  |  Based on PLM Session Plan - Software Engineering`;
      const rightText = `Page ${idx + 1} of ${total}`;
      p.drawText(leftText, {
        x: M,
        y: 22,
        size: 7.8,
        font: this.regular,
        color: TEXT_MUTED,
      });
      p.drawText(rightText, {
        x: A4_W - M - this.regular.widthOfTextAtSize(rightText, 7.8),
        y: 22,
        size: 7.8,
        font: this.regular,
        color: TEXT_MUTED,
      });
    });
  }
}

function drawPill(page: PDFPage, x: number, yTop: number, text: string, font: PDFFont, bg: ReturnType<typeof rgb>, fg: ReturnType<typeof rgb>): number {
  const clean = cleanPdfText(text);
  const w = font.widthOfTextAtSize(clean, 8.2) + 16;
  const h = 16;
  page.drawRectangle({ x, y: yTop - h, width: w, height: h, color: bg });
  page.drawText(clean, { x: x + 8, y: yTop - 11.2, size: 8.2, font, color: fg });
  return x + w + 6;
}

export async function renderOfficialSessionSopPdf(
  rich: RichSopData,
  state: SopPdfRuntimeState,
): Promise<Uint8Array> {
  const { template: tpl } = rich;
  const sop = new OfficialSopDoc(tpl.sopCode, tpl.sessionNumber, tpl.unitNumber);
  await sop.init();

  // Page 1 Eyebrow + Big Session Title + Status Badges
  sop.page.drawText(`SOP · SESSION ${String(tpl.sessionNumber).padStart(2, "0")} · UNIT ${tpl.unitNumber}`.replace(/·/g, "|"), {
    x: M,
    y: sop.y - 8,
    size: 8.2,
    font: sop.bold,
    color: TEXT_MUTED,
  });
  sop.y -= 16;

  const titleLines = wrapPdfLines(tpl.topic, sop.bold, 14.5, CW);
  for (const tl of titleLines) {
    sop.page.drawText(tl, { x: M, y: sop.y - 13, size: 14.5, font: sop.bold, color: TEXT_DARK });
    sop.y -= 18;
  }
  sop.y -= 3;

  const doneCount =
    tpl.preItems.filter((i) => state.preChecks[i.id]).length +
    tpl.procedureItems.filter((i) => state.procedureChecks[i.id]).length +
    tpl.postItems.filter((i) => state.postChecks[i.id]).length;
  const totalCount = tpl.preItems.length + tpl.procedureItems.length + tpl.postItems.length;

  const pills = [
    { text: tpl.sessionType, bg: GREEN_BG, fg: GREEN_FG },
    { text: tpl.coCode, bg: BLUE_BG, fg: NAVY },
    { text: "120 min (2 x 60)", bg: BLUE_BG, fg: NAVY },
  ];
  let px = M;
  for (const p of pills) {
    const pw = sop.bold.widthOfTextAtSize(cleanPdfText(p.text), 8.2) + 16;
    if (px > M && px + pw > M + CW) {
      px = M;
      sop.y -= 20;
    }
    px = drawPill(sop.page, px, sop.y, p.text, sop.bold, p.bg, p.fg);
  }
  sop.y -= 24;

  // 4-Column Master Metadata Table
  sop.drawTable([86, 173.6, 94, 165.7], [
    { cells: [{ text: "SOP No.", shaded: true }, { text: tpl.sopCode }, { text: "Version / Status", shaded: true }, { text: "1.0 / For use" }] },
    {
      cells: [
        { text: "Course", shaded: true },
        { text: "Software Engineering (BET1CE12303)" },
        { text: "Programme", shaded: true },
        { text: "B.Tech Semester-3 (Gyanmanjari Institute of Technology, GMIU)" },
      ],
    },
    {
      cells: [
        { text: "Course type", shaded: true },
        { text: "Professional Core Course" },
        { text: "Credits / Scheme", shaded: true },
        { text: "CI 4, T 0, P 2, C 5 | SEE 100 + CCE 50 = 150" },
      ],
    },
    {
      cells: [
        { text: "Activity", shaded: true },
        { text: tpl.activityName },
        { text: "Practicals mapped", shaded: true },
        { text: state.practicalsLabel },
      ],
    },
    {
      cells: [
        { text: "Plan date", shaded: true },
        { text: state.planDate || "" },
        { text: "Actual date", shaded: true },
        { text: state.actualDate || "" },
      ],
    },
    {
      cells: [
        { text: "Prepared by (Faculty)", shaded: true },
        { text: state.preparedBy || "" },
        { text: "Reviewed by (HOD)", shaded: true },
        { text: state.reviewedBy || "" },
      ],
    },
  ]);

  // 1. Purpose and scope
  sop.drawSectionHeader(1, "Purpose and scope");
  sop.drawPara(
    `This SOP sets out how Session ${tpl.sessionNumber} (${tpl.topic}) is prepared, delivered, assessed and recorded, so that any faculty member can run it to the same standard and the evidence is ready for audit. It applies to the faculty member taking Software Engineering (Unit ${tpl.unitNumber}), the lab assistant and all students of the batch. Session format: Practical Learning Methodology (PLM) - students learn by doing for most of the 2 hours.`,
  );
  sop.drawTable([112, CW - 112], [
    { cells: [{ text: "Previous session", shaded: true }, { text: tpl.previousSessionTopic }] },
    { cells: [{ text: "Next session", shaded: true }, { text: tpl.nextSessionTopic }] },
  ]);

  // 2. Learning outcomes
  sop.drawSectionHeader(2, "Learning outcomes");
  sop.drawPara("By the end of the session, every student will be able to:");
  sop.drawPara(`LO1. ${tpl.learningOutcome}.`, 8.4, sop.bold, TEXT_DARK, 12);
  sop.drawPara(`LO2. Predict, observe and explain key mechanisms: ${rich.poe.observeTitle}.`, 8.4, sop.regular, TEXT_DARK, 12);
  sop.drawPara(`LO3. Produce verifiable class output & practical artefact: ${tpl.studentOutput}.`, 8.4, sop.regular, TEXT_DARK, 12);
  sop.drawPara(`Practical outcome (from Session_Snapshot): ${tpl.activityName}: ${tpl.activityDescription}`, 8.4, sop.bold, TEXT_DARK, 12);
  sop.drawTable([112, CW - 112], [
    { cells: [{ text: tpl.coCode, shaded: true }, { text: rich.coDescription }] },
    { cells: [{ text: "Programme outcomes", shaded: true }, { text: tpl.poCodes }] },
    { cells: [{ text: "Skills developed", shaded: true }, { text: tpl.skills }] },
  ]);

  // 3. Session at a glance
  sop.drawSectionHeader(3, "Session at a glance");
  sop.drawTable([135, CW - 135], [
    { cells: [{ text: "Delivery mode", shaded: true }, { text: tpl.sessionType }] },
    { cells: [{ text: "Activity", shaded: true }, { text: `${tpl.activityName} - ${tpl.activityDescription}` }] },
    { cells: [{ text: "Method", shaded: true }, { text: rich.specialRunSheet?.method ?? "Interactive POE + Hands-on PLM Lab/Class" }] },
    { cells: [{ text: "Group size / set-up", shaded: true }, { text: rich.specialRunSheet?.groupSetup ?? "Teams of 3-4; projector/board + SE Portal access" }] },
    { cells: [{ text: "Booster of the day", shaded: true }, { text: tpl.booster || "(built into activity)" }] },
    { cells: [{ text: "Student output (evidence)", shaded: true }, { text: `${tpl.studentOutput}${state.participatedStudents > 0 || state.totalPhotos > 0 ? ` (Portal: ${state.participatedStudents}/${state.totalStudents} participated, ${state.totalPhotos} photos)` : ""}` }] },
    { cells: [{ text: "Resources required", shaded: true }, { text: rich.specialRunSheet?.facultyPrep ?? "Classroom board, projector, SE Portal, student sheets/PCs" }] },
    { cells: [{ text: "Student prep", shaded: true }, { text: rich.specialRunSheet?.studentPrep ?? "Bring notebook / laptop with SE Portal access" }] },
    { cells: [{ text: "Faculty remark (from SOP)", shaded: true }, { text: state.facultyRemark || rich.ehmDetail?.activity || "Track student participation & photo proofs cleanly." }] },
  ]);

  // 4. Roles and responsibilities
  sop.drawSectionHeader(4, "Roles and responsibilities");
  sop.drawTable([100, CW - 100], [
    { isHeader: true, cells: [{ text: "Role" }, { text: "Responsibilities in this session" }] },
    { cells: [{ text: "Faculty", bold: true }, { text: `${tpl.whatFacultyDoes} Keeps every time-box, asks questions regularly, runs exit ticket and records Actual Date and SOP Self-Check.` }] },
    { cells: [{ text: "Students", bold: true }, { text: `${tpl.whatStudentsDo} Submit POE evidence, upload classroom activity photos and complete practical output on SE Portal.` }] },
    { cells: [{ text: "Lab assistant", bold: true }, { text: "Prepares projector, lab PCs, network/portal check 15 minutes early and ensures backup print sheets are ready." }] },
    { cells: [{ text: "Peer tutors", bold: true }, { text: "Fast learners chosen by faculty to support struggling teams for 10 minutes during the hands-on block." }] },
  ]);

  // 5. Pre-session preparation (live ticked checkboxes!)
  sop.drawSectionHeader(5, "Pre-session preparation");
  const prePhases = Array.from(new Set(tpl.preItems.map((i) => i.phase)));
  for (const phase of prePhases) {
    sop.drawSubHeading(phase);
    for (const item of tpl.preItems.filter((i) => i.phase === phase)) {
      sop.drawCheckboxLine(Boolean(state.preChecks[item.id]), item.text);
    }
    sop.y -= 3;
  }

  // 6. Step-by-step procedure (120 minutes)
  sop.ensureSpace(210);
  sop.drawSectionHeader(6, "Step-by-step procedure (120 minutes)");
  const stepLabels = ["Hook", "Concept demo", "Guided practice", "Task brief and team set-up", "Hands-on activity", "Show and share", "Exit ticket and close"];
  const stepTimes = ["0-10 min", "10-35 min", "35-60 min", "60-70 min", "70-105 min", "105-115 min", "115-120 min"];
  const facultyStepText = [
    `Open with Hook: ${rich.poe.predictQuestion}`,
    `Teach core concepts cleanly. ${tpl.whatFacultyDoes} Pause for concept checks.`,
    `Walk through guided demo (${rich.poe.observeTitle}) & clarify misconceptions.`,
    `Brief activity "${tpl.activityName}". Form groups, assign roles & show rubric.`,
    `Guide teams (${tpl.booster || "active rotation"}); conduct midpoint check at min 85.`,
    `Invite 2-3 groups to present; highlight common errors & exam link.`,
    `Run exit ticket on portal & assign: ${tpl.homePracticeTask}`,
  ];
  const studentStepText = [
    rich.hour1Parts[0] ?? "Write prediction & compare with a partner (30 sec).",
    rich.hour1Parts[1] ?? "Note key points, answer pause questions & explain to partner.",
    rich.hour1Parts[2] ?? tpl.whatStudentsDo,
    rich.hour2Parts[0] ?? "Form groups, take roles and open starter workspace.",
    rich.hour2Parts[1] ?? tpl.activityDescription,
    rich.hour2Parts[2] ?? "Present output & one learning; peers give Glow and Grow.",
    rich.hour2Parts[3] ?? "Submit exit ticket individually & note homework.",
  ];
  const checksEvidence = [
    "At least 4 students respond cleanly",
    ">= 70% pause-point check accuracy",
    "Guided practice output verified",
    "Each group states deliverable clearly",
    `Output: ${tpl.studentOutput}`,
    "At least 2 groups presented",
    "Exit tickets >= 90% submitted",
  ];
  sop.drawTable([54, 72, 162, 134, CW - 422], [
    { isHeader: true, cells: [{ text: "Time" }, { text: "Step" }, { text: "Faculty does" }, { text: "Students do" }, { text: "Check / evidence" }] },
    ...tpl.procedureItems.map((item, idx) => {
      const done = Boolean(state.procedureChecks[item.id]);
      const anyChecked = Object.values(state.procedureChecks).some(Boolean);
      return {
        cells: [
          { text: stepTimes[idx] ?? item.phase, bold: true },
          { text: stepLabels[idx] ?? "Activity", bold: true },
          { text: facultyStepText[idx] ?? item.text },
          { text: studentStepText[idx] ?? tpl.whatStudentsDo },
          {
            text: anyChecked ? `${done ? "[DONE]" : "[MISSING]"} ${checksEvidence[idx] ?? ""}` : checksEvidence[idx] ?? "",
            bold: anyChecked,
            color: anyChecked ? (done ? GREEN_FG : ROSE_FG) : TEXT_DARK,
            shaded: false,
          },
        ],
      };
    }),
  ], 7.7);
  sop.drawPara("Hour 1 = hook, concept and guided practice; Hour 2 = activity, sharing and exit ticket. Keep at least 40 minutes of hands-on student work in total.", 8.1, sop.italic, TEXT_MUTED);
  if (state.missingNotes) {
    sop.drawPara(`Missing / Carry-Forward Notes: ${state.missingNotes}`, 8.3, sop.bold, ROSE_FG);
  }

  if (rich.specialRunSheet) {
    const rs = rich.specialRunSheet;
    sop.drawSubHeading("6A. Detailed activity run sheet (PLM_Special_Sessions)");
    sop.drawTable([125, CW - 125], [
      { cells: [{ text: "Step-by-step timing", shaded: true }, { text: rs.stepByStepTiming }] },
      { cells: [{ text: "Learning objective", shaded: true }, { text: rs.learningObjective }] },
      { cells: [{ text: "Deliverable / evidence", shaded: true }, { text: rs.deliverable }] },
      { cells: [{ text: "Quick assessment rubric", shaded: true }, { text: rs.quickRubric }] },
    ]);
  }

  // 7. Board plan
  sop.drawSectionHeader(7, "Board plan - key teaching points");
  sop.drawTable([26, CW - 26], rich.boardPoints.map((pt, i) => ({
    cells: [{ text: String(i + 1), shaded: true, bold: true }, { text: pt }],
  })));

  // 8. Guided-practice reference
  sop.ensureSpace(140);
  sop.drawSectionHeader(8, "Guided-practice / POE reference");
  sop.drawPara("Walk through this anchor model step by step during the guided-practice block.", 8.2, sop.italic, TEXT_MUTED);
  const codeLines = rich.liveReferenceCode.split("\n").flatMap((ln) => wrapPdfLines(ln || " ", sop.mono, 7.8, CW - 16));
  const boxH = codeLines.length * 10.8 + 12;
  sop.ensureSpace(boxH + 6);
  sop.page.drawRectangle({ x: M, y: sop.y - boxH, width: CW, height: boxH, color: CODE_BG, borderWidth: 0.7, borderColor: BORDER });
  codeLines.forEach((cl, i) => {
    sop.page.drawText(cl, { x: M + 8, y: sop.y - 12 - i * 10.8, size: 7.8, font: sop.mono, color: TEXT_DARK });
  });
  sop.y -= boxH + 8;

  // 9. Questioning plan with answer key
  sop.drawSectionHeader(9, "Questioning plan with answer key");
  sop.drawTable([102, 222, CW - 324], [
    { isHeader: true, cells: [{ text: "When" }, { text: "Question" }, { text: "Expected answer" }] },
    { cells: [{ text: "Pause point (Predict)", bold: true, shaded: true }, { text: rich.poe.predictQuestion }, { text: rich.poe.explainRule }] },
    { cells: [{ text: "Concept Check", bold: true, shaded: true }, { text: tpl.expectedQuestion }, { text: rich.poe.explainSummary }] },
    { cells: [{ text: "Exit Q1 - recall", bold: true, shaded: true }, { text: tpl.exitTicketQuestion }, { text: "Checked live on SE Portal" }] },
    { cells: [{ text: "Exit Q2 - reflect", bold: true, shaded: true }, { text: "What is still unclear to you today? (Muddiest Point)" }, { text: "Review top 3 muddiest points at start of next class" }] },
    { cells: [{ text: "Exam-style (Snapshot)", bold: true, shaded: true }, { text: rich.openBookQuestion }, { text: "Mark with Section 13 rubric" }] },
  ], 7.8);

  // 10. Common student mistakes
  sop.drawSectionHeader(10, "Common student mistakes and how to fix them");
  sop.drawTable([24, 240, CW - 264], [
    { isHeader: true, cells: [{ text: "#" }, { text: "Mistake you will see" }, { text: "How to correct it" }] },
    { cells: [{ text: "1", bold: true }, { text: "Confusing symptoms with root software engineering principles" }, { text: rich.poe.explainRule }] },
    { cells: [{ text: "2", bold: true }, { text: "Jumping straight to solution without completing Predict / analysis" }, { text: "Lock POE prediction first; review Portal Mistake Log" }] },
    { cells: [{ text: "3", bold: true }, { text: "Incomplete evidence or missing artefact verification" }, { text: `Verify deliverable (${tpl.studentOutput}) & photo proof before close` }] },
  ]);

  // 11. Differentiation & time management
  sop.drawSectionHeader(11, "Differentiation and time management");
  sop.drawTable([125, CW - 125], [
    { cells: [{ text: "If students struggle", shaded: true }, { text: tpl.ifStruggle }] },
    { cells: [{ text: "Peer tutor routine", shaded: true }, { text: "Pair each struggling student with a peer tutor for 10 minutes; faculty checks back." }] },
    { cells: [{ text: "Stretch task", shaded: true }, { text: `Complete open-book challenge: ${rich.openBookQuestion}` }] },
    { cells: [{ text: "If time is short", shaded: true }, { text: tpl.ifTimeShort }] },
    { cells: [{ text: "Never skip", shaded: true }, { text: "The hook/predict step, at least 35 minutes of hands-on activity, and the exit ticket." }] },
  ]);

  // 12. Contingency plan
  sop.drawSectionHeader(12, "Contingency plan");
  sop.drawTable([125, CW - 125], [
    { isHeader: true, cells: [{ text: "Situation" }, { text: "Action" }] },
    { cells: [{ text: "Session-specific backup", bold: true }, { text: rich.specialRunSheet?.backupPlan ?? tpl.ifTimeShort }] },
    { cells: [{ text: "Internet down", bold: true }, { text: "Run offline on board/paper sheets; students upload photos & exit ticket once back online." }] },
    { cells: [{ text: "Projector failure", bold: true }, { text: "Draw Section 7 Board Plan on whiteboard; demo in small groups from laptop." }] },
    { cells: [{ text: "Session shortened", bold: true }, { text: tpl.ifTimeShort }] },
  ]);

  // 13. Assessment and evidence
  sop.drawSectionHeader(13, "Assessment and evidence");
  sop.drawTable([135, CW - 135], [
    { cells: [{ text: "Student output", shaded: true }, { text: tpl.studentOutput }] },
    { cells: [{ text: "Rubric", shaded: true }, { text: rich.specialRunSheet?.quickRubric ?? "Concept accuracy (4), Hands-on output (4), Reflection & Portal proof (2)" }] },
    { cells: [{ text: "Expected real-life exam question", shaded: true }, { text: tpl.expectedQuestion }] },
    { cells: [{ text: "Open-book question (internet allowed)", shaded: true }, { text: rich.openBookQuestion }] },
    { cells: [{ text: "Creative homework", shaded: true }, { text: rich.creativeHomework }] },
  ]);
  sop.drawSubHeading("Viva / interview questions");
  sop.drawTable([26, 230, CW - 256], [
    { isHeader: true, cells: [{ text: "#" }, { text: "Question" }, { text: "Model answer" }] },
    ...rich.vivaQuestions.map((vq, idx) => ({
      cells: [{ text: String(idx + 1), bold: true }, { text: vq.question }, { text: vq.answer }],
    })),
  ]);

  // 14. Post-session procedure (live ticked checkboxes!)
  sop.drawSectionHeader(14, "Post-session procedure");
  const postPhases = Array.from(new Set(tpl.postItems.map((i) => i.phase)));
  for (const phase of postPhases) {
    sop.drawSubHeading(phase);
    for (const item of tpl.postItems.filter((i) => i.phase === phase)) {
      sop.drawCheckboxLine(Boolean(state.postChecks[item.id]), item.text);
    }
    sop.y -= 3;
  }

  // 15. Mapping to institutional targets
  sop.ensureSpace(95);
  sop.drawSectionHeader(15, "Mapping to institutional targets");
  sop.drawTable([78, 225, CW - 303], [
    { isHeader: true, cells: [{ text: "Tag" }, { text: "What it means" }, { text: "How this session delivers it" }] },
    ...(rich.institutionalRows.length > 0
      ? rich.institutionalRows.map((r) => ({
          cells: [{ text: r.tag, bold: true, shaded: true }, { text: r.meaning }, { text: r.delivery }],
        }))
      : [{ cells: [{ text: tpl.coCode, bold: true, shaded: true }, { text: rich.coDescription }, { text: tpl.activityName }] }]),
  ]);

  // 16. Teaching techniques used
  sop.ensureSpace(90);
  sop.drawSectionHeader(16, "Teaching techniques used (from the playbook)");
  sop.drawTable([115, 250, CW - 365], [
    { isHeader: true, cells: [{ text: "Technique" }, { text: "How to run it" }, { text: "Avoid" }] },
    ...rich.techniques.map((t) => ({
      cells: [{ text: `${t.name} (${t.time})`, bold: true, shaded: true }, { text: t.steps }, { text: t.mistake }],
    })),
  ]);

  // 17. Student resources
  sop.drawSectionHeader(17, "Student resources (share on the portal)");
  sop.drawTable([130, CW - 130], [
    {
      cells: [
        { text: "Free reference links", shaded: true },
        { text: rich.freeLinks.map((l) => `${l.label} (${l.url})`).join(" | ") },
      ],
    },
    { cells: [{ text: "Home practice", shaded: true }, { text: tpl.homePracticeTask }] },
  ]);
  sop.drawPara("Verify that every link still opens before sharing it each semester.", 8.1, sop.italic, TEXT_MUTED);

  // 18. Quality self-check (Class Observation Form) - exact 0 / 1 / 2 grid!
  sop.drawSectionHeader(18, "Quality self-check (Class Observation Form)");
  sop.drawPara("Score each item 0 (not done), 1 (partly) or 2 (done well) after the session. 16+ out of 20 = Excellent.", 8.2, sop.italic, TEXT_MUTED);

  const obsTotal = tpl.observationCriteria.reduce(
    (acc, c) => acc + (typeof state.observationScores[c.id] === "number" ? state.observationScores[c.id] : 0),
    0,
  );
  const hasAnyObs = Object.values(state.observationScores).some((v) => typeof v === "number");
  sop.drawTable([26, CW - 110, 28, 28, 28], [
    {
      isHeader: true,
      cells: [{ text: "#" }, { text: "Observation item" }, { text: "0" }, { text: "1" }, { text: "2" }],
    },
    ...tpl.observationCriteria.map((c, idx) => {
      const score = state.observationScores[c.id];
      const hasScore = typeof score === "number";
      return {
        cells: [
          { text: String(idx + 1), bold: true },
          { text: c.label },
          { text: "", checkboxes: [hasScore && score === 0] },
          { text: "", checkboxes: [hasScore && score === 1] },
          { text: "", checkboxes: [hasScore && score === 2] },
        ],
      };
    }),
  ]);
  // Merged footer bar for Total score (out of 20) directly flush under the observation rows
  sop.y += 8;
  sop.ensureSpace(24);
  sop.page.drawRectangle({
    x: M,
    y: sop.y - 20,
    width: CW - 84,
    height: 20,
    borderWidth: 0.6,
    borderColor: BORDER,
    color: SHADE,
  });
  sop.page.drawRectangle({
    x: M + CW - 84,
    y: sop.y - 20,
    width: 84,
    height: 20,
    borderWidth: 0.6,
    borderColor: BORDER,
    color: SHADE,
  });
  sop.page.drawText("Total score (out of 20)", {
    x: M + 32,
    y: sop.y - 13,
    size: 8.5,
    font: sop.bold,
    color: NAVY,
  });
  if (hasAnyObs) {
    const scoreTxt = `${obsTotal} / 20`;
    const sw = sop.bold.widthOfTextAtSize(scoreTxt, 8.8);
    sop.page.drawText(scoreTxt, {
      x: M + CW - 84 + (84 - sw) / 2,
      y: sop.y - 13,
      size: 8.8,
      font: sop.bold,
      color: NAVY,
    });
  }
  sop.y -= 28;

  // 19. Sign-off
  sop.drawSectionHeader(19, "Sign-off");
  sop.drawTable([145, 145, 130, CW - 420], [
    {
      isHeader: true,
      cells: [{ text: "" }, { text: "Name" }, { text: "Signature" }, { text: "Date" }],
    },
    {
      cells: [
        { text: "Session conducted by (Faculty)", bold: true, shaded: true },
        { text: state.preparedBy || "" },
        { text: state.signedOffAt ? "Signed Digitally" : "" },
        { text: state.signedOffAt ? new Date(state.signedOffAt).toLocaleDateString() : state.actualDate || "" },
      ],
    },
    {
      cells: [
        { text: "Reviewed by (HOD)", bold: true, shaded: true },
        { text: state.reviewedBy || "" },
        { text: "" },
        { text: "" },
      ],
    },
  ]);

  sop.stampAllFooters();
  return sop.doc.save();
}
