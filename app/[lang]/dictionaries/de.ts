import type { BrushText } from "@/lib/i18n";
import { cursor } from "./cursor/de";
import type { Dictionary } from "./en";

export const dictionary: Dictionary = {
  tagline: "Produktdesigner, der es nicht beim Entwurf lässt.",
  wipBanner: "Aus dem Englischen übersetzt – nicht jedes Wort sitzt",

  profile: {
    role: "KI-Produktdesigner",
    intro:
      "Angetrieben von der Leidenschaft, eine bessere Zukunft zu gestalten — ich glaube, Design schafft Kultur, Kultur prägt Werte, und Werte bestimmen unsere Zukunft.",
    previously: {
      lead: "Zuletzt @ einem 4-Sterne-Hotel",
      cta: "auf der Suche nach dem nächsten Kapitel",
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
      "Mit meinem Bot chatten",
    ],
    latestLogs: {
      text: "Letzte Logs",
      width: 142,
      viewBoxWidth: 232,
    } as BrushText,
    logsEmpty:
      "Noch nichts protokolliert — die ersten Journal-Einträge entstehen gerade.",
    logs: [
      {
        kind: "Case Study",
        label: "Drei KI-Prototypen fürs Hotel stehen jetzt in den Experimenten",
      },
      {
        kind: "Prototyp",
        label: "Ein Tippen an der Tür statt eines Zettels für fünfzig Leute",
      },
      {
        kind: "Text",
        label: "Die nileshai-Case-Study neu geschrieben, weniger nach Roboter",
      },
    ],
    viewAll: "Alle ansehen",
    viewAllMark: {
      text: "Alle ansehen",
      width: 106,
      viewBoxWidth: 152,
    } as BrushText,
    homeLabel: "Startseite",
    menu: "Menü",
    close: "Schließen",
    skipToContent: "Zum Inhalt springen",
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
      { text: "Mit meinem Bot chatten", width: 211, viewBoxWidth: 303 },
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
      "© Nilesh Suvarna {year}",
      "alle Rechte vorbehalten",
      "von Hand gemacht",
      "erstellt in Deutschland",
    ],
  },

  home: { caseImage: "Fallstudien-Bild" },

  cursor,

  about: {
    hello: { text: "Hallo", width: 66, viewBoxWidth: 107 } as BrushText,
    headline: "Drei Jahre im Design, inzwischen baue ich auch selbst.",
    lead: "Ich habe nutzerzentrierte Produkte in der Hotellerie, im B2B-SaaS-Bereich und im E-Commerce gebaut — 0→1-Plattformen, Designsysteme und die unscheinbaren internen Werkzeuge, in denen Menschen den ganzen Tag arbeiten.",
    close:
      "Zu Hause in Göttingen, mit gültiger deutscher Arbeitserlaubnis und einem M.Sc. in UX Management & Design von der PFH. Offen für Positionen im Produkt-, UX- und Design-Engineering-Bereich in Deutschland und Europa. Ein Umzug ist jederzeit möglich.",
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
    more: "Längere Einträge kommen noch",
  },

  chat: {
    title: { text: "Chatbot", width: 92, viewBoxWidth: 150 } as BrushText,
    label: "Mit meinem Bot chatten",
    updated: "Wissen zuletzt aktualisiert · {date}",
    headlineBefore: "Hey — ich bin Nileshs persönlicher ",
    headlineBrush: {
      text: "Chatbot",
      width: 172,
      viewBoxWidth: 93,
    } as BrushText,
    headlineAfter: ".",
    intro:
      "Frag nach der Arbeit, dem Prozess oder danach, was als Nächstes kommt.",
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
    back: "zurück zu den Arbeiten",
    backToExperiments: "zurück zu den Experimenten",
    backToExperimentsMark: {
      text: "zurück zu den Experimenten",
      width: 247,
      viewBoxWidth: 351,
    } as BrushText,
    pending:
      "Hotel Muster ist ein Platzhaltername. Das echte Hotel bleibt ungenannt, bis der Eigentümer zustimmt.",
    backMark: {
      text: "zurück zu den Arbeiten",
      width: 204,
      viewBoxWidth: 290,
    } as BrushText,
    contents: "Auf dieser Seite",
    details: "Details",
    readAsk: "Lieber auf Englisch lesen?",
    readAction: "Read in English",
    readActionMark: {
      text: "Read in English",
      width: 131,
      viewBoxWidth: 187,
    } as BrushText,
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
    context: "Kontext",
    design: "Design: visuelle Identität",
    build: "Build: Technik und ihr Einsatz",
    predicted: "Erwartetes Ergebnis",
    idea: "Die Idee",
    why: "Warum ich es gebaut habe",
    steps: "So funktioniert es",
    decisions: "Zentrale Entscheidungen",
    takeaway: "Was ich mitgenommen habe",
    next: "Nächste Fallstudie",
    nextLead: "Als Nächstes: ",
    exploreLabel: "Bevor du gehst",
    exploreTitle: "Postkarten",
    exploreBody:
      "Zeig, dass du hier warst — wähl deine Stadt, unterschreib die Karte und häng sie an die Wand.",
  },

  postcardComposer: {
    city: "Woher du schreibst",
    cityPlaceholder: "Hamburg",
    name: "Unterschrieben",
    namePlaceholder: "Dein Name",
    reroll: "Nochmal",
    message: "Schreib einen Gedanken",
    paper: "Papier",
    papers: { aged: "Vergilbt", airmail: "Luftpost", paravion: "Par avion" },
    signatureHint: "Auf der Karte unterschrieben",
    signaturePrompt: "Zum Unterschreiben tippen",
    clear: "Löschen",
    card: {
      cityPlaceholder: "Hamburg",
      namePlaceholder: "Dein Name",
      cardLabel: "Postkarte",
      messageHeader: "Raum für Mitteilungen",
      addressLabel: "Anschrift",
      postmarkLegend: "Par avion",
      from: "Von",
    },
    required: "Pflichtfeld",
    charactersLeft: "noch {n} Zeichen",
    signatureOptional:
      "Die Unterschrift ist optional und wird mit Maus oder Finger gezeichnet.",
    cityRequired:
      "Trag ein, woher du schreibst, bevor du die Karte abschickst.",
    signReminder:
      "Vergiss nicht zu unterschreiben, bevor du die Karte abschickst.",
    start: "Postkarte schreiben",
    startMark: {
      text: "Postkarte schreiben",
      width: 171,
      viewBoxWidth: 244,
    } as BrushText,
    backToWall: "← zurück zur Wand",
    backToWallMark: {
      text: "← zurück zur Wand",
      width: 181,
      viewBoxWidth: 259,
    } as BrushText,
    post: "An die Wand hängen",
    postMark: {
      text: "An die Wand hängen",
      width: 173,
      viewBoxWidth: 247,
    } as BrushText,
    posting: "Wird gesendet…",
    postingMark: {
      text: "Wird gesendet…",
      width: 144,
      viewBoxWidth: 206,
    } as BrushText,
    postFailed: "Das hat nicht geklappt. Versuch es gleich nochmal.",
    postLimited:
      "Das sind schon ein paar Postkarten — in einer Stunde geht die nächste.",
    wallEmpty: "Noch keine Postkarten an der Wand.",
    reviewNote: "Die Karte kommt sofort an die Wand.",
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
    body: "Hier ist noch nichts entstanden",
    back: "← zurück zur Startseite",
  },

  legal: {
    credits: "Bildnachweise",
    creditsPage: {
      title: { text: "Bildnachweise", width: 168, viewBoxWidth: 274 },
      intro:
        "Einige Fotografien auf der Seite Über mich stammen von anderen und stehen unter einer Creative-Commons-Lizenz. Die Lizenz verlangt, die Urheberin oder den Urheber zu nennen — hier sind sie.",
      heading: "Fotografien",
      note: "Alles andere auf dieser Seite — die Texte, die Zeichnungen, der Code — ist von mir.",
    },
    privacy: "Datenschutz",
    impressum: "Impressum",
    updated: "Zuletzt geändert · {date}",
  },

  language: {
    label: "Sprache",
    en: "EN",
    de: "DE",
    marks: {
      en: { text: "EN", width: 21, viewBoxWidth: 38 } as BrushText,
      de: { text: "DE", width: 21, viewBoxWidth: 38 } as BrushText,
    },
  },
};
