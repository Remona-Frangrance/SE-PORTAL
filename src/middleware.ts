import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// Coarse gate. Fine-grained authorization is enforced again on the server (lib/auth.ts).
export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const needsAuth = path.startsWith("/faculty") || path.startsWith("/student") || path.startsWith("/activity");
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  if (!session && needsAuth) return NextResponse.redirect(new URL("/login", req.url));
  if (session && path.startsWith("/faculty") && session.role !== "FACULTY") return NextResponse.redirect(new URL("/student", req.url));
  if (session && path.startsWith("/student") && session.role !== "STUDENT") return NextResponse.redirect(new URL("/faculty", req.url));
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
