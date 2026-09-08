import {
  RATE_LIMITED,
  hashIp,
  isConfigured,
  submit,
} from "@/lib/postcard-store";
import {
  MAX_CITY,
  MAX_MESSAGE,
  MAX_NAME,
  MAX_SIGNATURE,
  PAPER_IDS,
  isSignaturePath,
} from "@/lib/postcards";
import type { PaperId } from "@/lib/postcards";

/** Refuse anything oversized before it is even parsed. */
const MAX_BODY_BYTES = 8000;

function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0].trim() || req.headers.get("x-real-ip");
  return ip || "unknown";
}

function str(value: unknown) {
  return typeof value === "string" ? value.trim() : null;
}

export async function POST(req: Request) {
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return Response.json({ error: "too-large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad-json" }, { status: 400 });
  }
  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "bad-body" }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const city = str(raw.city);
  const name = str(raw.name) ?? "";
  const message = str(raw.message) ?? "";
  const signature = str(raw.signature) ?? "";
  const paper = str(raw.paper);

  if (!city) {
    return Response.json({ error: "city-required" }, { status: 400 });
  }
  if (
    city.length > MAX_CITY ||
    name.length > MAX_NAME ||
    message.length > MAX_MESSAGE ||
    signature.length > MAX_SIGNATURE
  ) {
    return Response.json({ error: "too-long" }, { status: 400 });
  }
  if (!isSignaturePath(signature)) {
    return Response.json({ error: "bad-signature" }, { status: 400 });
  }
  if (!paper || !PAPER_IDS.includes(paper as PaperId)) {
    return Response.json({ error: "bad-paper" }, { status: 400 });
  }
  // Checked last, so a malformed request is still told what was wrong.
  if (!isConfigured()) {
    return Response.json({ error: "unconfigured" }, { status: 503 });
  }

  try {
    await submit({
      city,
      name,
      message,
      signature,
      paper: paper as PaperId,
      ipHash: hashIp(clientIp(req)),
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "";
    if (reason.includes(RATE_LIMITED)) {
      return Response.json({ error: RATE_LIMITED }, { status: 429 });
    }
    return Response.json({ error: "rejected" }, { status: 400 });
  }

  return Response.json({ ok: true }, { status: 201 });
}
