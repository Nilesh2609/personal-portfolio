import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "muster-chat",
    kind: "side",
    meta: "Kundenprototyp",
    title: "Muster Chat",
    oneLiner:
      "Ich habe einen Hotel-Chatbot gebaut, der aus den Notizen des Hauses antwortet und zugibt, wenn er etwas nicht weiß.",
    tags: ["Prototyp", "Gemini", "Wissensbasis"],
    cover: "/plate-chat-cover-de.webp",
    viewed: false,
  },
  page: {
    headline:
      "Gästefragen nach Feierabend beantworten, mit einem Bot, der seine Grenzen kennt",
    tags: ["1 Wochenende", "Content Design", "KI-Chatbot", "Prototyp"],
    hero: {
      kind: "image",
      ratio: "3/2",
      src: "/plate-chat-answer-de.webp",
      alt: "Der Chat beantwortet die Frage einer Gästin nach dem Frühstück",
    },
    context: {
      heading: "Gäste fragen um elf Uhr abends, wenn der Empfang schläft.",
      emphasis: ["elf Uhr abends"],
      body: [
        "Frühstückszeiten, Parken, ob der Pool offen ist, wie weit es zum Bahnhof ist. Das steht alles irgendwo auf der Website, was nicht dasselbe ist wie auffindbar. Also wird trotzdem gefragt: per Telefon, am nächsten Morgen, bei jemandem, der es schon vierhundertmal beantwortet hat.",
      ],
      note: true,
    },
    design: {
      heading: "Teil des Hotels, kein angeschraubtes Widget.",
      emphasis: ["kein angeschraubtes Widget"],
      intro:
        "Der Chat nutzt dieselbe Identität wie der Rest der Seite, damit Gäste ihm als dem Hotel vertrauen und nicht als einem fremden Bot.",
      points: [
        {
          label: "Kurze Antworten, die in einem nächsten Schritt enden",
          body: "Jede Antwort schließt mit etwas Konkretem: einem Buchungslink, einer Karte, der Telefonnummer.",
        },
        {
          label: "„Weiß ich nicht“ ist gestaltet, kein Fehler",
          body: "Kann er etwas nicht bestätigen, sagt er das klar und gibt die Telefonnummer weiter. Eine hilfreiche Übergabe statt einer Sackgasse.",
        },
        {
          label: "Preise immer nur „ab“",
          body: "Er nennt einen Ab-Preis und verlinkt die Buchung, verspricht also nie ein Zimmer oder einen Tarif.",
        },
        {
          label: "Die Sprache folgt dem Gast",
          body: "Deutsch oder Englisch, ganz ohne Umschalter.",
        },
        {
          label: "Die eigentliche Designarbeit ist der Inhalt",
          body: "Eine Markdown-Datei pro Thema, dazu eine eigene Datei mit dem, was er nicht raten darf. Zu entscheiden, was das Hotel sicher weiß, was nur halb und was es nie sagen darf, war der größte Teil der Arbeit.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-chat-welcome-de.webp",
          alt: "Der Einstieg: das Zeichen des Hotels und die Fragen, die Gäste wirklich stellen",
        },
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-chat-handover-de.webp",
          alt: "Der Chat sagt, dass er die Verfügbarkeit nicht prüfen kann, und übergibt an die Rezeption",
        },
      ],
    },
    build: {
      heading: "Einfach genug, dass das Hotel ihn selbst pflegen kann.",
      emphasis: ["selbst pflegen kann"],
      stack: ["Gemini", "Groq", "Vercel AI SDK", "Next.js"],
      points: [
        {
          label: "Markdown als Wissensbasis",
          body: "Das Team ändert das Wissen des Bots, indem es einen Satz in einer Textdatei bearbeitet, ganz ohne Code.",
        },
        {
          label: "Keine Vektordatenbank",
          body: "Das ganze Hotel passt in den Prompt. Eine Suchschicht wäre eine weitere Sache, die still danebenliegen kann.",
        },
        {
          label: "Zwei Modelle, ein Rückfall",
          body: "Gemini antwortet. Ist das kostenlose Kontingent aufgebraucht, übernimmt Groq, und der Gast merkt nichts davon.",
        },
        {
          label: "Zwanzig Fragen nach jeder Änderung",
          body: "Ein Testskript stellt nach jeder Bearbeitung dieselben zwanzig Fragen, auch die, die er verweigern muss. So weiß ich, dass eine Änderung nichts kaputt gemacht hat. Am 28.10.2026 bestand der Prototyp alle 20.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-chat-phone-de.webp",
          alt: "Derselbe Chat auf dem Handy, wo die meisten Gäste ihm begegnen",
        },
      ],
    },
    predicted: {
      heading: "Was ein Pilot zeigen müsste.",
      emphasis: ["ein Pilot"],
      intro:
        "Das sind die Ergebnisse, die ich erwarte, und wie ein Pilot sie jeweils prüfen würde.",
      points: [
        {
          label: "Weniger wiederkehrende Fragen am Empfang",
          body: "Messung: telefonische Fragen zu Themen, die der Bot abdeckt, vorher gegen Pilotzeitraum.",
        },
        {
          label: "Gäste bekommen Antworten, wenn niemand am Tresen steht",
          body: "Messung: Anteil der Fragen am Abend und in der Nacht, die ohne Übergabe beantwortet werden.",
        },
        {
          label: "Lücken im Wissen werden sichtbar",
          body: "Messung: das Protokoll der „Weiß ich nicht“-Antworten, das genau zeigt, was das Hotel ergänzen sollte.",
        },
        {
          label: "Keine erfundenen Preise oder Zusagen",
          body: "Messung: das 20-Fragen-Skript besteht nach jeder Änderung 20 von 20.",
        },
      ],
    },
  },
};
