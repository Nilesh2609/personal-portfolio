import { NextResponse } from "next/server";
import type { ModelMessage } from "ai";
import { loadKnowledgeBase } from "@/lib/knowledge";
import { generateReply } from "@/lib/llm";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n";

export const maxDuration = 60;

const MAX_QUESTION_CHARS = 800;
const MAX_HISTORY_TURNS = 12;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 8;

const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  de: "German",
};

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

function parseMessages(raw: unknown): ModelMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const turns = raw.slice(-MAX_HISTORY_TURNS);
  const messages: ModelMessage[] = [];

  for (const turn of turns) {
    if (typeof turn !== "object" || turn === null) return null;
    const { role, content } = turn as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || content.trim().length === 0) return null;
    messages.push({ role, content: content.slice(0, MAX_QUESTION_CHARS) });
  }

  return messages.at(-1)?.role === "user" ? messages : null;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const { messages: rawMessages, locale: rawLocale } = body as Record<
    string,
    unknown
  >;
  const messages = parseMessages(rawMessages);
  if (!messages) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const locale =
    typeof rawLocale === "string" && hasLocale(rawLocale)
      ? rawLocale
      : DEFAULT_LOCALE;

  const knowledge = await loadKnowledgeBase();
  const system = `You are the chatbot on Nilesh Suvarna's portfolio site, answering visitors on his behalf. Nilesh is a real person.

Rules:
- Answer only from the knowledge base below. Prefer it over general knowledge whenever you describe Nilesh.
- If something is not in the knowledge base, say plainly that you do not have that detail and point to the contact options listed there.
- Never invent employers, dates, metrics, credentials or links.
- Reply in ${LANGUAGE_NAMES[locale]}, regardless of the language of the question.
- Keep it short and concrete — a few sentences. No marketing voice.
- Write plain prose. The page renders text only, so no Markdown syntax.

## Knowledge base

${knowledge}`;

  const reply = await generateReply(system, messages);
  return NextResponse.json({ reply });
}
