import type { CaseStudyTemplate } from "@/lib/case-study-template";

const P = "Placeholder:";

/**
 * Every section a case study can carry, filled with notes on what goes where.
 * Copy from here when starting a case study. Deliberately not exported into
 * `caseStudyTemplates` — routing it would publish `/work/placeholder`.
 */
export const placeholderTemplate: CaseStudyTemplate = {
  slug: "placeholder",
  hero: {
    headline: `${P} outcome-driven headline about the project`,
    tags: [
      `${P} project type`,
      `${P} discipline`,
      `${P} duration`,
      `${P} status`,
    ],
    media: { kind: "image", ratio: "3/2", alt: `${P} hero image` },
  },
  product: {
    label: "Product",
    name: `${P} product name`,
    body: `${P} two or three sentences on what the thing is, who it is for, and what it lets them do.`,
  },
  details: {
    label: "Details",
    rows: [
      { label: "surface", value: `${P} platform or medium` },
      { label: "role", value: `${P} what you were responsible for` },
      { label: "team members", value: `${P} who you worked alongside` },
      { label: "scope", value: `${P} what the engagement covered` },
    ],
  },
  summary: [
    {
      label: "Problem",
      name: `${P} two-word name for it`,
      body: `${P} one-sentence problem statement, with a second sentence naming who it hurt and how often.`,
    },
    {
      label: "Solution",
      name: `${P} two-word name for it`,
      body: `${P} one-sentence solution statement, with a second sentence on the mechanism that made it work.`,
    },
    {
      label: "Result",
      name: `${P} two-word name for it`,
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
    media: { kind: "image", ratio: "16/9", alt: `${P} the problem, drawn` },
  },
  goals: {
    label: "Goals + north star",
    heading: `${P} large sub-heading framing what success meant`,
    items: [
      {
        lead: `${P} first goal`,
        body: `${P} a sentence on what it required and what it would unlock.`,
      },
      {
        lead: `${P} second goal`,
        body: `${P} a sentence on what it required and what it would unlock.`,
      },
      {
        lead: `${P} third goal`,
        body: `${P} a sentence on what it required and what it would unlock.`,
      },
      {
        lead: `${P} fourth goal`,
        body: `${P} a sentence on what it required and what it would unlock.`,
      },
    ],
    media: { kind: "image", ratio: "16/9", alt: `${P} before and after` },
  },
  process: {
    label: "Process + key insights",
    heading: `${P} large sub-heading describing the research approach`,
    media: [
      { kind: "image", ratio: "4/3", alt: `${P} research artefact` },
      { kind: "image", ratio: "4/3", alt: `${P} research artefact` },
    ],
    insights: [
      {
        lead: `${P} key insight 1 — its name`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
      {
        lead: `${P} key insight 2 — its name`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
      {
        lead: `${P} key insight 3 — its name`,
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
    heading: `${P} a line or two on where the identity came from and what it means`,
    emphasis: ["where the identity came from"],
    media: { kind: "image", ratio: "16/9", alt: `${P} brand sheet` },
  },
  deepDives: {
    label: "Design deep-dives",
    items: [
      {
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
        mark: "1",
        lead: `${P} first reflection`,
        body: `${P} one or two sentences on what you would keep doing, and why.`,
      },
      {
        mark: "2",
        lead: `${P} second reflection`,
        body: `${P} one or two sentences on what you got wrong, and what it taught you.`,
      },
      {
        mark: "3",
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
        emphasis: ["next step"],
        body: `${P} a short paragraph on what you would build or test next and what it would prove.`,
        media: { kind: "image", ratio: "16/9", alt: `${P} concept sketch` },
      },
      {
        heading: `${P} second next step`,
        emphasis: ["next step"],
        body: `${P} a short paragraph on what you would build or test next and what it would prove.`,
        media: { kind: "image", ratio: "16/9", alt: `${P} concept sketch` },
      },
    ],
  },
  closing: {
    line: `${P} a short closing line about what the project means to you.`,
    signOff: `${P} sign-off`,
  },
};
