import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "partypop",
    kind: "side",
    meta: "Nebenprojekt",
    title: "Partypop",
    oneLiner:
      "Ich habe einen Party-Planer gebaut, der aus 10 kurzen Fragen in unter einer Minute einen kompletten Plan macht.",
    highlight: "in unter einer Minute",
    tags: ["Nebenprojekt", "Cursor", "Idea Browser", "Live"],
    cover: "/cover-partypop.webp",
    viewed: false,
  },
  page: {
    headline: "Die Überforderung aus der Kinderparty nehmen",
    tags: ["Allein gebaut", "Vibe Coding", "Partyplanung", "Live"],
    link: {
      label: "Partypop ansehen",
      href: "https://party-pop-nine.vercel.app/",
    },
    lead: "Ein Party-Planer für beschäftigte Eltern. Aus 10 kurzen Fragen macht Partypop in unter einer Minute Checkliste, Einkaufsliste, Tagesablauf und lokale Dienstleister-Ideen — vom „wir sollten was machen“ bis zum Partytag.",
    role: ["Allein — Design + Vibe Coding"],
    skills: ["Cursor", "Claude Code", "Convex", "Clerk", "GitHub", "Vercel"],
    summary: [
      {
        label: "Problem",
        name: "Planen auf leerer Seite",
        body: "Einen Kindergeburtstag zu organisieren heißt, Gästelisten, Motto, Dienstleister und Zeitplan gleichzeitig zu jonglieren. Für genau diese Aufgabe gab es kein Werkzeug, also begann jede Party mit einer leeren Seite.",
      },
      {
        label: "Lösung",
        name: "Zehn Fragen, ein Plan",
        body: "Ich habe Partypop durchgängig mit KI-gestützten Werkzeugen gestaltet und gebaut. Eltern beantworten 10 kurze Fragen zu Motto, Datum, Gästezahl und Budget und bekommen einen maßgeschneiderten Plan, den sie abhaken, anpassen und teilen können.",
      },
      {
        label: "Ergebnis",
        name: "Ein Plan in unter einer Minute",
        body: "Partypop ist live. Eltern kommen in unter einer Minute von der leeren Seite zu einem Plan, den sie teilen können — und der sich in Echtzeit aktualisiert, während sie abhaken und anpassen.",
      },
    ],
    decisions: [
      {
        label: "Geführt statt leere Seite",
        body: "Eltern beantworten 10 kurze Fragen, statt vor einem leeren Planer zu sitzen — das nimmt die Überforderung beim Einstieg.",
      },
      {
        label: "Ein echter Plan statt einer Vorlage",
        body: "Die Antworten werden zu maßgeschneiderter Checkliste, Einkaufsliste, Tagesablauf und lokalen Dienstleister-Ideen, alles an einem Ort.",
      },
      {
        label: "Klare Sprache durchgehend",
        body: "Der Ablauf liest sich so, wie Eltern über die Party sprechen, und Einkäufe sind nach Kategorien gruppiert — keine Tabellen zum Entziffern.",
      },
    ],
  },
};
