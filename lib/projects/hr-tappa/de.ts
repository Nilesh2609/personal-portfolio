import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "hr-tappa",
    kind: "side",
    meta: "Kundenprototyp",
    title: "HR-Tappa",
    oneLiner:
      "Ich habe den Stundenzettel für fünfzig Leute durch einen Aufkleber an der Tür ersetzt.",
    tags: ["Prototyp", "Convex", "Arbeitszeitgesetz"],
    cover: "/plate-tappa-cover-de.webp",
    viewed: false,
  },
  page: {
    headline:
      "Zeiterfassung für fünfzig Hotelkräfte, vereinfacht auf ein Tippen an der Tür",
    tags: ["3 Wochen", "Service Design", "B2B-Tool", "Pilot"],
    hero: {
      kind: "image",
      ratio: "3/2",
      src: "/plate-tappa-dashboard-de.webp",
      alt: "Die Übersicht der Leitung: wer gerade da ist und was Aufmerksamkeit braucht",
    },
    context: {
      heading:
        "Ein Stundenzettel aus Papier funktioniert prima, bis ihn jemand zusammenrechnen muss.",
      emphasis: ["zusammenrechnen"],
      body: [
        "Fünfzig Leute schreiben ihre Stunden auf einen Zettel an der Tür. Am Monatsende tippt das jemand in Excel, telefoniert den Lücken hinterher und entziffert die Handschrift. Niemand schummelt. Die Zahlen sind einfach falsch, sobald sie gebraucht werden.",
        "Das Haus sind zwei Betriebe, ein Gasthaus und das Hotel, und die Leute wechseln unter der Woche dazwischen. Die Frage ist also nicht nur, wie viele Stunden jemand gearbeitet hat. Sondern wo. Ich habe das als Prototyp gebaut, um herauszufinden, ob ein Tippen an der Tür den Zettel ersetzen kann, ohne dass jemand etwas lernen muss.",
      ],
      note: true,
    },
    design: {
      heading: "Zwei Nutzergruppen, zwei sehr verschiedene Momente.",
      emphasis: ["zwei sehr verschiedene Momente"],
      points: [
        {
          label: "Das Team: ein Blick an der Tür",
          body: "Ein dunkler Handy-Screen mit einer großen Uhrzeit und einem klaren „Eingestempelt“, lesbar in einer Sekunde, mit der Jacke halb an.",
        },
        {
          label: "Die Leitung: alles, was eine Entscheidung braucht",
          body: "Eine helle Tabelle zeigt, wer gerade da ist, wo und seit wann. Ein Tag über zehn Stunden wird rot markiert und muss von einem Menschen bestätigt werden, nie still auf ein legales Maß gestutzt.",
        },
        {
          label: "Korrekturen, die eine Spur hinterlassen",
          body: "Jede Korrektur verlangt einen Grund und behält, was vorher dastand. So muss sich niemand wie eine Ermittlerin fühlen, wenn ein Ausstempeln vergessen wurde.",
        },
        {
          label: "Dieselbe zurückhaltende Identität",
          body: "Damit es sich wie das eigene Werkzeug des Hotels anfühlt.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-tappa-me-de.webp",
          alt: "Die Ansicht fürs Team auf Deutsch: Stempelstatus, Stunden der Woche und des Monats, dazu der Kalender",
        },
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-tappa-me-en.webp",
          alt: "Dieselbe Ansicht auf Englisch, für alle im Team, die kein Deutsch lesen",
        },
      ],
    },
    build: {
      heading: "So gebaut, dass nichts still danebengehen kann.",
      emphasis: ["still danebengehen"],
      stack: ["Next.js", "Convex", "Clerk", "Vercel"],
      points: [
        {
          label: "Ein Aufkleber statt einer App",
          body: "Auf dem NFC-Sticker steht ein ganz normaler Weblink, den das Handy selbst öffnet. Keine Installation, keine Berechtigungsabfrage, und es läuft auf einem sechs Jahre alten Android.",
        },
        {
          label: "Die Zeit kommt vom Server",
          body: "Convex speichert jedes Stempeln mit der Serverzeit, nie mit der des Handys. Eine falsch gestellte Uhr verschiebt keine Schicht um eine Minute. Dieselbe Verbindung hält die Liste „gerade da“ aktuell.",
        },
        {
          label: "Clerk für die Anmeldung",
          body: "Damit Team und Leitung jeweils nur sehen, was sie sehen sollen.",
        },
        {
          label: "Nichts wird je gelöscht",
          body: "Eine entfernte Schicht ist ausgeblendet, nicht weg, und jede Änderung hält fest, wer sie wann und warum gemacht hat. Wenn die Stunden je angezweifelt werden, ist die Historie die Antwort.",
        },
      ],
      stackMedia: true,
      media: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-tappa-schedule-de.webp",
          alt: "Die Woche je Standort geplant, verpasste Schichten rot umrandet",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-tappa-timesheet-de.webp",
          alt: "Die Stundenliste einer Abrechnungsperiode, verpasste Schichten markiert, mit Excel-Export",
        },
      ],
    },
    predicted: {
      heading: "Was der Pilot gerade prüft.",
      emphasis: ["der Pilot"],
      intro:
        "Die Dienstplan-App läuft neben dem Papierzettel, sodass sich derselbe Monat direkt vergleichen lässt.",
      points: [
        {
          label:
            "Der Monatsabschluss schrumpft von stundenlangem Tippen auf einen Export",
          body: "Messung: Zeit für die Vorbereitung der Lohnstunden, Papier gegen App.",
        },
        {
          label: "Weniger Lücken erreichen die Lohnabrechnung",
          body: "Messung: fehlende Ausstempelungen, die am Monatsende noch offen sind.",
        },
        {
          label: "Tage über zehn Stunden fallen am selben Tag auf",
          body: "Messung: markierte und bestätigte Tage gegen Tage, die auf Papier erst später auffielen.",
        },
        {
          label: "Das Team nutzt es wirklich",
          body: "Messung: Anteil der Schichten, die in der App statt auf dem Zettel landen.",
        },
      ],
    },
  },
};
