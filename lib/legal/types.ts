import type { BrushText } from "@/lib/i18n";

export type LegalSection = {
  heading: string;
  body?: string[];
  /** A recipient list: who gets something, and what they get. */
  rows?: { term: string; detail: string }[];
};

export type LegalPage = {
  title: BrushText;
  /** Plain-language summary, before any of the legal structure. */
  lead: string;
  sections: LegalSection[];
};
