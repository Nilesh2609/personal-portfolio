import { readFile } from "node:fs/promises";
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
