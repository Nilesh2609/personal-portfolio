import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "pc_admin";
export const SESSION_MAX_AGE = 60 * 60 * 12;

/** The route only exists when a password has been set for it. */
export function adminPassword() {
  return process.env.ADMIN_PASSWORD || null;
}

/** Derived from the password plus a server secret, so it is not the password. */
export function sessionToken() {
  const salt = process.env.POSTCARD_ADMIN_SECRET ?? "";
  return createHash("sha256")
    .update(`${adminPassword() ?? ""}:${salt}`)
    .digest("hex");
}

function matches(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function isPassword(candidate: string) {
  const password = adminPassword();
  return Boolean(password) && matches(candidate, password!);
}

export async function isSignedIn() {
  if (!adminPassword()) return false;
  const jar = await cookies();
  const value = jar.get(SESSION_COOKIE)?.value;
  return Boolean(value) && matches(value!, sessionToken());
}
