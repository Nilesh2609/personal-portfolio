import type { BrushText, Locale } from "@/lib/i18n";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { caseStudyEntries } from "@/lib/projects";
import { placeholderTemplate } from "@/lib/projects/placeholder";

export type MediaRatio = "3/2" | "16/9" | "4/3" | "1/1";

export type Media = {
  kind: "image" | "video";
  ratio: MediaRatio;
  /** Fills the placeholder plate once the real art exists. */
  src?: string;
  alt?: string;
  caption?: string;
};

export type DetailRow = { label: string; value: string };
export type SummaryBlock = { label: string; name: string; body: string };
export type MetricBlock = { figure: string; label: string; caption: string };
export type LeadInBlock = { lead: string; body: string };
/** An insight can run past one paragraph; it sits in a column of its own. */
export type Insight = { lead: string; body: string | string[] };
/** A reflection carries a mark above it — one character, set in a wax seal. */
export type Reflection = {
  mark?: string;
  lead: string;
  body: string | string[];
};
export type DeepDive = {
  /** The piece of the design, named. */
  headline: string;
  /** What it buys the user — set lighter, beneath the name. */
  benefit: string;
  body: string | string[];
  media?: Media;
};
export type NextStep = {
  heading: string;
  emphasis?: string[];
  body: string;
  media?: Media;
};

/** Every section is optional — a case study renders only the ones it carries. */
export interface CaseStudyTemplate {
  slug: string;
  /** Names the opening plates in the contents, when the first plate's own label should stay on the page. */
  overviewLabel?: string;
  hero?: {
    headline: string;
    tags: string[];
    media?: Media;
    /** The thing itself, live — set under the tags. */
    link?: { label: string; href: string; mark: BrushText };
  };
  /** What the thing is: a name set beside the label, then a short description. */
  product?: { label: string; name: string; body: string };
  details?: { label: string; rows: DetailRow[] };
  summary?: SummaryBlock[];
  metrics?: { label?: string; items: MetricBlock[] };
  context?: {
    label: string;
    heading: string;
    /** Fragments of `heading` set in ink; the rest of the line drops to taupe. */
    emphasis?: string[];
    body: string[];
  };
  problem?: {
    label: string;
    heading: string;
    emphasis?: string[];
    body: string | string[];
    painPoints?: string[];
    /** Named problems, each with a line of reading — for when a bare list says too little. */
    items?: LeadInBlock[];
    /** A line that follows the pain points and sums them up. */
    after?: string;
    media?: Media;
  };
  goals?: {
    label: string;
    heading: string;
    emphasis?: string[];
    body?: string[];
    items: LeadInBlock[];
    media?: Media;
  };
  process?: {
    label: string;
    heading: string;
    emphasis?: string[];
    body?: string[];
    media?: Media[];
    insights: Insight[];
  };
  solution?: {
    label: string;
    heading: string;
    emphasis?: string[];
    body?: string[];
    media?: Media;
  };
  /** Supporting material, not the argument — only the case studies that need it carry one. */
  branding?: {
    label: string;
    heading: string;
    emphasis?: string[];
    media?: Media;
  };
  /** Each dive is stamped with its place in the run — 1/3, 2/3, 3/3. */
  deepDives?: { label: string; items: DeepDive[] };
  /** Screens that show the work without each needing its own argument. */
  gallery?: { label: string; items: Media[] };
  outcomes?: {
    label: string;
    heading: string;
    emphasis?: string[];
    body: string[];
  };
  reflections?: { label: string; items: Reflection[] };
  nextSteps?: { label: string; items: NextStep[] };
  closing?: { line: string; signOff: string };
}

/** The placeholder shows every section a case study can carry; the real ones follow. */
export const caseStudyTemplates: Record<Locale, CaseStudyTemplate[]> = {
  en: [placeholderTemplate, ...caseStudyEntries.en.map((entry) => entry.page)],
  de: [placeholderTemplate, ...caseStudyEntries.de.map((entry) => entry.page)],
};

export function getCaseStudyTemplate(
  locale: Locale,
  slug: string,
): CaseStudyTemplate | undefined {
  return caseStudyTemplates[locale].find((entry) => entry.slug === slug);
}

/** Static params for the template route. */
export const caseStudyTemplateSlugs = caseStudyTemplates[DEFAULT_LOCALE].map(
  (entry) => entry.slug,
);

export type ContentsEntry = { id: string; label: string };

/** Anchors, not copy — stable across locales so a shared link keeps working. */
export const SECTION_IDS = {
  overview: "overview",
  impact: "impact",
  context: "context",
  problem: "problem",
  goals: "goals",
  process: "process",
  solution: "solution",
  branding: "branding",
  deepDives: "deep-dives",
  gallery: "gallery",
  reflections: "reflections",
  nextSteps: "next-steps",
  idea: "idea",
  why: "why",
  steps: "how-it-works",
  decisions: "decisions",
  outcome: "outcome",
  takeaway: "takeaway",
} as const;

/**
 * The sections a case study actually carries, in reading order. Labels come
 * from the sections themselves, so the contents cannot drift from the page.
 * The opening cluster of plates is named after the first one it carries.
 */
export function getContents(page: CaseStudyTemplate): ContentsEntry[] {
  const opening =
    page.overviewLabel ??
    page.product?.label ??
    page.details?.label ??
    page.summary?.[0]?.label;

  const candidates: { id: string; label?: string }[] = [
    { id: SECTION_IDS.overview, label: opening },
    { id: SECTION_IDS.impact, label: page.metrics?.label },
    { id: SECTION_IDS.context, label: page.context?.label },
    { id: SECTION_IDS.problem, label: page.problem?.label },
    { id: SECTION_IDS.goals, label: page.goals?.label },
    { id: SECTION_IDS.process, label: page.process?.label },
    { id: SECTION_IDS.solution, label: page.solution?.label },
    { id: SECTION_IDS.branding, label: page.branding?.label },
    { id: SECTION_IDS.deepDives, label: page.deepDives?.label },
    { id: SECTION_IDS.gallery, label: page.gallery?.label },
    { id: SECTION_IDS.outcome, label: page.outcomes?.label },
    { id: SECTION_IDS.reflections, label: page.reflections?.label },
    { id: SECTION_IDS.nextSteps, label: page.nextSteps?.label },
  ];

  return candidates.flatMap(({ id, label }) => (label ? [{ id, label }] : []));
}
