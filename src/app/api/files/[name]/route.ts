import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isVisibleToStudent } from "@/lib/queries";

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "materials");

export async function GET(_: Request, { params }: { params: { name: string } }) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });

  const safeName = path.basename(decodeURIComponent(params.name));
  if (!safeName) return new NextResponse("Invalid filename", { status: 400 });

  if (user.role !== "FACULTY") {
    const mat = await prisma.learningMaterial.findFirst({
      where: { storagePath: safeName },
      select: { publishState: true, publishAt: true },
    });
    if (mat && !isVisibleToStudent(mat.publishState, mat.publishAt)) {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }

  try {
    const fullPath = path.join(UPLOAD_DIR, safeName);
    const data = await fs.readFile(fullPath);
    const ext = path.extname(safeName).toLowerCase();
    const mime =
      ext === ".pdf"
        ? "application/pdf"
        : ext === ".ppt"
          ? "application/vnd.ms-powerpoint"
          : ext === ".pptx"
            ? "application/vnd.openxmlformats-officedocument.presentationml.presentation"
            : ext === ".docx"
              ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              : "application/octet-stream";

    const disposition = ext === ".pdf" ? "inline" : "attachment";

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Content-Disposition": `${disposition}; filename="${safeName}"`,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return new NextResponse("File not found", { status: 404 });
  }
}
