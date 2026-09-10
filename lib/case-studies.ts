import type { Locale } from "@/lib/i18n";
import type {
  CaseStudyTemplate,
  SummaryBlock,
} from "@/lib/case-study-template";
import { caseStudyEntries, sideProjectEntries } from "@/lib/projects";

export type Block = { label: string; body: string };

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
  tags: string[];
  link?: { label: string; href: string };
  lead: string;
  role: string[];
  timeline?: string;
  skills: string[];
  summary: SummaryBlock[];
  decisions: Block[];
  learnings?: Block[];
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
  const next = featuredSlugs[(index + 1) % featuredSlugs.length];
  return caseStudies[locale].find((cs) => cs.slug === next)!;
}
