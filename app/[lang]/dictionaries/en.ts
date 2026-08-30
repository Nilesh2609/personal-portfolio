import type { BrushText } from "@/lib/i18n";

export const dictionary = {
  tagline: "Product designer who ships the whole thing.",

  profile: {
    role: "Product designer & design engineer",
    intro:
      "I'm a designer who loves to build and design for a better future — mostly 0→1 products and the systems that keep them coherent as they grow.",
    previously: "Previously @Rennschuh GmbH — looking for my next job",
  },

  contact: { email: "Email", resume: "Résumé", linkedin: "LinkedIn" },

  contactMarks: {
    email: { text: "Email", width: 48, viewBoxWidth: 69 } as BrushText,
    resume: { text: "Résumé", width: 74, viewBoxWidth: 106 } as BrushText,
    linkedin: { text: "LinkedIn", width: 74, viewBoxWidth: 106 } as BrushText,
  },

  nav: {
    explore: { text: "Explore", width: 92, viewBoxWidth: 150 } as BrushText,
    items: [
      "My work",
      "About me",
      "Experiments",
      "Playground",
      "Journal",
      "Chat with bot",
    ],
    latestLogs: {
      text: "Latest logs",
      width: 142,
      viewBoxWidth: 232,
    } as BrushText,
    logs: [
      { kind: "Event", label: "Attended Everit" },
      { kind: "Wrote", label: "Article — on restraint" },
      { kind: "News", label: "New job" },
    ],
    viewAll: "View all",
    viewAllMark: { text: "View all", width: 67, viewBoxWidth: 96 } as BrushText,
    homeLabel: "home",
    menu: "Menu",
    close: "Close",
  },

  footer: {
    quote: ["Driven by passion for", "designing a better future"],
    work: "Work",
    caseStudies: "Case studies",
    caseStudiesMark: { text: "Case studies", width: 105, viewBoxWidth: 151 } as BrushText,
    playgroundMark: { text: "Playground", width: 90, viewBoxWidth: 129 } as BrushText,
    elsewhere: "Elsewhere",
    time: "Time",
    copyright:
      "© Nilesh Suvarna 2026 · all rights reserved · human generated work · created in Germany",
  },

  home: { caseImage: "case study image" },

  about: {
    hello: { text: "Hello there", width: 108, viewBoxWidth: 176 } as BrushText,
    headline: "Build slowly, ship deliberately.",
    lead: "I started in graphic design, moved into product, and stayed for the part where a rough idea turns into something people actually use every day.",
    close:
      "These days I split my time between design systems, front-end craft, and long walks where most of the thinking actually happens.",
    portraitLabel: "Portrait · 5:4",
    portraitCaption: {
      text: "Studio, late afternoon — replace with real photography",
      width: "min(100%, 470px)",
      viewBoxWidth: 830,
    } as BrushText,
    favourites: {
      text: "Few of my favourite",
      width: 184,
      viewBoxWidth: 296,
    } as BrushText,
    favouritesLabel: "Favourites",
    categories: ["Books", "Movies", "People", "Products", "Places"],
    imageLabel: "image",
  },

  experiments: {
    title: { text: "Experiments", width: 142, viewBoxWidth: 232 } as BrushText,
    intro:
      "Things built with AI in an evening or two — smaller than a case study, shipped anyway.",
    imageLabel: "project image",
  },

  playground: {
    title: { text: "Playground", width: 132, viewBoxWidth: 215 } as BrushText,
    intro:
      "Small experiments, unfinished ideas, and things built in a weekend — kept loose on purpose.",
    status: "Building it out now",
  },

  journal: {
    title: { text: "Journal", width: 92, viewBoxWidth: 150 } as BrushText,
    intro:
      "Notes on process, half-formed opinions, and things worth writing down.",
    status: "First entries are being written",
  },

  chat: {
    label: "Chat with bot",
    headlineBefore: "Hey — I'm Nilesh's personal ",
    headlineBrush: {
      text: "chatbot",
      width: 164,
      viewBoxWidth: 89,
    } as BrushText,
    headlineAfter: ".",
    intro: "Ask about the work, the process, or what I'm looking for next.",
    interfaceLabel: "Chat interface",
    placeholder: "Placeholder — built separately in Claude Code",
    disclaimer:
      "Answers come from my own notes — it will say so when it doesn't know",
  },

  work: {
    back: "← back to work",
    problem: "Problem",
    approach: "Approach",
    outcome: "Outcome",
  },

  comingSoon: {
    text: "Coming soon",
    width: "min(100%, 320px)",
    viewBoxWidth: 420,
  } as BrushText,

  notFound: {
    heading: {
      text: "Not found",
      width: "min(100%, 300px)",
      viewBoxWidth: 380,
    } as BrushText,
    body: "Nothing built here yet",
    back: "← back home",
  },

  language: {
    label: "Language",
    en: "ENG",
    de: "DE",
    marks: {
      en: { text: "ENG", width: 35, viewBoxWidth: 62 } as BrushText,
      de: { text: "DE", width: 21, viewBoxWidth: 38 } as BrushText,
    },
  },
};

export type Dictionary = typeof dictionary;
