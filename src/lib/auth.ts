import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { prisma } from "./prisma";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from "./session";

export class AuthError extends Error { constructor(public status: 401 | 403, msg: string) { super(msg); } }

const getCachedUserById = unstable_cache(
  async (id: string) =>
    prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, role: true, rollNo: true, isActive: true },
    }),
  ["session-user-by-id"],
  { revalidate: 60, tags: ["users"] },
);

/** Authoritative session: verifies our signed cookie + short-TTL cached user check (revalidated via tag "users"). */
export const getSessionUser = cache(async () => {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = await verifySession(token);
  if (!payload) return null;
  const user = await getCachedUserById(payload.sub);
  return user && user.isActive ? user : null;
});

/** Called from the sign-in server action: issues the signed session cookie. */
export async function startSession(userId: string, role: Role) {
  const token = await signSession({ sub: userId, role });
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function endSession() { cookies().delete(SESSION_COOKIE); }

/** For pages/layouts: redirects instead of throwing. */
export async function requirePageRole(role: Role) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== role) redirect(user.role === "FACULTY" ? "/faculty" : "/student");
  return user;
}

/** For server actions and route handlers: throws, never trusts the client. */
export async function requireRole(role: Role) {
  const user = await getSessionUser();
  if (!user) throw new AuthError(401, "Not signed in");
  if (user.role !== role) throw new AuthError(403, "Not allowed");
  return user;
}

/** Student-data isolation: students may only act on their own id; faculty may act on any. */
export function assertOwnerOrFaculty(actor: { id: string; role: Role }, ownerId: string) {
  if (actor.role !== "FACULTY" && actor.id !== ownerId) throw new AuthError(403, "Not allowed");
}
