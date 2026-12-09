import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sessionId = req.nextUrl.searchParams.get("sessionId");
  const kind = req.nextUrl.searchParams.get("kind");

  if (!sessionId) {
    return NextResponse.json({ error: "sessionId required" }, { status: 400 });
  }

  const entries = await prisma.sharedActivityEntry.findMany({
    where: {
      sessionId,
      ...(kind ? { kind } : {}),
    },
    orderBy: [{ votes: "desc" }, { createdAt: "desc" }],
    take: 40,
    include: {
      student: { select: { name: true, rollNo: true } },
    },
  });

  return NextResponse.json({ entries });
}
