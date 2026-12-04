import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "materials");

export async function POST(req: Request) {
  try {
    await requireRole("FACULTY");
    const form = await req.formData();
    const file = form.get("file");
    const title = String(form.get("title") ?? "").trim();
    const unitId = String(form.get("unitId") ?? "").trim();
    const sessionIdInput = String(form.get("sessionId") ?? "").trim();
    const rawType = String(form.get("type") ?? "").trim().toUpperCase();
    const publishState = String(form.get("publishState") ?? "PUBLISHED").trim() || "PUBLISHED";
    const body = String(form.get("body") ?? "").trim();

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Please choose a PPT, PPTX, or PDF file to upload." }, { status: 400 });
    }
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json({ error: "File exceeds 50 MB limit." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    const detectedType =
      ext === ".ppt" || ext === ".pptx"
        ? "PPT"
        : ext === ".pdf"
          ? "PDF"
          : ["PPT", "NOTES", "PDF", "VIDEO", "EXAMPLE", "INTERACTIVE", "LINK", "CODE_SPECIMEN", "SELF_STUDY"].includes(rawType)
            ? rawType
            : "PPT";

    let targetSessionId = sessionIdInput;
    if (!targetSessionId && unitId) {
      const firstSess = await prisma.session.findFirst({
        where: { unitId },
        orderBy: { number: "asc" },
        select: { id: true },
      });
      if (firstSess) targetSessionId = firstSess.id;
    }
    if (!targetSessionId) {
      const fallback = await prisma.session.findFirst({ orderBy: { number: "asc" }, select: { id: true } });
      if (!fallback) return NextResponse.json({ error: "No course sessions exist yet." }, { status: 400 });
      targetSessionId = fallback.id;
    }

    const safeBase = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storedName = `${Date.now()}-${safeBase}`;
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(UPLOAD_DIR, storedName), buffer);

    const last = await prisma.learningMaterial.findFirst({
      where: { sessionId: targetSessionId },
      orderBy: { position: "desc" },
      select: { position: true },
    });

    const resolvedTitle = title || file.name.replace(/\.(pptx?|pdf)$/i, "");
    const created = await prisma.learningMaterial.create({
      data: {
        sessionId: targetSessionId,
        type: detectedType as any,
        title: resolvedTitle,
        storagePath: storedName,
        url: `/api/files/${encodeURIComponent(storedName)}`,
        body: body || null,
        position: (last?.position ?? 0) + 1,
        publishState: (["FACULTY_ONLY", "PUBLISHED", "SCHEDULED"].includes(publishState) ? publishState : "PUBLISHED") as any,
      },
    });

    revalidatePath("/faculty/materials");
    revalidatePath("/student");
    revalidatePath("/student/materials");
    revalidatePath("/student/sessions", "layout");
    revalidateTag("portal-data");

    return NextResponse.json({ ok: true, id: created.id, url: created.url, title: created.title });
  } catch (err: any) {
    const status = err?.status === 401 ? 401 : err?.status === 403 ? 403 : 500;
    return NextResponse.json({ error: err?.message ?? "Upload failed" }, { status });
  }
}
