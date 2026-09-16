import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "leadflo",
    kind: "case",
    meta: "In-house product",
    title: "LeadFlo",
    oneLiner:
      "I designed LeadFlo, a single workspace where BDRs take a campaign from targeting to reporting in one place.",
    tags: ["Digitalization", "Design system", "Hand-off"],
    cover: "/cover-leadflo.webp",
    viewed: false,
  },
  page: {
    slug: "leadflo",
    overviewLabel: "Overview",
    hero: {
      headline:
        "Accelerating BDR workflows to deliver faster marketing campaigns",
      tags: ["7 months", "0 to 1 Product Design", "Design Systems", "Shipped"],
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
      body: "A unified campaign workspace designed to accelerate business development workflows. By bringing targeting, enrichment, campaign execution, and reporting into one connected flow, LeadFlo helps BDRs move from planning to results with less friction.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Surface", value: "Web-based B2B SaaS workspace" },
        { label: "Role", value: "Product Designer" },
        {
          label: "Team",
          value:
            "Product directors ∙ Delivery Manager ∙ Engineers ∙ Data Analyst ∙ QA",
        },
        {
          label: "Scope",
          value:
            "UX ∙ UI ∙ Product architecture ∙ Design system ∙ Handoff",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Digital Chaos",
        body: "Before LeadFlo, BDRs had to move between 5+ disconnected legacy tools, causing high cognitive load that created a bottleneck just to launch a single campaign.",
      },
      {
        label: "Solution",
        name: "One shared workspace.",
        body: "I led the rebuild of the ecosystem around a shared object model, connecting leads, accounts, campaigns, and results in one flow. The goal was to make the complexity of the legacy system feel simpler for our teams using it.",
      },
      {
        label: "Result",
        name: "Better foundation",
        body: "The redesigned workspace brings targeting, enrichment, campaign execution, and reporting into one unified flow. The 100+ component design system creates a consistent foundation for future product development.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "5 → 1",
          label: "Tools consolidated",
          caption: "From targeting to reporting in one workspace.",
        },
        {
          figure: "100+",
          label: "Design system components",
          caption: "A reusable foundation for consistent product development.",
        },
        {
          figure: "4 → 1",
          label: "Connected flow",
          caption:
            "Targeting, enrichment, campaign execution, and reporting brought into one flow, designed to reduce tool-switching and cognitive load.",
        },
      ],
    },
    context: {
      label: "Context",
      heading:
        "Nexsales is a B2B demand-generation and data company focused on helping businesses reach the right audiences.",
      emphasis: ["demand-generation", "the right audiences"],
      body: [
        "Its business development reps pull lead lists, enrich and validate them, run campaigns, and report back to clients on what worked.",
        "Before LeadFlo, these activities were spread across legacy tools and offline work, creating a fragmented environment. Over seven months, I led the redesign of that ecosystem into a single workspace.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "BDRs were losing hours every week to tool-hopping.",
      emphasis: ["losing hours every week"],
      body: [
        "Five tools stood between them and one campaign. To launch and report on a single campaign, a BDR had to:",
      ],
      painPoints: [
        "Pull lead lists from Goldmine.",
        "Enrich and validate them.",
        "Set up campaigns in a separate execution tool.",
        "Ping analysts for custom reports.",
      ],
      after:
        "This created duplicate records, inconsistent metrics, and a workflow where even simple client questions could become analyst requests.",
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The five tools BDRs moved between",
      },
    },
    goals: {
      label: "Goals + North Star",
      heading: "One tool, from targeting to reporting.",
      emphasis: ["from targeting to reporting"],
      body: [
        "The goal was to design one workspace that helps BDRs launch faster and explain results on their own.",
      ],
      items: [
        {
          lead: "Unify tools",
          body: "Bring targeting, enrichment, execution, and reporting into one cohesive flow.",
        },
        {
          lead: "Launch faster",
          body: "Reduce the time and context-switching involved in setting up a campaign.",
        },
        {
          lead: "Scale future work",
          body: "Build a design system that makes future features easier to design and ship.",
        },
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The goals and north star mapped out",
      },
    },
    process: {
      label: "Process + Key Insights",
      heading:
        "I ran 1:1s with every module owner and shadowed BDRs in live sessions to map the full campaign workflow.",
      emphasis: ["1:1s with every module owner", "shadowed BDRs"],
      body: ["Three insights shaped the redesign."],
      insights: [
        {
          lead: "Key Insight 1: Five tools, one job.",
          body: "Every campaign passed through five disconnected tools, creating duplicate records and metrics that didn't always match.",
        },
        {
          lead: "Key Insight 2: The BDR queue.",
          body: "Report requests had to pass through BDRs from different modules, so answering even a simple client question could mean waiting on someone else.",
        },
        {
          lead: "Key Insight 3: Friction hides in practice.",
          body: "Watching real BDRs at work showed where the workflow slowed down — often in places that weren't obvious from stakeholder conversations alone.",
        },
      ],
    },
    solution: {
      label: "Solution",
      heading: "LeadFlo connects the campaign into one flow.",
      emphasis: ["one flow"],
      body: [
        "The redesigned workspace brings targeting, enrichment, campaign execution, and reporting together through a shared object model.",
        "Instead of asking users to understand how the underlying tools connect, LeadFlo keeps the workflow connected for them.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The unified LeadFlo workspace",
      },
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "A Unified Tool",
          benefit: "Connecting leads, accounts, campaigns, and results.",
          body: [
            "Before touching a screen, I got clear on how the core objects connected.",
            "That became the foundation for the workspace, allowing five tools to work as one system and reducing the data mismatches that came from each tool keeping its own version of the truth.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "The shared object model",
          },
        },
        {
          headline: "The Design System",
          benefit: "Keeping every new feature consistent.",
          body: [
            "I built a 100+ component design system to give the workspace a consistent foundation.",
            "The system helps mask back-end complexity without ornamental noise, while making future features faster to design and ship across Goldmine and RightLeads.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "The design system",
          },
        },
      ],
    },
    reflections: {
      label: "Reflections",
      items: [
        {
          mark: "1",
          lead: "Start with the basics.",
          body: [
            "Getting clear on how leads, accounts, campaigns and results connect mattered more than changing the visuals.",
            "A clear product made the rest of the design decisions easier.",
          ],
        },
        {
          mark: "2",
          lead: "Design with real users.",
          body: [
            "Shadowing BDRs showed where the workflow actually broke down.",
            "Testing reporting helped turn those observations into something people could use.",
          ],
        },
        {
          mark: "3",
          lead: "Improve in small steps.",
          body: [
            "Tracking each step gave me a way to adjust the flows based on evidence instead of assumptions.",
          ],
        },
      ],
    },
  },
};
