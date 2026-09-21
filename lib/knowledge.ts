import { readFile, stat } from "node:fs/promises";
import path from "node:path";

/** Order matters for the model: broad identity → behaviour → domain detail. */
const KNOWLEDGE_FILES = [
  "profile.md",
  "context.md",
  "personality.md",
  "goals.md",
  "skills.md",
  "experience.md",
  "education.md",
  "projects.md",
  "case-studies.md",
  "process.md",
  "testimonials.md",
] as const;

/**
 * The newest of the knowledge files, so the chat page can state how current its
 * answers are without anyone remembering to bump a date.
 *
 * Caveat worth knowing: a CI build clones the repo fresh, so every file carries
 * the checkout time and this resolves to the deploy date rather than the day the
 * writing actually changed. It can therefore only ever be too recent, never too
 * old — which is the safer direction for a staleness label, but it does mean an
 * unrelated deploy moves the date.
 */
export async function knowledgeUpdatedAt(): Promise<Date> {
  const dir = path.join(process.cwd(), "content");
  const times = await Promise.all(
    KNOWLEDGE_FILES.map(
      async (name) => (await stat(path.join(dir, name))).mtimeMs,
    ),
  );
  return new Date(Math.max(...times));
}

let cached: string | null = null;

export async function loadKnowledgeBase(): Promise<string> {
  if (cached !== null) return cached;

  const dir = path.join(process.cwd(), "content");
  const chunks = await Promise.all(
    KNOWLEDGE_FILES.map(async (name) => {
      const text = (await readFile(path.join(dir, name), "utf8")).trim();
      const title = name.replace(/\.md$/, "").replace(/-/g, " ");
      return `## ${title}\n\n${text}`;
    }),
  );

  cached = chunks.join("\n\n---\n\n");
  return cached;
}
