import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "tam-calculator",
    kind: "case",
    meta: "In-house product",
    title: "TAM Calculator",
    oneLiner:
      "I designed a calculator app for a data company that cuts data discovery from 4 weeks to under 1.",
    highlight: "from 4 weeks to under 1",
    tags: ["0 → 1", "Internal platform", "Shipped"],
    cover: "/cover-tam-calculator.webp",
    viewed: false,
  },
  page: {
    slug: "tam-calculator",
    overviewLabel: "Overview",
    hero: {
      headline:
        "Accelerating data discovery through a purpose-built calculation tool",
      tags: ["0 to 1 Product Design", "Market Sizing", "11 months", "Shipped"],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-tam-calculator.webp",
        alt: "TAM Calculator's market sizing workspace",
      },
    },
    product: {
      label: "Product",
      name: "TAM Calculator",
      body: "A market sizing tool for PMs, RevOps and Finance that feels as simple as a calculator. By showing the math behind every number, TAM Calculator helps teams build TAM, SAM and SOM without breakable spreadsheets and explain them in any review.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Surface", value: "Web-based B2B SaaS tool" },
        { label: "Role", value: "Product Designer (solo)" },
        {
          label: "Team",
          value: "PM ∙ delivery manager ∙ engineers ∙ data analyst ∙ QA",
        },
        {
          label: "Scope",
          value: "UX ∙ IA & product architecture ∙ prototyping ∙ analytics",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Spreadsheet Doubt",
        body: "Teams sized markets in big Excel files that were slow to update and easy to break, so people started doubting the numbers. Even when the math was right, it was hard to explain in a review.",
      },
      {
        label: "Solution",
        name: "Show the Math",
        body: "I designed a calculator that keeps every input and formula visible, with TAM, SAM and Customer Fit built as one connected system.",
      },
      {
        label: "Result",
        name: "Numbers People Trust",
        body: "Data discovery dropped from 4 weeks to under 1, and business leaders said the numbers were “much easier to trust” in reviews. Developers called the handoff “straightforward”.",
      },
    ],
    context: {
      label: "Context",
      heading:
        "TAM Calculator is a market sizing tool for PMs, RevOps and Finance teams.",
      emphasis: ["market sizing tool", "PMs, RevOps and Finance"],
      body: [
        "and what does it size? Total Addressable Market in the free version, with Serviceable Addressable Market and Customer Fit added in the paid version.",
        "Every number comes with the math behind it, and teams can export board-ready charts with clear footnotes to share across departments.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "Teams were sizing markets in spreadsheets nobody quite trusted, with numbers nobody could easily explain.",
      emphasis: ["nobody quite trusted", "nobody could easily explain"],
      body: "Market sizing lived in big, fragile Excel files. This is what teams were dealing with,",
      painPoints: [
        "Spreadsheets that were slow to update and easy to break",
        "Numbers that were hard to walk others through in a review",
        "A free tier and a paid tier that felt like two separate products",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The spreadsheets teams used to size markets",
      },
    },
    goals: {
      label: "Goals + North Star",
      heading:
        "To design a calculator that feels simple, shows its math, and grows with the team from TAM to SAM and Customer Fit.",
      emphasis: ["shows its math", "grows with the team"],
      items: [
        {
          lead: "Build Trust",
          body: "Show inputs and formulas clearly so every number can be checked and explained.",
        },
        {
          lead: "Replace Spreadsheets",
          body: "Let teams size markets without wrestling big, breakable Excel files.",
        },
        {
          lead: "Connect the Tiers",
          body: "Make the upgrade from free TAM to paid SAM and Customer Fit feel like one system.",
        },
        {
          lead: "Grow Power Users",
          body: "Turn casual users into power users as they go deeper.",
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
        "I interviewed PMs, RevOps and Finance, researched comparable tools, and watched real behaviour after launch with MS Clarity.",
      emphasis: ["PMs, RevOps and Finance", "MS Clarity"],
      insights: [
        {
          lead: "Key Insight 1: Fragile Spreadsheets",
          body: "Big Excel files took time to update and often broke, so people started doubting the numbers inside them.",
        },
        {
          lead: "Key Insight 2: The Explanation Gap",
          body: "PMs and RevOps struggled to walk others through how TAM was calculated, which made every review harder.",
        },
        {
          lead: "Key Insight 3: Two Tools in Disguise",
          body: "Free and paid felt disconnected, so growing from TAM into SAM and Customer Fit felt like starting over.",
        },
      ],
    },
    solution: {
      label: "Solution",
      heading:
        "TAM Calculator, a transparent market sizing tool that shows the math behind every number and grows from TAM to SAM and Customer Fit in one system.",
      emphasis: ["shows the math behind every number", "one system"],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The TAM Calculator interface",
      },
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "Visible Inputs & Formulas",
          benefit: "numbers anyone can check",
          body: "Every input and formula stays on screen on purpose. Showing the math built more trust than adding advanced controls would have, and it gave PMs and RevOps a way to walk others through each number in a review.",
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Visible inputs and formulas",
          },
        },
        {
          headline: "Board-Ready Charts",
          benefit: "sharing scenarios across departments",
          body: "Teams compare TAM scenarios and export charts with consistent footnotes, so the same numbers read the same way in every department's review.",
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Board-ready charts",
          },
        },
        {
          headline: "One Connected System",
          benefit: "upgrading without starting over",
          body: "I designed TAM, SAM and Customer Fit as one system rather than three tools. Free and paid share the same structure, so upgrading adds depth instead of sending users back to the start.",
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "One connected system",
          },
        },
      ],
    },
    reflections: {
      label: "Reflections",
      items: [
        {
          mark: "1",
          lead: "Clarity Beats Complexity",
          body: "Showing inputs and formulas clearly built more trust than adding advanced controls.",
        },
        {
          mark: "2",
          lead: "Agree on Definitions Early",
          body: "Shared terminology for segments, filters and outputs made the calculator easier to build and maintain.",
        },
        {
          mark: "3",
          lead: "Free and Paid Must Connect",
          body: "Designing TAM, SAM and Customer Fit as one system avoided dead ends when users upgraded.",
        },
      ],
    },
    nextSteps: {
      label: "What I'd do next",
      items: [
        {
          heading: "Build out Customer Fit with an Ideal Customer Profile",
          emphasis: ["Ideal Customer Profile"],
          body: "Customer Fit was set to grow further, with an Ideal Customer Profile and a “Clone Your Customer” feature next on the roadmap.",
        },
      ],
    },
  },
};
