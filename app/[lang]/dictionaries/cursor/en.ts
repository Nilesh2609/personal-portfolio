export const cursor = {
  caseStudy: {
    base: "Read case study",
    returning: "Read it again",
    alt: "Go on",
    allSeen: "You've seen them all",
    pickOne: "Pick one",
  },
  experiment: "See what it became",
  nav: [
    "Everything I've made",
    "The longer me",
    "Playing around",
    "Leave me one",
    "What I'm up to",
    "Ask it something",
  ],
  contact: {
    email: "Say hello",
    resume: "Opens a PDF",
    linkedin: "Connect, I guess",
  },
  eggs: { email: "Just email me", resume: "Take your time" },
  copyLink: "For the group chat",
  viewAll: "Coming soon",
  currentRole: "The day job",
  employer: "Good people",
  /** Replaces the employer label on a Saturday or Sunday. */
  weekend: "Working, apparently",
  /** Cities shown by name; the rest say what time of day it is there. */
  clocks: {
    "Europe/Berlin": "My time zone",
    "Asia/Kolkata": "Where I'm from",
  } as Record<string, string>,
  timeThere: [
    "Morning there",
    "Afternoon there",
    "Evening there",
    "Still asleep there",
  ],
  everyoneAsleep: "Everyone's asleep",
  tryIt: {
    nileshai: "Go ask it something",
    partypop: "Go plan a party",
    "hotel-rennschuh": "Go book a room",
  } as Record<string, string>,
  back: "Back to the work",
  nextCaseStudy: "Keep going",
  /** The before-you-go sheet, whatever it points to; pass another label to that sheet to override. */
  beforeYouGo: "Go on, leave one",
  /** Keyed by the language it switches to, so the same in both dictionaries. */
  switchLanguage: {
    en: "Same thing, in English",
    de: "Same thing, auf Deutsch",
  },
  notFound: "Nothing here",
  /** One per copyright part. "Ja, wirklich" is German on purpose, in both languages. */
  copyright: ["Still going", "Not really", "Mostly", "Ja, wirklich"],
  privacy: "What I collect",
  impressum: "The legal bit",
  credits: "Whose photo is whose",
  name: "That's me",
  stillHere: "Still here?",
  idle: "You found the paper",
  idleAgain: "Okay, that's enough",
  banner: "Always will be",
  logsEmpty: "Nothing yet",
  youreHere: "You're here",
  about: {
    /** The portrait and its caption together. */
    portrait: "Good day, that",
    /** One per favourites tab, in the order of about.categories. */
    tabs: [
      "What I've read",
      "What I rewatch",
      "Who I learn from",
      "On repeat",
      "Been, or going",
    ],
    /** What an item card says, per tab, when the item has no cursorLabel of its own. */
    items: [
      "Worth your time",
      "Worth a watch",
      "Worth following",
      "Give it a listen",
      "Go there",
    ],
  },
};

export type CursorLabels = typeof cursor;
