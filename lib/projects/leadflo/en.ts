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
        "Accelerating BDR workflows through a unified campaign workspace",
      tags: [
        "7 months",
        "0 to 1",
        "Product Design",
        "Design Systems",
        "Shipped",
      ],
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
      body: "A campaign workspace I designed for BDRs to take a campaign from targeting to reporting without moving between disconnected tools.",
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
          value: "UX ∙ UI ∙ Product architecture ∙ Design system ∙ Handoff",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Five tools, one campaign.",
        body: "BDRs were switching between disconnected tools to find leads, enrich data, launch campaigns, and report results. The fragmented workflow made even simple tasks harder to complete.",
      },
      {
        label: "Solution",
        name: "One workspace, connected by design.",
        body: "I led the redesign around a shared object model, bringing leads, accounts, campaigns, and results into one connected workspace.",
      },
      {
        label: "Result",
        name: "A clearer foundation for campaign work.",
        body: "The redesigned workspace connects the campaign lifecycle in one place, supported by a 100+ component design system built for consistency and future product development.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "5 → 1",
          label: "Tools consolidated",
          caption:
            "Targeting, enrichment, campaign execution, and reporting brought into one workspace.",
        },
        {
          figure: "100+",
          label: "Design system components",
          caption:
            "A reusable foundation for consistent product development across the workspace.",
        },
        {
          figure: "4 → 1",
          label: "Connected workflow",
          caption:
            "The campaign lifecycle brought together to reduce tool-switching and make the work easier to follow.",
        },
      ],
    },
    context: {
      label: "Context",
      heading: "Nexsales helps businesses reach the right audiences.",
      emphasis: ["the right audiences"],
      body: [
        "Nexsales is a B2B demand-generation and data company. Its business development reps work across lead generation, data enrichment, campaign execution, and reporting to help clients reach and understand their audiences.",
        "Before LeadFlo, these activities were spread across legacy tools and offline processes. Each tool handled part of the work, but the campaign itself had no single place to live.",
        "Over seven months, I led the redesign of this ecosystem into a connected workspace.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "BDRs were losing time to tool-hopping.",
      emphasis: ["losing time"],
      body: [
        "A single campaign could involve five different tools.",
        "BDRs had to pull lead lists from Goldmine, enrich and validate them, set up campaigns in a separate execution tool, and rely on analysts for custom reports.",
        "The problem wasn’t just the number of tools. It was the work between them.",
        "Records were duplicated. Metrics did not always match. And answering a simple client question could mean waiting for someone from another module.",
        "The workflow made BDRs manage the system instead of focusing on the campaign.",
      ],
    },
    goals: {
      label: "Goals + North Star",
      heading: "One tool, from targeting to reporting.",
      emphasis: ["from targeting to reporting"],
      body: [
        "The goal was to design a workspace that helped BDRs move through the campaign lifecycle with less switching and more independence.",
      ],
      items: [
        {
          lead: "Unify the workflow",
          body: "Bring targeting, enrichment, campaign execution, and reporting into one connected experience.",
        },
        {
          lead: "Launch with less friction",
          body: "Reduce the time and context-switching involved in setting up a campaign.",
        },
        {
          lead: "Build for what comes next",
          body: "Create a design system and product foundation that could support future features without starting from scratch.",
        },
      ],
    },
    process: {
      label: "Process + Key Insights",
      heading: "I mapped the campaign workflow from the people who used it.",
      emphasis: ["the people who used it"],
      body: [
        "I ran 1:1s with module owners and shadowed BDRs during live sessions to understand how campaigns moved through the existing ecosystem.",
        "The research helped me see where the workflow broke down — and where the underlying product structure needed to change.",
      ],
      insights: [
        {
          lead: "Key Insight 1: Five tools, one job.",
          body: [
            "Every campaign passed through five disconnected tools. Each handled a different part of the process, but none gave BDRs a complete view of the campaign.",
            "This created duplicate records, inconsistent metrics, and unnecessary effort moving information between systems.",
          ],
        },
        {
          lead: "Key Insight 2: The BDR queue.",
          body: [
            "Reporting requests often had to pass through BDRs from different modules.",
            "Even a simple client question could become a request to someone else, making the reporting process dependent on other people’s availability.",
            "The opportunity was to give BDRs more of the information they needed directly in the workspace.",
          ],
        },
        {
          lead: "Key Insight 3: Friction hides in practice.",
          body: [
            "Stakeholder conversations helped me understand the system, but shadowing BDRs showed how the workflow actually behaved.",
            "The biggest slowdowns were not always obvious in documentation. They appeared in the small moments of switching tools, checking records, and figuring out what to do next.",
          ],
        },
      ],
    },
    solution: {
      label: "Solution",
      heading: "LeadFlo connects the campaign into one workspace.",
      emphasis: ["one workspace"],
      body: [
        "The redesign brings targeting, enrichment, campaign execution, and reporting together through a unified tool.",
        "Instead of asking BDRs to understand how the underlying tools connect, LeadFlo keeps the campaign connected for them.",
        "The workspace gives each stage of the process a clearer place to happen, while the shared structure keeps leads, accounts, campaigns, and results related throughout the experience.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/leadflo-workspace.webp",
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
            "Before designing individual screens, I needed to understand how the core objects connected.",
            "A lead could belong to an account. An account could be part of a campaign. A campaign could produce results that needed to be understood and reported.",
            "Mapping these relationships became the foundation for the workspace.",
            "It allowed the product to move from five separate tools toward one connected system, while reducing the data mismatches that came from each tool maintaining its own version of the truth.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/leadflo-object-model.webp",
            alt: "The shared object model",
          },
        },
        {
          headline: "The Design System",
          benefit: "Making a complex workspace easier to build and use.",
          body: [
            "LeadFlo brought together a large amount of information and functionality. Without a consistent visual and interaction language, every new feature risked adding more complexity.",
            "I built a 100+ component design system to create a shared foundation across the workspace.",
            "The system helped standardize recurring patterns, make dense information easier to navigate, and keep new features consistent.",
            "It also gave the team a more reliable way to design and ship future work across Goldmine and RightLeads.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/leadflo-design-system.webp",
            alt: "The design system",
          },
        },
      ],
    },
    gallery: {
      label: "Across the workspace",
      items: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-clients.webp",
          alt: "Client management",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-leads.webp",
          alt: "The lead database",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-accounts.webp",
          alt: "Account insights in RightLeads",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-gift-cards.webp",
          alt: "Gift card overview",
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
            "Understanding how leads, accounts, campaigns, and results connected mattered more than changing the visuals.",
            "Once the product structure was clear, the rest of the design decisions became easier to make.",
          ],
        },
        {
          mark: "2",
          lead: "Design with real users.",
          body: [
            "Shadowing BDRs showed me where the workflow actually broke down.",
            "Testing reporting flows helped turn those observations into decisions grounded in how people worked, rather than how the system was supposed to work.",
          ],
        },
        {
          mark: "3",
          lead: "Improve in small steps.",
          body: [
            "Tracking each step of the workflow gave me a way to identify friction and adjust the experience based on evidence.",
            "The biggest improvements did not come from adding more features. They came from making the existing work easier to understand and complete.",
          ],
        },
      ],
    },
  },
};
