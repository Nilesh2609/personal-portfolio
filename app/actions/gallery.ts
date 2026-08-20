"use server";

import { cookies } from "next/headers";
import { getConvexClient } from "@/lib/convex/client";
import { api } from "@/convex/_generated/api";
import {
  GALLERY_MESSAGE_MAX_LENGTH,
  GALLERY_NAME_MAX_LENGTH,
  GALLERY_RATE_LIMIT_COOKIE,
  GALLERY_RATE_LIMIT_WINDOW_MS,
} from "@/lib/constants";

export type SubmitMessageResult =
  | { status: "success" }
  | { status: "error"; message: string };

export async function submitMessage(
  formData: FormData
): Promise<SubmitMessageResult> {
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot.trim().length > 0) {
    return { status: "success" };
  }

  const cookieStore = await cookies();
  const lastSubmit = cookieStore.get(GALLERY_RATE_LIMIT_COOKIE)?.value;
  if (lastSubmit) {
    const elapsed = Date.now() - Number(lastSubmit);
    if (elapsed < GALLERY_RATE_LIMIT_WINDOW_MS) {
      return {
        status: "error",
        message: "You're posting a little fast — try again in a minute.",
      };
    }
  }

  const name = String(formData.get("name") ?? "")
    .trim()
    .slice(0, GALLERY_NAME_MAX_LENGTH);
  const message = String(formData.get("message") ?? "").trim();
  const mood = String(formData.get("mood") ?? "").trim().slice(0, 8);

  if (message.length === 0) {
    return { status: "error", message: "Message can't be empty." };
  }
  if (message.length > GALLERY_MESSAGE_MAX_LENGTH) {
    return {
      status: "error",
      message: `Keep it under ${GALLERY_MESSAGE_MAX_LENGTH} characters.`,
    };
  }

  const convex = getConvexClient();
  try {
    await convex.mutation(api.gallery.submitMessage, {
      name: name.length > 0 ? name : undefined,
      message,
      mood: mood.length > 0 ? mood : undefined,
    });
  } catch {
    return {
      status: "error",
      message: "Something went wrong — try again in a bit.",
    };
  }

  cookieStore.set(GALLERY_RATE_LIMIT_COOKIE, String(Date.now()), {
    maxAge: GALLERY_RATE_LIMIT_WINDOW_MS / 1000,
    httpOnly: true,
    sameSite: "lax",
  });

  return { status: "success" };
}
