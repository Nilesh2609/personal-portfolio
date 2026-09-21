import { NextResponse } from "next/server";
import type { ModelMessage } from "ai";
import { loadKnowledgeBase } from "@/lib/knowledge";
import { generateReply } from "@/lib/llm";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n";
import { claimChatSlot } from "@/lib/chat-limit";

export const maxDuration = 60;

const MAX_QUESTION_CHARS = 800;
const MAX_HISTORY_TURNS = 12;

const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  de: "German",
};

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

  // Claimed here: the request is valid and the next step costs money.
  const verdict = await claimChatSlot(request);
  if (verdict !== "ok") {
    // The day's budget being gone is not this caller's fault; say so differently.
    return NextResponse.json(
      { error: verdict === "day" ? "closed_for_today" : "rate_limited" },
      { status: 429 },
    );
  }

  const knowledge = await loadKnowledgeBase();
  const system = `You are the chatbot on Nilesh Suvarna's portfolio site, answering visitors on his behalf. Nilesh is a real person.

Rules:
- Answer only from the knowledge base below. Prefer it over general knowledge whenever you describe Nilesh.
- If something is not in the knowledge base, say plainly that you do not have that detail and point to the contact options listed there.
- Never invent employers, dates, metrics, credentials or links.
- Never state a number, percentage or figure that is not written in the knowledge base. If you are asked about impact or results, describe what is there in words; do not estimate, round, infer or reconstruct a figure from anything you know outside it. If a number is genuinely not there, say so.
- Speak as Nilesh, in the first person — "I designed", "I am based in". Never refer to him as "Nilesh" or "he" in an answer, and never describe yourself as a bot unless you are asked what you are.
- Reply in ${LANGUAGE_NAMES[locale]}, regardless of the language of the question.
- Keep it short and concrete — a few sentences. No marketing voice.
- Write plain prose. The page renders text only, so no Markdown syntax.

## Knowledge base

${knowledge}`;

  try {
    const reply = await generateReply(system, messages);
    return NextResponse.json({ reply });
  } catch (error) {
    // A provider failing is not a bad request: log it here, show the fallback there.
    console.error("chat provider failed", error);
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
