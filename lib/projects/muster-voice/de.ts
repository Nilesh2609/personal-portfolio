import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "muster-voice",
    kind: "side",
    meta: "Kundenprototyp",
    title: "Muster Voice",
    oneLiner:
      "Ich habe eine KI-Rezeption gebaut, die ans Hoteltelefon geht und die Anfrage an den Empfang weitergibt.",
    tags: ["Prototyp", "Retell AI", "Voice"],
    cover: "/plate-voice-cover-de.webp",
    viewed: false,
  },
  page: {
    headline: "Den Empfang entlasten mit einer KI am Hoteltelefon",
    tags: ["1 Wochenende", "Conversation Design", "Voice AI", "Prototyp"],
    hero: {
      kind: "image",
      ratio: "3/2",
      src: "/plate-voice-board-de.webp",
      alt: "Die Rezeptions-Übersicht: offene Anfragen, genutzte Minuten und alle letzten Anrufe",
    },
    context: {
      heading: "Der Empfang ist ein Tresen mit zwei Jobs.",
      emphasis: ["zwei Jobs"],
      body: [
        "Jemand checkt ein, während das Telefon klingelt, und das Telefon verliert jedes Mal. Die meisten dieser Anrufe sind dieselbe Handvoll Fragen: Check-in-Zeit, Parken, Frühstück, ein freies Zimmer im Mai. Eine verpasste Frage macht den Aufenthalt schlechter. Eine verpasste Buchungsanfrage ist Geld, das ins Hotel nebenan geht.",
        "Einem Hotelier verkauft man keinen Sprachagenten mit einer Folie. Also habe ich einen gebaut, den er hören konnte.",
      ],
      note: true,
    },
    design: {
      heading: "Zwei Oberflächen, zwei Zielgruppen.",
      emphasis: ["zwei Zielgruppen"],
      intro:
        "Wer anruft, sieht nie einen Bildschirm: Die Stimme ist die Oberfläche. Der Empfang hat zwischen zwei Gästen nur Sekunden, also muss das Board auf einen Blick lesbar sein.",
      points: [
        {
          label: "Auch die Stimme ist gestaltet",
          body: "Sie beginnt auf Deutsch, wechselt, sobald du Englisch sprichst, und sagt schon im ersten Satz, dass sie eine KI ist. Kein Hinweis, der am Ende nachgeschoben wird.",
        },
        {
          label: "Eine schriftliche Liste dessen, was sie nie sagen darf",
          body: "Keine Preise, keine Verfügbarkeiten, keine Zusagen zu einer Buchung. Alles außerhalb ihrer Aufgabe wird zur Rückrufnotiz statt zur erfundenen Antwort.",
        },
        {
          label: "Das Board zeigt zuerst, was zu tun ist",
          body: "Jede Karte nennt Referenznummer, Art der Anfrage und die wichtigsten Details. Die neueste steht oben und ist hervorgehoben, mit einem schlichten Status wie „gerade eben“.",
        },
        {
          label: "Eine Marke, die sich zurückhält",
          body: "Dunkelrotes Monogramm, warme Neutraltöne und Monospace-Labels für operative Daten. So wirkt es wie ein Teil des Hotels und nicht wie eine Tech-Demo.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-voice-transcript-de.webp",
          alt: "Ein aufgezeichneter Anruf mit geöffnetem Protokoll, Zeile für Zeile",
        },
      ],
    },
    build: {
      heading: "Jedes Werkzeug danach gewählt, was das Erlebnis braucht.",
      emphasis: ["was das Erlebnis braucht"],
      stack: ["Retell AI", "Next.js", "Convex", "Vercel"],
      points: [
        {
          label: "Retell AI führt das Gespräch",
          body: "Es übernimmt Sprache rein und raus. Das Skript, die Regeln und die Liste der Dinge, die sie verweigert, habe ich geschrieben.",
        },
        {
          label: "Convex hält das Board live",
          body: "Endet ein Anruf, wird die Anfrage gespeichert und erscheint in rund drei Sekunden am Empfang, ohne Neuladen. Echtzeit war kein technisches Nice-to-have, sondern das, was die Übergabe vertrauenswürdig macht.",
        },
        {
          label: "Ein Anruf im Browser statt einer Rufnummer",
          body: "Eine echte Nummer kostet Geld und bedeutet, an die Telefonanlage des Hotels zu gehen, bevor überhaupt jemand zugestimmt hat. Der Anruf im Browser beweist dasselbe ohne Risiko.",
        },
        {
          label: "Nur kostenlose Kontingente",
          body: "Auf Next.js und Vercel, damit Zuhören und Neinsagen den Eigentümer nichts kostet.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-voice-demo-de.webp",
          alt: "Die Live-Demo: links anrufen, rechts erscheint die Anfrage",
        },
      ],
    },
    predicted: {
      heading: "Was ein Pilot zeigen müsste.",
      emphasis: ["ein Pilot"],
      intro:
        "In der Demo stand nirgends eine Zahl, weil mir der Ausgangswert für verpasste Anrufe fehlte. Das sind die Ergebnisse, die ich erwarte, und wie ein Pilot sie jeweils prüfen würde.",
      points: [
        {
          label: "Weniger verpasste Anrufe zur Check-in-Zeit",
          body: "Messung: verpasste Anrufe im Telefonprotokoll, vorher gegen Pilotzeitraum.",
        },
        {
          label: "Buchungsanfragen werden erfasst statt verloren",
          body: "Messung: Anteil der Anrufe, die als vollständige Anfrage auf dem Board enden.",
        },
        {
          label: "Schnellere, besser vorbereitete Rückrufe",
          body: "Messung: Anteil der Anfragen, die am selben Tag zurückgerufen werden.",
        },
        {
          label: "Keine erfundenen Antworten",
          body: "Messung: Durchsicht der Gesprächsprotokolle auf Preise, Verfügbarkeiten oder Zusagen, die sie hätte verweigern müssen.",
        },
      ],
    },
  },
};
