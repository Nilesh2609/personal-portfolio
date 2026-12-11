import type { Locale, BrushText } from "@/lib/i18n";
import type {
  CaseStudyTemplate,
  DetailRow,
  Media,
  SummaryBlock,
} from "@/lib/case-study-template";
import { caseStudyEntries, sideProjectEntries } from "@/lib/projects";

export type Block = { label: string; body: string };
export type Passage = { heading: string; emphasis?: string[]; body: string[] };

/** A statement, then the numbered points that back it, then what it looks like. */
export type PointSection = {
  heading: string;
  emphasis?: string[];
  intro?: string;
  /** Named under the statement, parted by the same star as the card tags. */
  stack?: string[];
  points: Block[];
  media?: Media[];
  /** Runs the media one above the other at full width instead of two to a row. */
  stackMedia?: boolean;
};

/** What the work grid, the signposts and the page titles read from a project. */
export interface CaseStudy {
  slug: string;
  kind: "case" | "side";
  meta: string;
  title: string;
  oneLiner: string;
  highlight?: string;
  tags: string[];
  cover?: string;
  viewed: boolean;
}

/** A side project page: the case study spine cut down to what a solo build has. */
export interface SideProjectPage {
  headline: string;
  /** The meta row under the title, stamped the way the case studies stamp theirs. */
  tags?: string[];
  /** The lead image, shown between the title and the first section. */
  hero?: Media;
  link?: { label: string; href: string; mark: BrushText };
  /** The opening plate; a page that argues its case in sections carries none. */
  lead?: string;
  role?: string[];
  timeline?: string;
  skills?: string[];
  /** Build facts that belong beside role and stack, set in the same pattern. */
  details?: DetailRow[];
  summary?: SummaryBlock[];
  /** `note` closes the section with the stand-in-name line. */
  context?: Passage & { note?: boolean };
  design?: PointSection;
  build?: PointSection;
  predicted?: PointSection;
  idea?: Passage;
  why?: Passage;
  /** How it works, set in the same numbered cards as the decisions. */
  steps?: Block[];
  decisions?: Block[];
  outcome?: Passage;
  takeaway?: Passage;
}

export type CaseStudyEntry = { card: CaseStudy; page: CaseStudyTemplate };
export type SideProjectEntry = { card: CaseStudy; page: SideProjectPage };

export const caseStudySlugs = [
  "hotel-rennschuh",
  "leadflo",
  "tam-calculator",
  "nileshai",
  "partypop",
] as const;

/** The work grid on the home page — Partypop is reached from Experiments only. */
export const featuredSlugs = [
  "hotel-rennschuh",
  "leadflo",
  "tam-calculator",
  "nileshai",
] as const;

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [...caseStudyEntries.en, ...sideProjectEntries.en].map((e) => e.card),
  de: [...caseStudyEntries.de, ...sideProjectEntries.de].map((e) => e.card),
};

export function getCaseStudy(
  locale: Locale,
  slug: string,
): CaseStudy | undefined {
  return caseStudies[locale].find((cs) => cs.slug === slug);
}

export function getSideProject(
  locale: Locale,
  slug: string,
): SideProjectEntry | undefined {
  return sideProjectEntries[locale].find((entry) => entry.card.slug === slug);
}

/** The reading order onward. Partypop is not a target — it hands off to the first case study. */
export function getNextCaseStudy(locale: Locale, slug: string): CaseStudy {
  const index = featuredSlugs.indexOf(slug as (typeof featuredSlugs)[number]);
  // Pages off the grid skip Hotel Rennschuh: the hotel prototypes must not lead back to the real hotel.
  const next =
    featuredSlugs[index === -1 ? 1 : (index + 1) % featuredSlugs.length];
  return caseStudies[locale].find((cs) => cs.slug === next)!;
}
