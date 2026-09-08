import type { Locale } from "@/lib/i18n";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";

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
export type SummaryBlock = { label: string; heading: string; body: string };
export type MetricBlock = { figure: string; label: string; caption: string };
export type LeadInBlock = { lead: string; body: string };
export type DeepDive = {
  label: string;
  headline: string;
  body: string;
  media: Media;
};
export type NextStep = { heading: string; body: string; media?: Media };

/** Every section is optional — a case study renders only the ones it carries. */
export interface CaseStudyTemplate {
  slug: string;
  hero?: { headline: string; chips: string[]; media?: Media };
  details?: { label: string; rows: DetailRow[] };
  summary?: SummaryBlock[];
  metrics?: { label?: string; items: MetricBlock[] };
  context?: { label: string; heading: string; body: string[] };
  problem?: {
    label: string;
    heading: string;
    body: string;
    painPoints: string[];
  };
  goals?: { label: string; heading: string; items: LeadInBlock[] };
  process?: {
    label: string;
    heading: string;
    media?: Media[];
    insights: LeadInBlock[];
  };
  solution?: { label: string; heading: string; media?: Media };
  /** Collapsed until asked for — branding is supporting material, not the argument. */
  branding?: { label: string; heading: string; toggle: string; media?: Media };
  deepDives?: { label: string; items: DeepDive[] };
  reflections?: { label: string; items: LeadInBlock[] };
  nextSteps?: { label: string; items: NextStep[] };
  closing?: { line: string; signOff: string };
}

const P = "Placeholder:";

export const placeholderTemplate: CaseStudyTemplate = {
  slug: "placeholder",
  hero: {
    headline: `${P} outcome-driven headline about the project`,
    chips: [
      `${P} project type`,
      `${P} discipline`,
      `${P} duration`,
      `${P} status`,
    ],
    media: { kind: "image", ratio: "3/2", alt: `${P} hero image` },
  },
  details: {
    label: "Project details",
    rows: [
      { label: "Surface", value: `${P} platform or medium` },
      { label: "Role", value: `${P} what you were responsible for` },
      { label: "Team", value: `${P} who you worked alongside` },
      { label: "Scope", value: `${P} what the engagement covered` },
    ],
  },
  summary: [
    {
      label: "Problem",
      heading: `${P} bold sub-heading`,
      body: `${P} one-sentence problem statement, with a second sentence naming who it hurt and how often.`,
    },
    {
      label: "Solution",
      heading: `${P} bold sub-heading`,
      body: `${P} one-sentence solution statement, with a second sentence on the mechanism that made it work.`,
    },
    {
      label: "Result",
      heading: `${P} bold sub-heading`,
      body: `${P} one-sentence result statement, with a second sentence putting the number in context.`,
    },
  ],
  metrics: {
    label: "Impact",
    items: [
      {
        figure: "00%",
        label: `${P} short metric label`,
        caption: `${P} how this was measured`,
      },
      {
        figure: "0.0x",
        label: `${P} short metric label`,
        caption: `${P} how this was measured`,
      },
      {
        figure: "000",
        label: `${P} short metric label`,
        caption: `${P} how this was measured`,
      },
    ],
  },
  context: {
    label: "Context",
    heading: `${P} large sub-heading setting the scene`,
    body: [
      `${P} first context paragraph — the organisation, the market, and the state of the product when the work started.`,
      `${P} second context paragraph — the constraints in play, and why this problem landed on your desk when it did.`,
    ],
  },
  problem: {
    label: "Problem",
    heading: `${P} large sub-heading naming the core problem`,
    body: `${P} body paragraph unpacking the problem — what users were trying to do, where it broke down, and what it cost the business.`,
    painPoints: [
      `${P} first pain point`,
      `${P} second pain point`,
      `${P} third pain point`,
      `${P} fourth pain point`,
    ],
  },
  goals: {
    label: "Goals",
    heading: `${P} large sub-heading framing what success meant`,
    items: [
      { lead: `${P} first goal`, body: `${P} a sentence on what it required.` },
      {
        lead: `${P} second goal`,
        body: `${P} a sentence on what it required.`,
      },
      { lead: `${P} third goal`, body: `${P} a sentence on what it required.` },
      {
        lead: `${P} fourth goal`,
        body: `${P} a sentence on what it required.`,
      },
    ],
  },
  process: {
    label: "Process & key insights",
    heading: `${P} large sub-heading describing the research approach`,
    media: [
      { kind: "image", ratio: "4/3", alt: `${P} research artefact` },
      { kind: "image", ratio: "4/3", alt: `${P} research artefact` },
    ],
    insights: [
      {
        lead: `${P} first insight`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
      {
        lead: `${P} second insight`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
      {
        lead: `${P} third insight`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
    ],
  },
  solution: {
    label: "Solution",
    heading: `${P} large statement sub-heading summarising the solution in one line`,
    media: { kind: "image", ratio: "16/9", alt: `${P} solution overview` },
  },
  branding: {
    label: "Branding",
    heading: `${P} sub-heading on the visual identity`,
    toggle: "Branding",
    media: { kind: "image", ratio: "3/2", alt: `${P} brand sheet` },
  },
  deepDives: {
    label: "Design deep-dives",
    items: [
      {
        label: "Design 1/3",
        headline: `${P} feature name and the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "image",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
          caption: `${P} optional caption line under the media`,
        },
      },
      {
        label: "Design 2/3",
        headline: `${P} feature name and the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "video",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
        },
      },
      {
        label: "Design 3/3",
        headline: `${P} feature name and the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "image",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
          caption: `${P} optional caption line under the media`,
        },
      },
    ],
  },
  reflections: {
    label: "Reflections",
    items: [
      {
        lead: `${P} first reflection`,
        body: `${P} one or two sentences on what you would keep doing, and why.`,
      },
      {
        lead: `${P} second reflection`,
        body: `${P} one or two sentences on what you got wrong, and what it taught you.`,
      },
      {
        lead: `${P} third reflection`,
        body: `${P} one or two sentences on what surprised you about the work.`,
      },
    ],
  },
  nextSteps: {
    label: "What I'd do next",
    items: [
      {
        heading: `${P} first next step`,
        body: `${P} a short paragraph on what you would build or test next and what it would prove.`,
        media: { kind: "image", ratio: "4/3", alt: `${P} concept sketch` },
      },
      {
        heading: `${P} second next step`,
        body: `${P} a short paragraph on what you would build or test next and what it would prove.`,
        media: { kind: "image", ratio: "4/3", alt: `${P} concept sketch` },
      },
    ],
  },
  closing: {
    line: `${P} a short closing line about what the project means to you.`,
    signOff: `${P} sign-off`,
  },
};

/**
 * Placeholder copy is not worth translating — every locale reads the same
 * scaffold until real content replaces it locale by locale.
 */
export const caseStudyTemplates = Object.fromEntries(
  LOCALES.map((locale) => [locale, [placeholderTemplate]]),
) as Record<Locale, CaseStudyTemplate[]>;

export function getCaseStudyTemplate(
  locale: Locale,
  slug: string,
): CaseStudyTemplate | undefined {
  return caseStudyTemplates[locale].find((entry) => entry.slug === slug);
}

/** Static params for the template route — kept out of the work grid until filled in. */
export const caseStudyTemplateSlugs = caseStudyTemplates[DEFAULT_LOCALE].map(
  (entry) => entry.slug,
);
