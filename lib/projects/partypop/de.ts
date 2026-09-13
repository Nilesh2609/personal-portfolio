import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "partypop",
    kind: "side",
    meta: "Nebenprojekt",
    title: "partypop",
    oneLiner:
      "Ich habe einen Party-Planer gebaut, der aus 10 kurzen Fragen in unter einer Minute einen kompletten Plan macht.",
    highlight: "in unter einer Minute",
    tags: ["Nebenprojekt", "Cursor", "Interaktionsdesign"],
    cover: "/cover-partypop.webp",
    viewed: false,
  },
  // TODO(de): translate this page. It carries the English copy until then.
  page: {
    headline: "My First Build",
    link: {
      label: "Try it",
      href: "https://party-pop-nine.vercel.app/",
      mark: { text: "Try it", width: 57, viewBoxWidth: 81 },
    },
    lead: "An AI that turns a budget and a theme into a kids' party plan. My first time designing something and then building it myself.",
    role: ["Just me, designing and vibe coding"],
    skills: ["Cursor", "Convex", "Clerk", "Perplexity", "Vercel"],
    details: [{ label: "status", value: "Live" }],
    idea: {
      heading: "A birthday party is a multi-week project nobody scheduled.",
      body: [
        "Pinterest boards, WhatsApp RSVPs, vendor calls, a shopping list living in three places. Parents make fifty decisions before the cake is even ordered and still forget something. PartyPop takes a budget and a theme and gives back a plan you can actually act on — real local options, researched, not a mood board.",
      ],
    },
    why: {
      heading:
        "I'd never taken anything past a prototype. This one just had to get live.",
      emphasis: ["get live"],
      body: [
        "I kept stalling on what to build, so I stopped choosing. Ideabrowser handed me a validated problem in an afternoon and I spent the time on the building instead. No users, no launch plan, no roadmap — the whole goal was to finish something.",
      ],
    },
    steps: [
      {
        label: "Budget and theme in",
        body: "You tell it what you're spending and what the kid is into. Everything downstream is scoped to that.",
      },
      {
        label: "Perplexity does the research",
        body: "It pulls real options rather than inventing plausible-sounding vendors. A plan is only useful if you can actually buy the things in it.",
      },
      {
        label: "Convex holds it together",
        body: "Picked it to move fast. The data updating live is what made the thing feel alive, which I hadn't designed for.",
      },
    ],
    takeaway: {
      heading: "I stopped designing for a handoff.",
      body: [
        "Knowing I'd be the one building it changed what I designed. Scope got smaller. Decisions got more honest. The plan it spits out is still rough — I wasn't optimising for that yet.",
      ],
    },
  },
};
