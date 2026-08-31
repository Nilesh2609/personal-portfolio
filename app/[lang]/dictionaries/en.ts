import type { BrushText } from "@/lib/i18n";

export const dictionary = {
  tagline: "Product designer who ships the whole thing.",

  profile: {
    role: "Product designer & design engineer",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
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
      { kind: "Event", label: "Lorem ipsum dolor" },
      { kind: "Wrote", label: "Consectetur adipiscing elit" },
      { kind: "News", label: "Sed do eiusmod" },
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
    caseStudiesMark: {
      text: "Case studies",
      width: 105,
      viewBoxWidth: 151,
    } as BrushText,
    playgroundMark: {
      text: "Playground",
      width: 90,
      viewBoxWidth: 129,
    } as BrushText,
    elsewhere: "Elsewhere",
    time: "Time",
    copyright:
      "© Nilesh Suvarna 2026 · all rights reserved · human generated work · created in Germany",
  },

  home: { caseImage: "case study image" },

  about: {
    hello: { text: "Hello there", width: 108, viewBoxWidth: 176 } as BrushText,
    headline: "Lorem ipsum dolor sit.",
    lead: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    close:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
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
    greeting:
      "Hi — I'm Nilesh's bot. Ask about the work, the process, or what he's looking for next.",
    promptsLabel: "Try asking",
    prompts: [
      "Tell me about yourself",
      "What tools do you use?",
      "What was your impact at Nexsales?",
    ],
    you: "You",
    bot: "Nilesh",
    placeholder: "Ask me anything",
    send: "Send",
    thinking: "Thinking",
    fallback:
      "I'm still being wired up — real answers land here soon. Until then, the case studies under Work cover most of it.",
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
