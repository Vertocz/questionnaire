import { cookies } from "next/headers";
import crypto from "crypto";

const ADMIN_COOKIE = "disco_admin";

function expectedToken() {
  const secret = process.env.ADMIN_PASSWORD || "changeme";
  return crypto.createHash("sha256").update(secret).digest("hex");
}

export function checkAdminPassword(password: string) {
  return password === (process.env.ADMIN_PASSWORD || "changeme");
}

export function createAdminSession() {
  cookies().set(ADMIN_COOKIE, expectedToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12, // 12h
  });
}

export function destroyAdminSession() {
  cookies().delete(ADMIN_COOKIE);
}

export function isAdmin() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  return !!token && token === expectedToken();
}
