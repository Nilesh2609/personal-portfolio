import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "partypop",
    kind: "side",
    meta: "Side project",
    title: "Partypop",
    oneLiner:
      "I built a party planner that turns 10 quick questions into a complete plan in under a minute.",
    highlight: "in under a minute",
    tags: ["Side project", "Cursor", "Idea Browser", "Live"],
    cover: "/cover-partypop.webp",
    viewed: false,
  },
  page: {
    headline: "Taking the overwhelm out of planning a kids' party",
    tags: ["Solo Build", "Vibe Coding", "Party Planning", "Live"],
    link: {
      label: "Visit Partypop",
      href: "https://party-pop-nine.vercel.app/",
    },
    lead: "A party planner for busy parents. By turning 10 quick questions into a complete plan, Partypop takes parents from “we should do something” to a checklist, shopping list, day-of schedule and local vendor ideas in under a minute.",
    role: ["Solo — designer + vibe coder"],
    skills: ["Cursor", "Claude Code", "Convex", "Clerk", "GitHub", "Vercel"],
    summary: [
      {
        label: "Problem",
        name: "Blank-Page Planning",
        body: "Organising a kids' party means juggling guest lists, themes, vendors and timelines all at once. Busy parents had no tool built for that specific job, so every party started from a blank page.",
      },
      {
        label: "Solution",
        name: "Ten Questions, One Plan",
        body: "I designed and built Partypop end to end with AI-assisted tools. Parents answer 10 quick questions about the theme, date, headcount and budget, and get a tailored plan they can check off, adjust and share.",
      },
      {
        label: "Result",
        name: "A Plan in Under a Minute",
        body: "Partypop is live. Parents go from a blank page to a plan they can share in under a minute, and it updates in real time as they check things off and change the details.",
      },
    ],
    decisions: [
      {
        label: "A Guided Flow, Not a Blank Page",
        body: "Parents answer 10 short questions instead of facing an empty planner, which takes the overwhelm out of getting started.",
      },
      {
        label: "A Real Plan, Not a Template",
        body: "Answers turn into a tailored checklist, shopping list, day-of schedule and local vendor ideas, all in one place.",
      },
      {
        label: "Plain Language Throughout",
        body: "The schedule reads the way parents talk about the party and shopping is grouped by category, so there are no spreadsheets to decode.",
      },
    ],
  },
};
