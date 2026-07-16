import { cookies } from "next/headers";
import { prisma } from "./prisma";

const SESSION_COOKIE = "disco_uid";

export async function createUserSession(userId: string) {
  cookies().set(SESSION_COOKIE, userId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 an
  });
}

export function destroyUserSession() {
  cookies().delete(SESSION_COOKIE);
}

export async function getCurrentUser() {
  const uid = cookies().get(SESSION_COOKIE)?.value;
  if (!uid) return null;
  const user = await prisma.user.findUnique({ where: { id: uid } });
  return user;
}
