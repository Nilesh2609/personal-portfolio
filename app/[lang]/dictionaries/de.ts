import type { BrushText } from "@/lib/i18n";
import type { Dictionary } from "./en";

export const dictionary: Dictionary = {
  tagline: "Produktdesigner, der die Sache auch zu Ende baut.",
  wipBanner: "Diese Website ist noch in Arbeit",

  profile: {
    role: "Produktdesigner & Design Engineer",
    intro:
      "Angetrieben von der Leidenschaft, eine bessere Zukunft zu gestalten — ich glaube, Design schafft Kultur, Kultur prägt Werte, und Werte bestimmen unsere Zukunft.",
    previously: {
      lead: "Zuletzt @Hotel Rennschuh GmbH",
      cta: "auf der Suche nach dem Nächsten",
    },
  },

  contact: { email: "E-Mail", resume: "Lebenslauf", linkedin: "LinkedIn" },

  contactMarks: {
    email: { text: "E-Mail", width: 62, viewBoxWidth: 88 } as BrushText,
    resume: { text: "Lebenslauf", width: 91, viewBoxWidth: 130 } as BrushText,
    linkedin: { text: "LinkedIn", width: 74, viewBoxWidth: 106 } as BrushText,
  },

  nav: {
    explore: { text: "Entdecken", width: 119, viewBoxWidth: 193 } as BrushText,
    items: [
      "Meine Arbeit",
      "Über mich",
      "Experimente",
      "Postkarten",
      "Journal",
      "Mit Bot chatten",
    ],
    latestLogs: {
      text: "Letzte Logs",
      width: 142,
      viewBoxWidth: 232,
    } as BrushText,
    logsEmpty:
      "Noch nichts protokolliert — die ersten Journal-Einträge entstehen gerade.",
    logs: [],
    viewAll: "Alle ansehen",
    viewAllMark: {
      text: "Alle ansehen",
      width: 106,
      viewBoxWidth: 152,
    } as BrushText,
    homeLabel: "Startseite",
    menu: "Menü",
    close: "Schließen",
  },

  footer: {
    quote: ["Mit Leidenschaft für eine", "bessere Zukunft gestalten."],
    quoteViewBox: 724,
    pages: [
      { text: "Meine Arbeit", width: 112, viewBoxWidth: 161 },
      { text: "Über mich", width: 89, viewBoxWidth: 128 },
      { text: "Experimente", width: 109, viewBoxWidth: 156 },
      { text: "Postkarten", width: 100, viewBoxWidth: 144 },
      { text: "Journal", width: 63, viewBoxWidth: 91 },
      { text: "Mit Bot chatten", width: 144, viewBoxWidth: 206 },
    ] as BrushText[],
    copyLink: "Link zu diesem Portfolio kopieren",
    copyLinkMark: {
      text: "Link zu diesem Portfolio kopieren",
      width: 281,
      viewBoxWidth: 404,
    } as BrushText,
    copied: "Kopiert",
    copiedMark: { text: "Kopiert", width: 66, viewBoxWidth: 95 } as BrushText,
    elsewhere: "Anderswo",
    time: "Zeit",
    copyright: [
      "© Nilesh Suvarna 2026",
      "alle Rechte vorbehalten",
      "von Hand gemacht",
      "erstellt in Deutschland",
    ],
  },

  home: { caseImage: "Fallstudien-Bild" },

  cursor: {
    caseStudy: {
      base: "Fallstudie lesen",
      returning: "Nochmal lesen",
      alt: "Nur zu",
      allSeen: "Du hast alle gesehen",
      pickOne: "Such dir eine aus",
    },
    experiment: "Sieh, was draus wurde",
    nav: [
      "Alles, was ich gemacht habe",
      "Die längere Version von mir",
      "Herumprobieren",
      "Schreib mir eine",
      "Woran ich gerade bin",
      "Frag ihn was",
    ],
    contact: {
      email: "Sag hallo",
      resume: "Öffnet ein PDF",
      linkedin: "Vernetzen, schätze ich",
    },
    eggs: { email: "Schreib mir einfach", resume: "Lass dir Zeit" },
    copyLink: "Für den Gruppenchat",
    viewAll: "Kommt bald",
    nextJob: "Lass uns reden",
    weekend: "Anscheinend am Arbeiten",
    previously: "Gute Leute",
    clocks: {
      "Europe/Berlin": "Hier bin ich",
      "Asia/Kolkata": "Da komme ich her",
    },
    timeThere: [
      "Dort ist Morgen",
      "Dort ist Nachmittag",
      "Dort ist Abend",
      "Dort schläft man noch",
    ],
    everyoneAsleep: "Alle schlafen",
    tryIt: {
      nileshai: "Stell ihm eine Frage",
      partypop: "Plan eine Party",
    },
    back: "Zurück zur Arbeit",
    notFound: "Hier ist nichts",
    copyright: ["Läuft noch", "Nicht wirklich", "Meistens", "Ja, wirklich"],
    name: "Das bin ich",
    stillHere: "Noch da?",
    idle: "Du hast das Papier gefunden",
    idleAgain: "Okay, das reicht",
    banner: "Wird es immer sein",
    logsEmpty: "Noch nichts",
    youreHere: "Du bist hier",
  },

  about: {
    hello: { text: "Hallo", width: 66, viewBoxWidth: 107 } as BrushText,
    headline: "Drei Jahre Produkte gestaltet — und inzwischen auch gebaut.",
    lead: "Ich habe nutzerzentrierte Produkte in Hotellerie, B2B-SaaS und E-Commerce gebaut — 0→1-Plattformen, Designsysteme und die unscheinbaren internen Werkzeuge, in denen Menschen den ganzen Tag arbeiten.",
    close:
      "Wohnhaft in Göttingen, mit gültiger deutscher Arbeitserlaubnis und einem M.Sc. in UX Management & Design der PFH. Offen für Rollen in Produkt, UX und Design Engineering in Deutschland und Europa — ein Umzug ist jederzeit möglich.",
    portraitLabel: "Nilesh in den bayerischen Alpen",
    portraitCaption: "Sonne tanken in Bayern ✦ Aug. 2026",
    favourites: {
      text: "Ein paar Favoriten",
      width: 172,
      viewBoxWidth: 280,
    } as BrushText,
    favouritesLabel: "Favoriten",
    categories: ["Bücher", "Filme", "Menschen", "Songs", "Orte"],
    imageLabel: "Bild",
  },

  experiments: {
    title: { text: "Experimente", width: 142, viewBoxWidth: 232 } as BrushText,
    intro:
      "Dinge, die an ein, zwei Abenden mit KI entstanden sind — kleiner als eine Fallstudie, trotzdem veröffentlicht.",
    imageLabel: "Projektbild",
  },

  postcards: {
    title: { text: "Postkarten", width: 150, viewBoxWidth: 244 } as BrushText,
    intro:
      "Postkarten von allen, die hier vorbeigeschaut haben. Zeig der Welt, dass du hier warst — Stadt wählen, unterschreiben, an die Wand hängen.",
    status: "Die ersten Postkarten entstehen gerade",
  },

  journal: {
    title: { text: "Journal", width: 92, viewBoxWidth: 150 } as BrushText,
    intro:
      "Notizen zum Prozess, halbfertige Meinungen und Dinge, die es wert sind, aufgeschrieben zu werden.",
    status: "Die ersten Einträge entstehen gerade",
  },

  chat: {
    title: { text: "Chatbot", width: 92, viewBoxWidth: 150 } as BrushText,
    label: "Mit Bot chatten",
    updated: "Wissen zuletzt aktualisiert · 15. Mai",
    headlineBefore: "Hey — ich bin Nileshs persönlicher ",
    headlineBrush: {
      text: "Chatbot",
      width: 172,
      viewBoxWidth: 93,
    } as BrushText,
    headlineAfter: ".",
    intro:
      "Frag mich zur Arbeit, zum Prozess oder danach, was als Nächstes kommt.",
    promptsLabel: "Frag zum Beispiel",
    prompts: [
      "Erzähl mir von dir",
      "Welche Tools nutzt du?",
      "Was hast du bei Nexsales bewirkt?",
    ],
    you: "Du",
    bot: "Nilesh",
    placeholder: "Frag mich alles",
    send: "Senden",
    thinking: "Denkt nach",
    fallback:
      "Beim Zugriff auf meine Notizen ist etwas schiefgelaufen. Versuch es gleich noch einmal — oder schreib mir, dann antworte ich selbst.",
    exportChat: "Chat exportieren",
    exportChatMark: {
      text: "Chat exportieren",
      width: 145,
      viewBoxWidth: 207,
    } as BrushText,
    exportHeading: "Chat mit Nilesh Suvarna",
    disclaimer:
      "Antworten stammen aus meinen eigenen Notizen — er sagt es, wenn er etwas nicht weiß",
  },

  work: {
    back: "zurück zur Arbeit",
    contents: "Auf dieser Seite",
    details: "Details",
    readAsk: "Lieber auf Englisch lesen?",
    readAction: "Read in English",
    problem: "Problem",
    approach: "Vorgehen",
    outcome: "Ergebnis",
    role: "Rolle",
    team: "Team",
    timeline: "Zeitraum",
    skills: "Stack",
    impact: "Wirkung",
    overview: "Überblick",
    process: "Vorgehen",
    // TODO(de): translate the idea, steps and takeaway labels.
    idea: "The idea",
    why: "Warum ich es gebaut habe",
    steps: "How it works",
    decisions: "Zentrale Entscheidungen",
    takeaway: "What I took from it",
    next: "Nächste Fallstudie",
    nextLead: "Sieh dir an: ",
    exploreLabel: "Bevor du gehst",
    exploreTitle: "Postkarten",
    exploreBody:
      "Lass die Welt wissen, dass du hier warst — wähl deine Stadt, unterschreib sie und häng sie an die Wand.",
  },

  postcardComposer: {
    city: "Von wo du schreibst",
    cityPlaceholder: "Hamburg",
    name: "Unterschrieben",
    namePlaceholder: "Dein Name",
    reroll: "Nochmal",
    message: "Teile einen Gedanken",
    paper: "Papier",
    papers: { aged: "Vergilbt", airmail: "Luftpost", paravion: "Par avion" },
    signatureHint: "Auf der Karte unterschrieben",
    signaturePrompt: "Zum Unterschreiben tippen",
    clear: "Löschen",
    card: {
      cityPlaceholder: "Hamburg",
      namePlaceholder: "Dein Name",
      cardLabel: "Postkarte",
      messageHeader: "Dieser Raum für Mitteilungen",
      addressLabel: "Anschrift",
      postmarkLegend: "Par avion",
      from: "Von",
    },
    required: "Pflichtfeld",
    cityRequired: "Trag ein, von wo du schreibst, bevor du sie abschickst.",
    signReminder: "Vergiss nicht zu unterschreiben, bevor du sie abschickst.",
    start: "Postkarte schreiben",
    backToWall: "← zurück zur Wand",
    post: "An die Wand hängen",
    posting: "Wird gesendet…",
    postFailed: "Das hat nicht geklappt. Versuch es gleich nochmal.",
    postLimited:
      "Das sind schon ein paar Postkarten — in einer Stunde geht die nächste.",
    wallEmpty: "Noch keine Postkarten an der Wand.",
    reviewNote: "Sie kommt sofort an die Wand.",
    wallLabel: "An der Wand",
    flipLabel: "Postkarte umdrehen",
    cursor: {
      city: "Wähl deine Stadt",
      paper: "Schöneres Papier",
      send: "Aufhängen",
    },
  },

  comingSoon: {
    text: "Demnächst",
    width: "min(100%, 260px)",
    viewBoxWidth: 344,
  } as BrushText,

  notFound: {
    heading: {
      text: "Nicht gefunden",
      width: "min(100%, 420px)",
      viewBoxWidth: 590,
    } as BrushText,
    body: "Hier ist noch nichts gebaut",
    back: "← zurück zur Startseite",
  },

  language: {
    label: "Sprache",
    en: "ENG",
    de: "DE",
    marks: {
      en: { text: "ENG", width: 35, viewBoxWidth: 62 } as BrushText,
      de: { text: "DE", width: 21, viewBoxWidth: 38 } as BrushText,
    },
  },
};
