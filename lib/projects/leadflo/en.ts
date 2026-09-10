import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "leadflo",
    kind: "case",
    meta: "In-house product",
    title: "LeadFlo",
    oneLiner:
      "I unified five sales tools into one workspace, so BDRs set up campaigns up to 35% faster.",
    highlight: "up to 35% faster",
    tags: ["Sales workflow", "Design system", "Shipped"],
    cover: "/cover-leadflo.webp",
    viewed: false,
  },
  page: {
    slug: "leadflo",
    hero: {
      headline:
        "Helping sales teams launch campaigns without waiting on analysts",
      tags: ["0 to 1 Product Design", "Design Systems", "7 months", "Shipped"],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-leadflo.webp",
        alt: "LeadFlo's unified sales workspace",
      },
    },
    product: {
      label: "Product",
      name: "LeadFlo",
      body: "A unified workspace for business development teams. By bringing targeting, enrichment, campaign execution and reporting into one flow, LeadFlo helps BDRs launch campaigns faster and explain results without relying on analysts.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "surface", value: "Web-based B2B SaaS workspace" },
        { label: "role", value: "UI/UX Designer (lead, ~80% contribution)" },
        {
          label: "team members",
          value:
            "Product directors ∙ PM ∙ delivery manager ∙ engineers ∙ data analyst ∙ QA",
        },
        {
          label: "scope",
          value: "UX ∙ IA & product architecture ∙ design system ∙ handoff",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Tool-Hopping",
        body: "BDRs juggled five disconnected tools just to launch one campaign, causing duplicate records, inconsistent metrics and constant context-switching. Analysts became the bottleneck for every report.",
      },
      {
        label: "Solution",
        name: "One Shared Workspace",
        body: "I led the end-to-end redesign that unified those tools into one workspace on a shared object model, from targeting through to reporting.",
      },
      {
        label: "Result",
        name: "Faster, Self-Serve Teams",
        body: "In a 3-month pilot, BDRs set up campaigns up to 35% faster and analyst-dependent report requests dropped by around 30%. A 100+ component design system now keeps new work consistent.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "35%",
          label: "Faster Campaign Setup",
          caption: "Up to 35%, measured over a 3-month pilot",
        },
        {
          figure: "30%",
          label: "Fewer Analyst Requests",
          caption: "Analyst-dependent report requests, down around 30%",
        },
        {
          figure: "5→1",
          label: "Tools Consolidated",
          caption: "From targeting to reporting in one workspace",
        },
      ],
    },
    context: {
      label: "Context",
      heading:
        "Nexsales is a B2B demand-generation and data company serving global enterprise and SaaS clients.",
      emphasis: ["demand-generation", "global enterprise and SaaS clients"],
      body: [
        "and how do they do that? Their business development reps pull lead lists, enrich and validate them, run campaigns and report back to clients on what worked.",
        "Before LeadFlo, every one of those steps lived in a different tool. I led the redesign of that ecosystem into a single workspace over seven months.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "BDRs were losing hours every week to tool-hopping. Five tools stood between them and one campaign.",
      emphasis: ["losing hours every week", "one campaign"],
      body: "To launch and report on a single campaign, a BDR had to move through every tool in turn. This is what they were dealing with,",
      painPoints: [
        "Pulling lead lists from Goldmine",
        "Enriching and validating them in RightLeads",
        "Setting up campaigns in a separate execution tool",
        "Pinging analysts for every custom report",
      ],
    },
    goals: {
      label: "Goals + north star",
      heading:
        "To design one workspace that takes a campaign from targeting to reporting, so BDRs can launch faster and explain results on their own.",
      emphasis: ["one workspace", "on their own"],
      items: [
        {
          lead: "Unify Tools",
          body: "Bring Goldmine, RightLeads, execution and reporting into one cohesive flow.",
        },
        {
          lead: "Launch Faster",
          body: "Cut the time and context-switching it takes to set up a campaign.",
        },
        {
          lead: "Self-Serve Reporting",
          body: "Let teams answer client questions without queuing behind an analyst.",
        },
        {
          lead: "Scale Future Work",
          body: "Build a design system that speeds up everything that comes after, instead of slowing it down.",
        },
      ],
    },
    process: {
      label: "Process + key insights",
      heading:
        "I ran 1:1s with every module owner and shadowed BDRs and analysts in live sessions to map the full campaign workflow.",
      emphasis: ["1:1s with every module owner", "shadowed BDRs and analysts"],
      insights: [
        {
          lead: "Key Insight 1: Five Tools, One Job",
          body: "every campaign passed through five disconnected tools, which created duplicate records and metrics that never quite matched.",
        },
        {
          lead: "Key Insight 2: The Analyst Queue",
          body: "report requests had to go through analysts, so answering even a simple client question meant waiting on one.",
        },
        {
          lead: "Key Insight 3: Friction Hides in Practice",
          body: "watching real BDRs at work showed where the friction actually was, which wasn't always where stakeholders assumed.",
        },
      ],
    },
    solution: {
      label: "Solution",
      heading:
        "LeadFlo, a unified sales workspace built on a shared object model that takes BDRs from targeting to reporting without leaving one flow.",
      emphasis: ["shared object model", "without leaving one flow"],
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "The Shared Object Model",
          benefit: "connecting leads, accounts, campaigns and results",
          body: "Before touching a screen, I got clear on how leads, accounts, campaigns and results connect. That shared model let five tools become one workspace, and it cut the data mismatches that came from each tool keeping its own version of the truth.",
        },
        {
          headline: "Template-First Reporting",
          benefit: "answering client questions without an analyst",
          body: "Reports start from templates, with “explain this” nudges that walk BDRs through what a number means. Together they increased self-serve reporting and cut the ad-hoc “can you pull this?” requests that used to land on analysts.",
        },
        {
          headline: "The Design System",
          benefit: "keeping every new feature consistent",
          body: "I built a 100+ component design system so the interface could mask back-end complexity without ornamental noise. It now supports faster feature shipping across Goldmine and RightLeads.",
        },
      ],
    },
    reflections: {
      label: "Reflections",
      items: [
        {
          mark: "1",
          lead: "Start with the Basics",
          body: "Getting clear on how leads, accounts, campaigns and results connect mattered more than changing the visuals.",
        },
        {
          mark: "2",
          lead: "Design with Real Users",
          body: "Shadowing BDRs and analysts and testing template-first reports drove adoption more than stakeholder assumptions did.",
        },
        {
          mark: "3",
          lead: "Improve in Small Steps",
          body: "Running a pilot and tracking setup time and tool-switching let us adjust the flows on evidence instead of guessing.",
        },
      ],
    },
    closing: {
      line: "LeadFlo's BDRs launched their campaigns without waiting on an analyst ever after.",
      signOff: "fin.",
    },
  },
};
