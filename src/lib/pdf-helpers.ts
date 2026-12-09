import { PDFDocument, PDFPage, PDFFont, rgb, StandardFonts } from "pdf-lib";

export const A4_WIDTH = 595.28;
export const A4_HEIGHT = 841.89;
export const MARGIN = 36;
export const CONTENT_WIDTH = A4_WIDTH - MARGIN * 2;

/** Normalize UTF-8 text to WinAnsi-safe ASCII/Latin-1 for pdf-lib StandardFonts. */
export function cleanPdfText(input: string | null | undefined): string {
  if (!input) return "";
  return input
    .replace(/→/g, "->")
    .replace(/←/g, "<-")
    .replace(/×/g, "x")
    .replace(/–|—/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•|·/g, "|")
    .replace(/✓|✔/g, "[OK]")
    .replace(/✗|✘/g, "[X]")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function wrapPdfLines(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number,
): string[] {
  const safe = cleanPdfText(text);
  if (!safe) return [""];
  const words = safe.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
        // Hard break very long token
        let slice = "";
        for (const ch of word) {
          if (font.widthOfTextAtSize(slice + ch, fontSize) <= maxWidth) {
            slice += ch;
          } else {
            if (slice) lines.push(slice);
            slice = ch;
          }
        }
        current = slice;
      } else {
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

export class PdfWriter {
  doc: PDFDocument;
  page!: PDFPage;
  y!: number;
  regular!: PDFFont;
  bold!: PDFFont;
  footerLabel: string;
  pageNum = 0;

  constructor(doc: PDFDocument, footerLabel: string) {
    this.doc = doc;
    this.footerLabel = cleanPdfText(footerLabel);
  }

  async init() {
    this.regular = await this.doc.embedFont(StandardFonts.Helvetica);
    this.bold = await this.doc.embedFont(StandardFonts.HelveticaBold);
    this.newPage();
  }

  newPage() {
    this.page = this.doc.addPage([A4_WIDTH, A4_HEIGHT]);
    this.pageNum += 1;
    this.y = A4_HEIGHT - MARGIN;
    // Footer stamp
    this.page.drawText(`${this.footerLabel}   |   Page ${this.pageNum}`, {
      x: MARGIN,
      y: 18,
      size: 8,
      font: this.regular,
      color: rgb(0.45, 0.48, 0.54),
    });
  }

  ensureSpace(neededHeight: number) {
    if (this.y - neededHeight < MARGIN + 18) {
      this.newPage();
    }
  }

  drawBanner(title: string, subtitle: string, badge: string) {
    const cleanBadge = cleanPdfText(badge);
    const bw = cleanBadge ? Math.max(84, this.bold.widthOfTextAtSize(cleanBadge, 9.2) + 18) : 0;
    const textMaxW = CONTENT_WIDTH - 24 - (bw > 0 ? bw + 14 : 0);

    const titleLines = wrapPdfLines(title, this.bold, 12, textMaxW);
    const subLines = wrapPdfLines(subtitle, this.regular, 8.2, textMaxW);
    const h = Math.max(58, titleLines.length * 15 + subLines.length * 11 + 22);

    this.ensureSpace(h + 8);
    this.page.drawRectangle({
      x: MARGIN,
      y: this.y - h,
      width: CONTENT_WIDTH,
      height: h,
      color: rgb(0.14, 0.18, 0.36),
    });

    let curY = this.y - 20;
    for (const line of titleLines) {
      this.page.drawText(line, {
        x: MARGIN + 12,
        y: curY,
        size: 12,
        font: this.bold,
        color: rgb(1, 1, 1),
      });
      curY -= 15;
    }
    curY -= 2;
    for (const line of subLines) {
      this.page.drawText(line, {
        x: MARGIN + 12,
        y: curY,
        size: 8.2,
        font: this.regular,
        color: rgb(0.84, 0.88, 0.98),
      });
      curY -= 11;
    }

    if (cleanBadge) {
      const boxH = 24;
      const boxY = this.y - h / 2 - boxH / 2;
      this.page.drawRectangle({
        x: MARGIN + CONTENT_WIDTH - bw - 10,
        y: boxY,
        width: bw,
        height: boxH,
        color: rgb(0.95, 0.96, 1),
      });
      const tw = this.bold.widthOfTextAtSize(cleanBadge, 9.2);
      this.page.drawText(cleanBadge, {
        x: MARGIN + CONTENT_WIDTH - bw - 10 + (bw - tw) / 2,
        y: boxY + 8.5,
        size: 9.2,
        font: this.bold,
        color: rgb(0.14, 0.18, 0.36),
      });
    }
    this.y -= h + 10;
  }

  drawSectionHeader(title: string) {
    this.ensureSpace(28);
    this.page.drawRectangle({
      x: MARGIN,
      y: this.y - 18,
      width: CONTENT_WIDTH,
      height: 18,
      color: rgb(0.91, 0.93, 0.98),
    });
    this.page.drawRectangle({
      x: MARGIN,
      y: this.y - 18,
      width: 4,
      height: 18,
      color: rgb(0.24, 0.31, 0.72),
    });
    this.page.drawText(cleanPdfText(title), {
      x: MARGIN + 10,
      y: this.y - 12.5,
      size: 9.5,
      font: this.bold,
      color: rgb(0.12, 0.16, 0.3),
    });
    this.y -= 24;
  }

  drawKeyValueGrid(pairs: Array<[string, string]>, cols = 2) {
    const colW = CONTENT_WIDTH / cols;
    const lineH = 11.5;
    for (let i = 0; i < pairs.length; i += cols) {
      const rowPairs = pairs.slice(i, i + cols);
      let maxLines = 1;
      const wrapped = rowPairs.map(([k, v]) => {
        const lines = wrapPdfLines(`${k}: ${v}`, this.regular, 8.5, colW - 14);
        if (lines.length > maxLines) maxLines = lines.length;
        return { k, v, lines };
      });
      const rowH = maxLines * lineH + 8;
      this.ensureSpace(rowH + 2);
      wrapped.forEach((cell, cIdx) => {
        const x = MARGIN + cIdx * colW;
        this.page.drawRectangle({
          x,
          y: this.y - rowH,
          width: colW,
          height: rowH,
          borderWidth: 0.6,
          borderColor: rgb(0.82, 0.84, 0.9),
          color: rgb(0.99, 0.99, 1),
        });
        cell.lines.forEach((line, lIdx) => {
          this.page.drawText(line, {
            x: x + 6,
            y: this.y - 11 - lIdx * lineH,
            size: 8.5,
            font: lIdx === 0 ? this.bold : this.regular,
            color: rgb(0.15, 0.18, 0.25),
          });
        });
      });
      this.y -= rowH;
    }
    this.y -= 8;
  }

  drawParagraph(label: string, body: string) {
    const lines = wrapPdfLines(body, this.regular, 8.5, CONTENT_WIDTH - 12);
    const h = (label ? 12 : 0) + lines.length * 11 + 6;
    this.ensureSpace(h);
    if (label) {
      this.page.drawText(cleanPdfText(label), {
        x: MARGIN + 4,
        y: this.y - 9,
        size: 8.5,
        font: this.bold,
        color: rgb(0.2, 0.25, 0.42),
      });
      this.y -= 12;
    }
    for (const line of lines) {
      this.page.drawText(line, {
        x: MARGIN + 4,
        y: this.y - 9,
        size: 8.5,
        font: this.regular,
        color: rgb(0.18, 0.2, 0.26),
      });
      this.y -= 11;
    }
    this.y -= 5;
  }

  drawChecklistRow(checked: boolean, phase: string, text: string) {
    const phaseW = 108;
    const textW = CONTENT_WIDTH - phaseW - 34;
    const lines = wrapPdfLines(text, this.regular, 8.2, textW);
    const rowH = Math.max(18, lines.length * 10.5 + 7);
    this.ensureSpace(rowH + 2);

    this.page.drawRectangle({
      x: MARGIN,
      y: this.y - rowH,
      width: CONTENT_WIDTH,
      height: rowH,
      borderWidth: 0.5,
      borderColor: rgb(0.84, 0.86, 0.91),
      color: checked ? rgb(0.95, 0.99, 0.96) : rgb(1, 0.97, 0.97),
    });

    // Drawn checkbox square
    const boxX = MARGIN + 7;
    const boxY = this.y - 13;
    this.page.drawRectangle({
      x: boxX,
      y: boxY,
      width: 9,
      height: 9,
      borderWidth: 1,
      borderColor: checked ? rgb(0.08, 0.5, 0.28) : rgb(0.55, 0.25, 0.25),
      color: checked ? rgb(0.1, 0.62, 0.35) : rgb(1, 1, 1),
    });
    if (checked) {
      this.page.drawText("X", {
        x: boxX + 2.2,
        y: boxY + 1.8,
        size: 7.5,
        font: this.bold,
        color: rgb(1, 1, 1),
      });
    }

    const phaseLines = wrapPdfLines(phase, this.bold, 7.8, phaseW - 6);
    phaseLines.slice(0, 2).forEach((pl, idx) => {
      this.page.drawText(pl, {
        x: MARGIN + 22,
        y: this.y - 11 - idx * 9.5,
        size: 7.8,
        font: this.bold,
        color: checked ? rgb(0.08, 0.42, 0.24) : rgb(0.65, 0.16, 0.18),
      });
    });

    lines.forEach((l, idx) => {
      this.page.drawText(l, {
        x: MARGIN + 24 + phaseW,
        y: this.y - 11 - idx * 10.5,
        size: 8.2,
        font: this.regular,
        color: rgb(0.15, 0.18, 0.24),
      });
    });

    this.y -= rowH;
  }
}
