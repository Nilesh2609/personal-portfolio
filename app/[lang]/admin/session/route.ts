import { NextResponse } from "next/server";
import { approve, remove } from "@/lib/postcard-store";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  isPassword,
  isSignedIn,
  sessionToken,
} from "../auth";

/**
 * Plain form posts rather than server actions: this is the one place that has
 * to set a cookie, and it keeps the whole admin working without JavaScript.
 */
const ADMIN = "/admin";

function back(request: Request, error?: string) {
  const url = new URL(ADMIN, new URL(request.url).origin);
  if (error) url.searchParams.set("e", error);
  return NextResponse.redirect(url, 303);
}

export async function POST(request: Request) {
  const form = await request.formData();
  const op = String(form.get("op") ?? "");

  if (op === "login") {
    const password = String(form.get("password") ?? "");
    if (!isPassword(password)) return back(request, "wrong");
    const res = back(request);
    res.cookies.set(SESSION_COOKIE, sessionToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    return res;
  }

  if (op === "logout") {
    const res = back(request);
    res.cookies.delete(SESSION_COOKIE);
    return res;
  }

  // Everything below changes data, so the session is checked every time.
  if (!(await isSignedIn())) return back(request, "wrong");

  const id = String(form.get("id") ?? "");
  if (!id) return back(request, "bad");

  try {
    if (op === "approve") await approve(id);
    else if (op === "delete") await remove(id);
    else return back(request, "bad");
  } catch {
    return back(request, "failed");
  }

  return back(request);
}
