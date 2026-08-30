import type { BrushText } from "@/lib/i18n";
import type { Dictionary } from "./en";

export const dictionary: Dictionary = {
  tagline: "Produktdesigner, der die Sache auch zu Ende baut.",

  profile: {
    role: "Produktdesigner & Design Engineer",
    intro:
      "Ich bin Designer und baue am liebsten selbst — meist 0→1-Produkte und die Systeme, die sie beim Wachsen zusammenhalten.",
    previously: "Zuletzt @Rennschuh GmbH — auf der Suche nach dem Nächsten",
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
      "Spielwiese",
      "Journal",
      "Mit Bot chatten",
    ],
    latestLogs: {
      text: "Letzte Logs",
      width: 142,
      viewBoxWidth: 232,
    } as BrushText,
    logs: [
      { kind: "Event", label: "Everit besucht" },
      { kind: "Text", label: "Artikel — über Zurückhaltung" },
      { kind: "News", label: "Neuer Job" },
    ],
    viewAll: "Alle ansehen",
    viewAllMark: { text: "Alle ansehen", width: 106, viewBoxWidth: 152 } as BrushText,
    homeLabel: "Startseite",
    menu: "Menü",
    close: "Schließen",
  },

  footer: {
    quote: ["Mit Leidenschaft für eine", "bessere Zukunft gestalten."],
    work: "Arbeit",
    caseStudies: "Fallstudien",
    caseStudiesMark: { text: "Fallstudien", width: 94, viewBoxWidth: 134 } as BrushText,
    playgroundMark: { text: "Spielwiese", width: 88, viewBoxWidth: 127 } as BrushText,
    elsewhere: "Anderswo",
    time: "Zeit",
    copyright:
      "© Nilesh Suvarna 2026 · alle Rechte vorbehalten · von Hand gemacht · erstellt in Deutschland",
  },

  home: { caseImage: "Fallstudien-Bild" },

  about: {
    hello: { text: "Hallo", width: 66, viewBoxWidth: 107 } as BrushText,
    headline: "Langsam bauen, bewusst veröffentlichen.",
    lead: "Angefangen habe ich im Grafikdesign, dann kam Produkt — geblieben bin ich wegen des Moments, in dem aus einer groben Idee etwas wird, das Menschen täglich benutzen.",
    close:
      "Heute teile ich meine Zeit zwischen Designsystemen, Frontend-Handwerk und langen Spaziergängen, bei denen das eigentliche Denken passiert.",
    portraitLabel: "Porträt · 5:4",
    portraitCaption: {
      text: "Studio, später Nachmittag — durch echte Fotos ersetzen",
      width: "min(100%, 470px)",
      viewBoxWidth: 860,
    } as BrushText,
    favourites: {
      text: "Ein paar Favoriten",
      width: 172,
      viewBoxWidth: 280,
    } as BrushText,
    favouritesLabel: "Favoriten",
    categories: ["Bücher", "Filme", "Menschen", "Produkte", "Orte"],
    imageLabel: "Bild",
  },

  experiments: {
    title: { text: "Experimente", width: 142, viewBoxWidth: 232 } as BrushText,
    intro:
      "Dinge, die an ein, zwei Abenden mit KI entstanden sind — kleiner als eine Fallstudie, trotzdem veröffentlicht.",
    imageLabel: "Projektbild",
  },

  playground: {
    title: { text: "Spielwiese", width: 132, viewBoxWidth: 215 } as BrushText,
    intro:
      "Kleine Experimente, unfertige Ideen und Dinge aus einem Wochenende — bewusst lose gehalten.",
    status: "Wird gerade gebaut",
  },

  journal: {
    title: { text: "Journal", width: 92, viewBoxWidth: 150 } as BrushText,
    intro:
      "Notizen zum Prozess, halbfertige Meinungen und Dinge, die es wert sind, aufgeschrieben zu werden.",
    status: "Die ersten Einträge entstehen gerade",
  },

  chat: {
    label: "Mit Bot chatten",
    headlineBefore: "Hey — ich bin Nileshs persönlicher ",
    headlineBrush: { text: "Chatbot", width: 172, viewBoxWidth: 93 } as BrushText,
    headlineAfter: ".",
    intro:
      "Frag mich zur Arbeit, zum Prozess oder danach, was als Nächstes kommt.",
    interfaceLabel: "Chat-Interface",
    placeholder: "Platzhalter — separat in Claude Code gebaut",
    disclaimer:
      "Antworten stammen aus meinen eigenen Notizen — er sagt es, wenn er etwas nicht weiß",
  },

  work: {
    back: "← zurück zur Arbeit",
    problem: "Problem",
    approach: "Vorgehen",
    outcome: "Ergebnis",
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
