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
        "Accelerating data discovery with an interactive calculator app",
      tags: [
        "11 months",
        "0 to 1",
        "Product Design",
        "Design Systems",
        "Shipped",
      ],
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
      body: "I designed a market-sizing tool that helps PMs, RevOps, and Finance teams discover and evaluate market opportunities without wrestling with complex spreadsheets. The calculator makes the logic behind each number visible, helping teams understand their assumptions, compare scenarios, and share board-ready results.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Surface", value: "Web" },
        { label: "Role", value: "Product Designer ∙ Solo" },
        {
          label: "Team",
          value:
            "Product Manager ∙ Delivery Manager ∙ Frontend & Backend Engineers ∙ Data Analyst ∙ QA",
        },
        {
          label: "Scope",
          value:
            "UX ∙ Market Research ∙ IA & Product Architecture ∙ Visual Design ∙ Design Systems ∙ Prototyping",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Market sizing was slow and difficult to trust.",
        body: "Teams relied on large Excel files to calculate TAM, but the files were time-consuming to update and easy to break. Even when the numbers were correct, explaining how they were calculated was difficult, so reviews often became discussions about the spreadsheet rather than the market itself.",
      },
      {
        label: "Solution",
        name: "A calculator built around clarity.",
        body: "I designed a workspace that makes market-sizing assumptions, calculations, and outputs easier to follow, allowing users to explore scenarios, understand the math behind each number, and export results with clear footnotes.",
      },
      {
        label: "Result",
        name: "From four weeks of data discovery to less than one.",
        body: "The redesigned calculator reduced data discovery time from 4 weeks to less than 1 week, helping teams move from finding and organizing market data to evaluating opportunities much faster.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "4 → <1",
          label: "Weeks of data discovery",
          caption:
            "The time required to discover and organize the data needed for market sizing.",
        },
        {
          figure: "1 workspace",
          label: "From inputs to market insights",
          caption:
            "A connected experience for building, understanding, and sharing TAM reports.",
        },
        {
          figure: "Board-ready",
          label: "Charts with clear footnotes",
          caption:
            "Exportable outputs that make assumptions and calculations easier to communicate during reviews.",
        },
      ],
    },
    context: {
      label: "Context",
      heading: "Market sizing is more than a number.",
      emphasis: ["more than a number"],
      body: [
        "TAM Calculator was designed for PMs, RevOps, and Finance teams who need to understand the size of a market and communicate that understanding to others.",
        "The existing process relied heavily on spreadsheets. While flexible, they made it difficult to maintain calculations, explain assumptions, and compare different market scenarios.",
        "The opportunity was to turn a familiar calculation process into a more structured product experience — one that could start with TAM and grow into SAM and Customer Fit.",
        "Over 11 months, I worked as the solo product designer to shape the experience from discovery through design and iteration.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "The spreadsheet was doing too much.",
      emphasis: ["doing too much"],
      body: [
        "Market sizing often started with a large Excel file.",
        "Users had to collect data, organize it, apply assumptions, calculate market segments, and prepare the results for review. As the file grew, so did the effort required to maintain it.",
        "Three problems stood out:",
      ],
      items: [
        {
          lead: "Slow discovery",
          body: "Finding and preparing the data needed for market sizing could take weeks.",
        },
        {
          lead: "Difficult explanations",
          body: "Users struggled to explain how the final numbers were calculated, making reviews harder.",
        },
        {
          lead: "Disconnected product experiences",
          body: "The free TAM experience and the paid SAM and Customer Fit capabilities needed to feel like parts of the same product, rather than separate tools.",
        },
      ],
    },
    goals: {
      label: "Goals + North Star",
      heading: "Make market sizing easier to discover, understand, and share.",
      emphasis: ["discover, understand, and share"],
      body: [
        "The goal was to create a calculator that could simplify the work without hiding the logic behind the numbers.",
      ],
      items: [
        {
          lead: "Reduce discovery time",
          body: "Help users move from finding market data to working with it more efficiently.",
        },
        {
          lead: "Make the math visible",
          body: "Show assumptions, inputs, and calculations clearly so users could explain and trust the results.",
        },
        {
          lead: "Support deeper analysis",
          body: "Create a connected foundation for TAM, SAM, and Customer Fit as users move from basic market sizing to more advanced evaluation.",
        },
        {
          lead: "Make outputs easier to communicate",
          body: "Help teams compare scenarios and export board-ready charts with consistent footnotes.",
        },
      ],
    },
    process: {
      label: "Process + Key Insights",
      heading: "I started by understanding how teams size markets today.",
      emphasis: ["how teams size markets today"],
      body: [
        "I conducted stakeholder interviews with PM, RevOps, and Finance teams to understand how they approached market sizing, what they needed from the calculator, and where the existing process created friction.",
        "I also reviewed similar tools in the market to understand common patterns, gaps, and opportunities.",
        "The research helped me identify where the experience needed to be simpler — and where it needed to expose more detail.",
      ],
      insights: [
        {
          lead: "Key Insight 1: The number is only as useful as the explanation.",
          body: [
            "Users needed more than a final market-size figure.",
            "They needed to understand where the number came from, which assumptions shaped it, and how to explain it to someone else.",
            "This made transparency a core design principle: the calculator should show the reasoning behind the result, not just the result itself.",
          ],
        },
        {
          lead: "Key Insight 2: Discovery is part of the calculation.",
          body: [
            "The work did not begin when users entered numbers into a calculator.",
            "A significant amount of time was spent finding, preparing, and organizing the data needed to build a market.",
            "The opportunity was to bring that discovery process closer to the calculation experience, reducing the gap between finding data and using it.",
          ],
        },
        {
          lead: "Key Insight 3: A simple starting point needs room to grow.",
          body: [
            "TAM was the entry point, but the product needed to support more advanced market analysis over time.",
            "The free and paid experiences therefore needed to feel connected from the beginning, so users could move into SAM and Customer Fit without having to learn an entirely new product.",
          ],
        },
      ],
    },
    solution: {
      label: "Solution",
      heading: "A calculator that makes the work visible.",
      emphasis: ["makes the work visible"],
      body: [
        "I designed TAM Calculator around three principles: clarity, structure, and continuity.",
        "The experience guides users through market sizing without hiding the underlying logic. Inputs, assumptions, calculations, and outputs are organized into a more understandable flow.",
        "Instead of treating the calculator as a single form, I designed it as a workspace where users can explore market scenarios, understand the numbers, and prepare results for others.",
        "The foundation also supports the product’s wider direction — from TAM to SAM and Customer Fit.",
      ],
      media: {
        kind: "image",
        ratio: "4/3",
        src: "/tam-calculator-inputs.webp",
        alt: "The TAM Calculator interface",
      },
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "Making the math understandable",
          benefit: "Showing how each number is built.",
          body: [
            "Market sizing can become difficult to explain when the calculation is hidden inside a spreadsheet.",
            "I designed the experience to make assumptions and formulas visible, so users could understand how the final number was produced.",
            "This helped shift the calculator from a tool that simply generated a result into one that could support discussion and review.",
            "The goal was not to remove complexity from the calculation itself, but to make that complexity easier to follow.",
          ],
          media: {
            kind: "image",
            ratio: "4/3",
            src: "/tam-calculator-compare.webp",
            alt: "Visible inputs and formulas",
          },
        },
        {
          headline: "A clearer information architecture",
          benefit: "Organizing the work around how users think.",
          body: [
            "The calculator needed to support several types of information: market inputs, segments, filters, calculations, and outputs.",
            "I worked on the information architecture to establish a more logical relationship between these elements.",
            "The structure helped users move through the process with a clearer sense of where they were, what they were working on, and how each decision affected the result.",
            "It also created a foundation that could support additional capabilities without making the experience feel fragmented.",
          ],
          media: {
            kind: "image",
            ratio: "4/3",
            src: "/tam-calculator-dashboard.webp",
            alt: "The calculator's information architecture",
          },
        },
        {
          headline: "From TAM to a broader market-sizing system",
          benefit: "Designing beyond the first calculation.",
          body: [
            "TAM was the starting point, but the product needed to grow into SAM and Customer Fit.",
            "I designed the experience so these capabilities could feel like connected parts of one system.",
            "That meant thinking beyond individual screens and considering how users would move between different types of market analysis, how their work would carry forward, and how the product could support more advanced needs over time.",
          ],
          media: {
            kind: "image",
            ratio: "4/3",
            src: "/tam-calculator-clone.webp",
            alt: "TAM, SAM and Customer Fit as one system",
          },
        },
        {
          headline: "A design system for a complex product",
          benefit: "Consistency without slowing down the work.",
          body: [
            "The calculator brought together dense information, complex inputs, and multiple types of outputs.",
            "I created a reusable design system to establish consistent patterns across the product.",
            "The system helped standardize components, improve visual consistency, and make it easier to design and develop new features.",
            "It also gave the team a shared foundation for translating the experience into a maintainable product.",
          ],
        },
      ],
    },
    gallery: {
      label: "Across the tool",
      items: [
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-sam.webp",
          alt: "Serviceable Available Market inputs",
        },
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-upload.webp",
          alt: "Uploading a customer list",
        },
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-file-status.webp",
          alt: "File status after processing",
        },
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-add-filter.webp",
          alt: "Starting a new comparison",
        },
      ],
    },
    outcomes: {
      label: "Outcomes",
      heading: "Faster discovery, clearer decisions.",
      emphasis: ["clearer decisions"],
      body: [
        "The redesigned calculator reduced data discovery time from 4 weeks to less than 1 week.",
        "Beyond the time saved, the new experience made market-sizing work easier to explain and share.",
        "Business leaders said the assumptions and numbers were “much easier to trust” during reviews. Teams also valued comparing TAM scenarios and exporting board-ready charts with consistent footnotes.",
        "For developers, the structured design and handoff made it easier to translate the flows into a maintainable codebase.",
      ],
    },
    reflections: {
      label: "Reflections",
      items: [
        {
          mark: "1",
          lead: "Clarity is a product decision.",
          body: [
            "In a tool built around calculations, it is tempting to focus on adding more controls and capabilities.",
            "But showing the inputs, assumptions, and formulas clearly can be more valuable than adding another advanced feature.",
          ],
        },
        {
          mark: "2",
          lead: "Design and development need shared definitions.",
          body: [
            "A calculator depends on precise relationships between segments, filters, inputs, and outputs.",
            "Aligning on those definitions early helped make the experience easier to design, build, and maintain.",
          ],
        },
        {
          mark: "3",
          lead: "Design for the next stage, not just the first release.",
          body: [
            "TAM was the entry point, but the product needed to support more advanced market analysis.",
            "Thinking about TAM, SAM, and Customer Fit as one system helped avoid designing isolated experiences that would become difficult to connect later.",
          ],
        },
        {
          mark: "4",
          lead: "Analytics can make iteration more grounded.",
          body: [
            "Using MS Clarity alongside stakeholder feedback helped identify areas for refinement and supported decisions based on observed behavior rather than assumptions.",
          ],
        },
      ],
    },
  },
};
