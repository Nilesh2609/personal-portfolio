import type { Locale } from "@/lib/i18n";
import type { CaseStudyEntry, SideProjectEntry } from "@/lib/case-studies";
import { entry as hotelRennschuhEn } from "@/lib/projects/hotel-rennschuh/en";
import { entry as hotelRennschuhDe } from "@/lib/projects/hotel-rennschuh/de";
import { entry as leadfloEn } from "@/lib/projects/leadflo/en";
import { entry as leadfloDe } from "@/lib/projects/leadflo/de";
import { entry as tamCalculatorEn } from "@/lib/projects/tam-calculator/en";
import { entry as tamCalculatorDe } from "@/lib/projects/tam-calculator/de";
import { entry as nileshaiEn } from "@/lib/projects/nileshai/en";
import { entry as nileshaiDe } from "@/lib/projects/nileshai/de";
import { entry as partypopEn } from "@/lib/projects/partypop/en";
import { entry as partypopDe } from "@/lib/projects/partypop/de";

/**
 * Each project is a folder with one file per language. Adding a project means
 * adding its folder and its two lines here — no layout code changes.
 */
export const caseStudyEntries: Record<Locale, CaseStudyEntry[]> = {
  en: [hotelRennschuhEn, leadfloEn, tamCalculatorEn],
  de: [hotelRennschuhDe, leadfloDe, tamCalculatorDe],
};

export const sideProjectEntries: Record<Locale, SideProjectEntry[]> = {
  en: [nileshaiEn, partypopEn],
  de: [nileshaiDe, partypopDe],
};
