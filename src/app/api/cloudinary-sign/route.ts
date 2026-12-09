import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { signCloudinaryUpload } from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    await requireRole("FACULTY");
    const body = (await req.json().catch(() => ({}))) as { sessionNumber?: number };
    const sNum = Number(body.sessionNumber) || 1;
    const folder = `se-portal/faculty-session-${sNum}`;
    const signed = signCloudinaryUpload(folder);
    if (!signed) {
      return NextResponse.json({ configured: false }, { status: 200 });
    }
    return NextResponse.json({ configured: true, ...signed }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unauthorized" },
      { status: 401 },
    );
  }
}
