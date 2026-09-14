import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "hotel-rennschuh",
    kind: "case",
    meta: "Werkstudent",
    title: "Hotel Rennschuh",
    oneLiner:
      "Ich habe Website und Buchungsstrecke eines lokalen Hotels neu gestaltet — dauerhaft mit einem NPS über 50.",
    highlight: "NPS über 50",
    tags: ["Modernisierung", "Founding Designer", "Live"],
    cover: "/cover-hotel-rennschuh.webp",
    viewed: true,
  },
  page: {
    slug: "hotel-rennschuh",
    hero: {
      headline:
        "Lokale Unternehmen durch bessere digitale Erlebnisse stärken",
      tags: [
        "9 Monate",
        "Modernisierung",
        "Founding Designer",
        "Buchungsstrecke",
        "Visual Design",
      ],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-hotel-rennschuh.webp",
        alt: "Die neu gestaltete Website des Hotel Rennschuh",
      },
      link: {
        label: "Live ansehen",
        href: "https://www.rennschuh.de/",
        mark: { text: "Live ansehen", width: 109, viewBoxWidth: 155 },
      },
    },
    product: {
      label: "Kunde",
      name: "Hotel Rennschuh",
      body: "Ein 4-Sterne-Business- und Freizeithotel in Göttingen mit über 100 Zimmern und Tagungsräumen. Die neue Website und Buchungsstrecke folgen der Art, wie Gäste tatsächlich entscheiden — damit mehr Besucher direkt buchen.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Hotelwebsite ∙ Buchungsstrecke" },
        { label: "Rolle", value: "UX/UI-Designer (Werkstudent)" },
        {
          label: "Team",
          value:
            "Product Owner des Hotels ∙ betreuender Professor ∙ Content & Fotografie ∙ Entwicklung",
        },
        {
          label: "Umfang",
          value:
            "Recherche ∙ Informationsarchitektur ∙ Buchungsstrecke ∙ visuelles Design",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Eine veraltete Eingangstür",
        body: "Die Website des Hotels wirkte veraltet und verwandelte Besucher kaum in Direktbuchungen. Der Weg zur Buchung war unklar und passte nicht dazu, wie Gäste tatsächlich entscheiden.",
      },
      {
        label: "Lösung",
        name: "Eine Strecke aus echten Daten",
        body: "Ich habe Wettbewerbsrecherche, Gap-Analyse und die eigenen Buchungsdaten des Hotels in ein neues Navigationsmodell übersetzt und die Buchungsstrecke durchgängig neu gestaltet.",
      },
      {
        label: "Ergebnis",
        name: "Mehr Buchungen, zufriedene Gäste",
        body: "Nachdem ich Eigentümer und Team zu UX und Conversion geschult hatte, stiegen die Onlinebuchungen um 36 %, und der NPS lag dauerhaft über 50. Das Design ging an die Entwicklung und mündete in meine Masterarbeit.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "36 %",
          label: "Mehr Onlinebuchungen",
          caption:
            "Nach Schulungen der Eigentümer und des Teams zu UX und Conversion",
        },
        {
          figure: "50+",
          label: "Net Promoter Score",
          caption: "Dauerhaft über 50",
        },
        {
          figure: "20 %",
          label: "Schnellere Umsetzung",
          caption:
            "Durch klare Anforderungen mit Eigentümern, Entwicklung und Team",
        },
      ],
    },
    context: {
      label: "Kontext",
      heading:
        "Das Hotel Rennschuh ist ein 4-Sterne-Hotel für Geschäfts- und Freizeitreisende in Göttingen.",
      emphasis: ["4-Sterne-Hotel", "Geschäfts- und Freizeitreisende"],
      body: [
        "Und es hat über 100 Zimmer und seine Tagungsräume zu füllen. Die Website sollte neugierige Besucher in Direktbuchungen verwandeln — doch sie wirkte veraltet und blieb dahinter zurück.",
        "Ich kam als Werkstudent dazu und habe neun Monate lang die Buchungsstrecke mit dem Product Owner des Hotels neu gebaut, begleitet von einem Professor, bevor das Design an die Entwicklung ging.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "Gäste besuchten die Website, buchten aber nicht. Sie wirkte veraltet, und die Strecke folgte nicht der Entscheidung der Gäste.",
      emphasis: ["buchten aber nicht", "Entscheidung der Gäste"],
      body: "Die digitale Eingangstür des Hotels arbeitete gegen das Haus. Das stand im Weg:",
      painPoints: [
        "Eine Bildsprache, die nicht mehr zu einem 4-Sterne-Hotel passte",
        "Eine Buchungsstrecke, der man schwer folgen konnte",
        "Ein Weg zur Buchung, der nicht zur Entscheidung der Gäste passte",
      ],
    },
    goals: {
      label: "Ziele + Nordstern",
      heading:
        "Die Buchungsstrecke entlang der Entscheidung der Gäste neu bauen, damit mehr Besucher direkt buchen.",
      emphasis: ["Entscheidung der Gäste", "direkt buchen"],
      items: [
        {
          lead: "Besucher gewinnen",
          body: "Mehr Besucher der Website in Direktbuchungen verwandeln.",
        },
        {
          lead: "Dem Gast folgen",
          body: "Die Buchungsstrecke daran ausrichten, wie Gäste tatsächlich entscheiden.",
        },
        {
          lead: "Den Anspruch zeigen",
          body: "Die visuelle Sprache auf ein 4-Sterne-Niveau heben.",
        },
        {
          lead: "Realistisch bleiben",
          body: "Jede Entscheidung für das Team tragfähig halten, das das Hotel täglich betreibt.",
        },
      ],
    },
    process: {
      label: "Prozess + zentrale Erkenntnisse",
      heading:
        "Ich habe Wettbewerbsrecherche, Marktrecherche und eine Gap-Analyse gemacht und die Buchungsdaten des Hotels gelesen, um zu finden, wo die Erfahrung bricht.",
      emphasis: ["Gap-Analyse", "Buchungsdaten"],
      insights: [
        {
          lead: "Erkenntnis 1: Aus dem Takt",
          body: "die Buchungsstrecke folgte nicht der Reihenfolge, in der Gäste entscheiden, deshalb wirkte der Weg zur Buchung unklar.",
        },
        {
          lead: "Erkenntnis 2: Der Eindruck zählt",
          body: "die veraltete Bildsprache passte nicht zu dem 4-Sterne-Erlebnis, das das Hotel tatsächlich bietet.",
        },
        {
          lead: "Erkenntnis 3: Die Daten wissen es",
          body: "die Buchungsdaten, zusammen mit den Geschäftszielen gelesen, zeigten einen klareren Aufbau der Seite.",
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading:
        "Eine neu gestaltete Website mit Buchungsstrecke, gebaut auf den eigenen Daten des Hotels, die Gäste vom ersten Besuch bis zur Direktbuchung führt.",
      emphasis: ["Buchungsstrecke", "Direktbuchung"],
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Das Navigationsmodell",
          benefit: "gebaut aus den eigenen Buchungsdaten des Hotels",
          body: "Statt zu raten, wie Gäste ein Zimmer suchen, habe ich Buchungsdaten und Geschäftsziele des Hotels in ein neues Navigationsmodell übersetzt. Es ordnet die Seite nach den Entscheidungen, die Gäste auf dem Weg zur Buchung treffen.",
        },
        {
          headline: "Die Buchungsstrecke",
          benefit: "weniger Reibung auf dem Weg zur Buchung",
          body: "Ich habe die Buchungsstrecke in Figma durchgängig neu gestaltet, mit Konzept-Prototypen in Replit, und die Navigation vereinfacht, um die Reibung zwischen Ankunft auf der Seite und bestätigtem Aufenthalt zu verringern.",
        },
        {
          headline: "Die 4-Sterne-Bildsprache",
          benefit: "eine Website, die aussieht, wie sich das Hotel anfühlt",
          body: "Ich habe die visuelle Sprache auf ein 4-Sterne-Niveau gehoben und jeden Screen mit dem Hotelteam geprüft, damit das Design im Alltag des Hauses tragfähig bleibt.",
        },
      ],
    },
    closing: {
      line: "Und die Gäste des Hotel Rennschuh fanden ihre Zimmer und buchten sie fortan direkt.",
      signOff: "fin.",
    },
  },
};
