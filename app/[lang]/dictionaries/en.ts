import type { BrushText } from "@/lib/i18n";
import { cursor } from "./cursor/en";

export const dictionary = {
  tagline: "Product designer who ships the whole thing.",
  /** A strip above every page; English reads as written, so it carries none. */
  wipBanner: null as string | null,

  profile: {
    role: "AI Product Designer",
    intro:
      "Driven by the passion for designing a better future — I believe design creates culture, culture shapes values, and values determine our future.",
    /** The lead-in and the call to action carry their own hover labels; the call to action links to email. */
    previously: {
      lead: "Previously @Hotel Rennschuh GmbH",
      cta: "looking for my next job",
    },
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
      "Postcards",
      "Journal",
      "Chat with my bot",
    ],
    latestLogs: {
      text: "Latest logs",
      width: 142,
      viewBoxWidth: 232,
    } as BrushText,
    logsEmpty:
      "Nothing logged yet — the first journal entries are being written.",
    logs: [
      {
        kind: "Case study",
        label: "Three hotel AI prototypes are up in Experiments",
      },
      {
        kind: "Prototype",
        label: "A tap at the door, instead of a paper sheet for fifty people",
      },
      {
        kind: "Writing",
        label: "Rewrote the nileshai case study to sound less like a robot",
      },
    ] as { kind: string; label: string }[],
    viewAll: "View all",
    viewAllMark: { text: "View all", width: 67, viewBoxWidth: 96 } as BrushText,
    homeLabel: "home",
    menu: "Menu",
    close: "Close",
    skipToContent: "Skip to content",
  },

  footer: {
    quote: ["Driven by passion for", "designing a better future"],
    quoteViewBox: 672,
    pages: [
      { text: "My work", width: 73, viewBoxWidth: 105 },
      { text: "About me", width: 80, viewBoxWidth: 115 },
      { text: "Experiments", width: 108, viewBoxWidth: 155 },
      { text: "Postcards", width: 84, viewBoxWidth: 121 },
      { text: "Journal", width: 63, viewBoxWidth: 91 },
      { text: "Chat with my bot", width: 150, viewBoxWidth: 215 },
    ] as BrushText[],
    copyLink: "Copy link to this portfolio",
    copyLinkMark: {
      text: "Copy link to this portfolio",
      width: 219,
      viewBoxWidth: 313,
    } as BrushText,
    copied: "Copied",
    copiedMark: { text: "Copied", width: 51, viewBoxWidth: 73 } as BrushText,
    elsewhere: "Elsewhere",
    time: "Time",
    /** Kept in parts so each can carry its own hover label; shown joined with " · ". */
    copyright: [
      "© Nilesh Suvarna {year}",
      "all rights reserved",
      "human generated work",
      "created in Germany",
    ],
  },

  home: { caseImage: "case study image" },

  cursor,

  about: {
    hello: { text: "Hello there", width: 108, viewBoxWidth: 176 } as BrushText,
    headline: "Three years across design roles, now building them too.",
    lead: "I've built user-centred products across hospitality, B2B SaaS and e-commerce — 0→1 platforms, design systems, and the unglamorous internal tools people actually live in all day.",
    close:
      "Based in Göttingen with a valid German work permit and an M.Sc. in UX Management & Design from PFH. Open to product, UX and design-engineering roles across Germany and Europe, and happy to relocate.",
    portraitLabel: "Nilesh in the Bavarian Alps",
    portraitCaption: "enjoying sun in Bavaria ✦ Aug 2026",
    favourites: {
      text: "Few of my favourite",
      width: 184,
      viewBoxWidth: 296,
    } as BrushText,
    favouritesLabel: "Favourites",
    categories: ["Books", "Movies", "People", "Songs", "Places"],
    imageLabel: "image",
  },

  experiments: {
    title: { text: "Experiments", width: 142, viewBoxWidth: 232 } as BrushText,
    /** Search results only: the page itself goes straight from the title to the cards. */
    intro:
      "Things built with AI in an evening or two — smaller than a case study, shipped anyway.",
    imageLabel: "project image",
  },

  postcards: {
    title: { text: "Postcards", width: 124, viewBoxWidth: 201 } as BrushText,
    intro:
      "Postcards from everyone who has passed through. Let the world know you were here — pick your city, sign it, and pin it to the wall.",
    status: "The first postcards are being printed",
  },

  journal: {
    title: { text: "Journal", width: 92, viewBoxWidth: 150 } as BrushText,
    intro:
      "Notes on process, half-formed opinions, and things worth writing down.",
    status: "First entries are being written",
    more: "Longer entries are coming",
  },

  chat: {
    title: { text: "Chatbot", width: 92, viewBoxWidth: 150 } as BrushText,
    label: "Chat with my bot",
    updated: "Knowledge last updated · {date}",
    headlineBefore: "Hey — I'm Nilesh's personal ",
    headlineBrush: {
      text: "chatbot",
      width: 164,
      viewBoxWidth: 89,
    } as BrushText,
    headlineAfter: ".",
    intro: "Ask about the work, the process, or what I'm looking for next.",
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
      "Something went wrong reaching my notes. Try again in a moment — or email me and I'll answer myself.",
    exportChat: "Export chat",
    exportChatMark: {
      text: "Export chat",
      width: 106,
      viewBoxWidth: 151,
    } as BrushText,
    exportHeading: "Chat with Nilesh Suvarna",
    disclaimer:
      "Answers come from my own notes — it will say so when it doesn't know",
  },

  work: {
    back: "back to work",
    backToExperiments: "back to experiments",
    backToExperimentsMark: {
      text: "back to experiments",
      width: 177,
      viewBoxWidth: 252,
    } as BrushText,
    pending:
      "Hotel Muster is a stand-in name. The real hotel stays unnamed until the owner says yes.",
    backMark: {
      text: "back to work",
      width: 111,
      viewBoxWidth: 158,
    } as BrushText,
    contents: "On this page",
    details: "Details",
    readAsk: "Want to read this case study in German?",
    readAction: "Auf Deutsch lesen",
    readActionMark: {
      text: "Auf Deutsch lesen",
      width: 151,
      viewBoxWidth: 216,
    } as BrushText,
    problem: "Problem",
    approach: "Approach",
    outcome: "Outcome",
    role: "role",
    team: "Team",
    timeline: "timeline",
    skills: "stack",
    impact: "Impact",
    overview: "Overview",
    process: "Process",
    context: "Context",
    design: "Design: visual identity",
    build: "Build: tech and how it was used",
    predicted: "Predicted outcome",
    idea: "The idea",
    why: "Why I built it",
    steps: "How it works",
    decisions: "Key decisions",
    takeaway: "What I took from it",
    next: "Next case study",
    nextLead: "See how ",
    exploreLabel: "Before you go",
    exploreTitle: "Postcards",
    exploreBody:
      "Let the world know you passed through — pick your city, sign it, and pin it to the wall.",
  },

  postcardComposer: {
    city: "Where you're writing from",
    cityPlaceholder: "Hamburg",
    name: "Signed",
    namePlaceholder: "Your name",
    reroll: "Again",
    message: "Share a thought",
    paper: "Paper",
    papers: { aged: "Aged", airmail: "Airmail", paravion: "Par avion" },
    signatureHint: "Sign on the card",
    signaturePrompt: "Click or tap to sign",
    clear: "Clear",
    card: {
      cityPlaceholder: "Hamburg",
      namePlaceholder: "Your name",
      cardLabel: "Postcard",
      messageHeader: "This space for writing messages",
      addressLabel: "Address",
      postmarkLegend: "Par avion",
      from: "From",
    },
    required: "required",
    charactersLeft: "{n} characters left",
    signatureOptional:
      "The signature is optional and is drawn with a mouse or finger.",
    cityRequired: "Add where you're writing from before you post.",
    signReminder: "Don't forget to sign before you post.",
    start: "Create your postcard",
    startMark: {
      text: "Create your postcard",
      width: 176,
      viewBoxWidth: 252,
    } as BrushText,
    backToWall: "← back to the wall",
    backToWallMark: {
      text: "← back to the wall",
      width: 169,
      viewBoxWidth: 242,
    } as BrushText,
    post: "Post it to the wall",
    postMark: {
      text: "Post it to the wall",
      width: 165,
      viewBoxWidth: 235,
    } as BrushText,
    posting: "Posting…",
    postingMark: {
      text: "Posting…",
      width: 89,
      viewBoxWidth: 127,
    } as BrushText,
    postFailed: "That did not send. Try again in a moment.",
    postLimited:
      "That's a few postcards already — you can send another in an hour.",
    wallEmpty: "No postcards on the wall yet.",
    reviewNote: "It goes up on the wall straight away.",
    wallLabel: "On the wall",
    flipLabel: "Turn the postcard over",
    cursor: {
      city: "Pick your city",
      paper: "Nicer paper",
      send: "Post it",
    },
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

  legal: {
    credits: "Credits",
    creditsPage: {
      title: { text: "Credits", width: 92, viewBoxWidth: 150 },
      intro:
        "A few of the photographs on the About page are other people’s work, used under a Creative Commons licence. The licence asks for the photographer to be named, so here they are.",
      heading: "Photographs",
      note: "Everything else on this site — the writing, the drawings, the code — is mine.",
    },
    privacy: "Privacy",
    /** The German legal term, kept in both languages: it is what people look for. */
    impressum: "Impressum",
    updated: "Last updated · {date}",
  },

  language: {
    label: "Language",
    en: "EN",
    de: "DE",
    marks: {
      en: { text: "EN", width: 21, viewBoxWidth: 38 } as BrushText,
      de: { text: "DE", width: 21, viewBoxWidth: 38 } as BrushText,
    },
  },
};

export type Dictionary = typeof dictionary;
