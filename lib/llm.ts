import { google } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { generateText, type ModelMessage } from "ai";

const GEMINI_MODEL = "gemini-3.6-flash";
const GROQ_MODEL = "openai/gpt-oss-120b";
const TEMPERATURE = 0.4;

/**
 * The system prompt asks for a few sentences, but nothing enforced that — a
 * prompt could talk the model into a very long, very expensive answer. This is
 * the ceiling on what any single reply can cost.
 */
const MAX_OUTPUT_TOKENS = 500;

/**
 * Both of these models think before they answer, and the thinking is billed
 * against the same ceiling as the reply. Measured on gemini-3.6-flash: 379 of
 * 468 output tokens were reasoning and only 89 were text, so the visible answer
 * ran out of budget and stopped mid-sentence.
 *
 * Reading a knowledge base and summarising it is not work that needs a chain of
 * thought, so both providers are told to keep it to a minimum. This fixes the
 * truncation and cuts the bill at the same time.
 */
const GOOGLE_OPTIONS = { thinkingConfig: { thinkingLevel: "minimal" } };
const GROQ_OPTIONS = { reasoningEffort: "none" };

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY ?? "" });

function isRateLimit(err: unknown): boolean {
  if (typeof err !== "object" || err === null) return false;
  const rec = err as Record<string, unknown>;
  const response =
    typeof rec.response === "object" && rec.response !== null
      ? (rec.response as Record<string, unknown>)
      : undefined;
  const code = rec.statusCode ?? rec.status ?? rec.code ?? response?.status;
  return code === 429 || String(code) === "RESOURCE_EXHAUSTED";
}

/** Gemini, falling back to Groq when Gemini is rate limited. */
export async function generateReply(
  system: string,
  messages: ModelMessage[],
): Promise<string> {
  try {
    const { text } = await generateText({
      model: google(GEMINI_MODEL),
      system,
      messages,
      temperature: TEMPERATURE,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      providerOptions: { google: GOOGLE_OPTIONS },
    });
    return text;
  } catch (err) {
    if (!isRateLimit(err)) throw err;
    const { text } = await generateText({
      model: groq(GROQ_MODEL),
      system,
      messages,
      temperature: TEMPERATURE,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      providerOptions: { groq: GROQ_OPTIONS },
    });
    return text;
  }
}
