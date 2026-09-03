import { google } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { generateText, type ModelMessage } from "ai";

const GEMINI_MODEL = "gemini-3.6-flash";
const GROQ_MODEL = "openai/gpt-oss-120b";
const TEMPERATURE = 0.4;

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
    });
    return text;
  } catch (err) {
    if (!isRateLimit(err)) throw err;
    const { text } = await generateText({
      model: groq(GROQ_MODEL),
      system,
      messages,
      temperature: TEMPERATURE,
    });
    return text;
  }
}
