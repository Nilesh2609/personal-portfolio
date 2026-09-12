import { VISITED_WORK_KEY } from "@/lib/constants";

/** Case study slugs this browser has opened. Empty whenever storage can't be read. */
export function visitedWork(): string[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(VISITED_WORK_KEY) ?? "[]",
    );
    return Array.isArray(stored)
      ? stored.filter((slug): slug is string => typeof slug === "string")
      : [];
  } catch {
    return [];
  }
}

export function rememberVisit(slug: string) {
  try {
    const visited = visitedWork();
    if (visited.includes(slug)) return;
    localStorage.setItem(VISITED_WORK_KEY, JSON.stringify([...visited, slug]));
  } catch {
    // Storage is off or full: the card keeps its first-visit label.
  }
}
