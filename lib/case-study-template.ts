import type { Locale } from "@/lib/i18n";
import { DEFAULT_LOCALE } from "@/lib/i18n";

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
  /** The piece of the design, named. */
  headline: string;
  /** What it buys the user — set lighter, beneath the name. */
  benefit: string;
  body: string;
  media?: Media;
};
export type NextStep = { heading: string; body: string; media?: Media };

/** Every section is optional — a case study renders only the ones it carries. */
export interface CaseStudyTemplate {
  slug: string;
  hero?: { headline: string; chips: string[]; lead?: string; media?: Media };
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
    body: string;
    painPoints: string[];
  };
  goals?: {
    label: string;
    heading: string;
    emphasis?: string[];
    /** Short names for what success meant, set as chips. */
    pillars: string[];
  };
  process?: {
    label: string;
    heading: string;
    emphasis?: string[];
    media?: Media[];
    insights: LeadInBlock[];
  };
  solution?: {
    label: string;
    heading: string;
    emphasis?: string[];
    media?: Media;
  };
  /** Collapsed until asked for — branding is supporting material, not the argument. */
  branding?: {
    label: string;
    heading: string;
    emphasis?: string[];
    toggle: string;
    media?: Media;
  };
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
    lead: `${P} two sentences on what the thing is and who it is for.`,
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
    label: "Goals + north star",
    heading: `${P} large sub-heading framing what success meant`,
    pillars: [
      `${P} first goal`,
      `${P} second goal`,
      `${P} third goal`,
      `${P} fourth goal`,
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
        headline: `${P} feature name`,
        benefit: `${P} the benefit it delivers`,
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
        headline: `${P} feature name`,
        benefit: `${P} the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "video",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
        },
      },
      {
        label: "Design 3/3",
        headline: `${P} feature name`,
        benefit: `${P} the benefit it delivers`,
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
 * Lorem copy is not worth translating — every locale reads the same scaffold
 * until real content replaces it locale by locale. Structure is load-bearing
 * here: section counts and copy lengths match what the real page will carry,
 * so the layout being reviewed is the layout that ships.
 * The cover is the one real asset each page keeps.
 */
const loremCaseStudy = (slug: string, cover: string): CaseStudyTemplate => ({
  slug,
  hero: {
    headline: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do",
    chips: ["Lorem ipsum", "Dolor sit amet", "Consectetur", "Adipiscing"],
    lead: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    media: {
      kind: "image",
      ratio: "3/2",
      src: cover,
      alt: "Lorem ipsum dolor sit amet",
    },
  },
  details: {
    label: "Project details",
    rows: [
      { label: "Surface", value: "Lorem ipsum dolor sit amet" },
      { label: "Role", value: "Consectetur adipiscing elit, sed do eiusmod" },
      {
        label: "Team",
        value: "Tempor incididunt · ut labore · et dolore · magna aliqua",
      },
      {
        label: "Scope",
        value: "Ut enim · ad minim veniam · quis nostrud · exercitation",
      },
    ],
  },
  summary: [
    {
      label: "Problem",
      heading: "Lorem ipsum dolor sit amet consectetur",
      body: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    },
    {
      label: "Solution",
      heading: "Adipiscing elit sed do eiusmod tempor",
      body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
    },
    {
      label: "Result",
      heading: "Incididunt ut labore et dolore magna",
      body: "Qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
  ],
  metrics: {
    label: "Impact",
    items: [
      {
        figure: "00%",
        label: "Lorem ipsum dolor",
        caption: "Sit amet consectetur adipiscing elit sed do",
      },
      {
        figure: "> 00",
        label: "Eiusmod tempor incididunt",
        caption: "Ut labore et dolore magna aliqua",
      },
      {
        figure: "00%",
        label: "Quis nostrud exercitation",
        caption: "Ullamco laboris nisi ut aliquip ex ea commodo",
      },
    ],
  },
  context: {
    label: "Context",
    heading:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    emphasis: ["consectetur adipiscing elit", "ut labore et dolore"],
    body: [
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, sunt in culpa qui officia.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
    ],
  },
  problem: {
    label: "Problem",
    heading:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem, accusantium doloremque laudantium totam rem aperiam.",
    emphasis: ["unde omnis iste natus error", "totam rem aperiam"],
    body: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet consectetur.",
    painPoints: [
      "Lorem ipsum dolor sit amet consectetur adipiscing elit",
      "Sed do eiusmod tempor incididunt ut labore et dolore",
      "Ut enim ad minim veniam quis nostrud exercitation",
      "Duis aute irure dolor in reprehenderit in voluptate",
    ],
  },
  goals: {
    label: "Goals + north star",
    heading:
      "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur adipisci velit sed quia non numquam.",
    emphasis: ["qui dolorem ipsum", "consectetur adipisci velit"],
    pillars: [
      "Lorem ipsum",
      "Dolor sit amet",
      "Consectetur elit",
      "Sed do eiusmod",
    ],
  },
  process: {
    label: "Process & key insights",
    heading:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi.",
    emphasis: ["ad minima veniam", "exercitationem ullam", "ex ea commodi"],
    insights: [
      {
        lead: "Lorem ipsum dolor sit amet",
        body: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
      },
      {
        lead: "Quis nostrud exercitation ullamco",
        body: "laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse.",
      },
      {
        lead: "Excepteur sint occaecat cupidatat",
        body: "non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde omnis.",
      },
    ],
  },
  solution: {
    label: "Solution",
    heading:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.",
    emphasis: ["et iusto odio dignissimos", "voluptatum deleniti"],
    media: {
      kind: "image",
      ratio: "16/9",
      alt: "Lorem ipsum dolor sit amet consectetur",
    },
  },
  deepDives: {
    label: "Design deep-dives",
    items: [
      {
        label: "Design 1/3",
        headline: "Lorem ipsum dolor sit",
        benefit: "consectetur adipiscing elit sed do eiusmod",
        body: "Tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Lorem ipsum dolor sit amet",
          caption: "Consectetur adipiscing elit, sed do eiusmod tempor",
        },
      },
      {
        label: "Design 2/3",
        headline: "Amet consectetur adipiscing",
        benefit: "tempor incididunt ut labore et dolore magna",
        body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Sed do eiusmod tempor incididunt",
        },
      },
      {
        label: "Design 3/3",
        headline: "Elit sed do eiusmod",
        benefit: "quis nostrud exercitation ullamco laboris nisi",
        body: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem ipsum.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Ut labore et dolore magna aliqua",
        },
      },
    ],
  },
  reflections: {
    label: "Reflections",
    items: [
      {
        lead: "Lorem ipsum dolor sit amet",
        body: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        lead: "Ut enim ad minim veniam",
        body: "quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute.",
      },
      {
        lead: "Excepteur sint occaecat cupidatat",
        body: "non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis.",
      },
    ],
  },
  closing: {
    line: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    signOff: "Lorem · ipsum dolor",
  },
});

/** Every case study reads the same scaffold until real copy replaces it. */
const loremCaseStudies = [
  loremCaseStudy("hotel-rennschuh", "/cover-hotel-rennschuh.webp"),
  loremCaseStudy("leadflo", "/cover-leadflo.webp"),
  loremCaseStudy("tam-calculator", "/cover-tam-calculator.webp"),
];

export const caseStudyTemplates: Record<Locale, CaseStudyTemplate[]> = {
  en: [placeholderTemplate, ...loremCaseStudies],
  de: [placeholderTemplate, ...loremCaseStudies],
};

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
