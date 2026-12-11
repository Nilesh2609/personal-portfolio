import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "hotel-rennschuh",
    kind: "case",
    meta: "Werkstudent",
    title: "Hotel Rennschuh",
    oneLiner:
      "Ich habe Website und Buchungsstrecke eines lokalen Hotels neu gestaltet — die Buchung braucht jetzt drei statt fünf Klicks.",
    highlight: "drei statt fünf Klicks",
    tags: ["Modernisierung", "Digitale Präsenz", "Live"],
    cover: "/cover-hotel-rennschuh.webp",
    viewed: true,
  },
  page: {
    slug: "hotel-rennschuh",
    overviewLabel: "Überblick",
    hero: {
      headline: "Lokale Unternehmen durch bessere digitale Erlebnisse stärken",
      tags: [
        "9 Monate",
        "Modernisierung",
        "Digitale Präsenz",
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
      label: "Produkt",
      name: "Hotelwebsite",
      body: "Ein 4-Sterne-Business- und Freizeithotel in Göttingen, mit über 100 Zimmern und Tagungsräumen. Ich habe Website und Buchungsstrecke daran ausgerichtet, wie Gäste Entscheidungen treffen — damit mehr Besucher direkt buchen.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Website (Mobile First)" },
        { label: "Rolle", value: "UX-Designer (Werkstudent)" },
        {
          label: "Team",
          value: "Inhaber ∙ Professor (Betreuung) ∙ Fotografie ∙ Entwicklung",
        },
        {
          label: "Umfang",
          value:
            "Lokale Marktrecherche ∙ Informationsarchitektur & Überarbeitung der Buchungsstrecke ∙ Visuelles Redesign",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Eine digitale Lücke.",
        body: "Die veraltete Website des Hotels fiel hinter die lokale Konkurrenz zurück und spiegelte das Erlebnis vor Ort nicht mehr wider.",
      },
      {
        label: "Lösung",
        name: "Rund um die Gäste gestaltet.",
        body: "Ich habe Marktrecherche, Gap-Analyse und die eigenen Daten des Hotels genutzt, um Navigation, Bildsprache und Buchungsstrecke neu zu denken.",
      },
      {
        label: "Ergebnis",
        name: "Weniger Schritte. Klarere Entscheidungen.",
        body: "Das Redesign brachte das digitale Erlebnis näher an das Hotel selbst und hilft Gästen, das Wichtige zu finden und leichter zu buchen.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "5 → 3",
          label: "Klicks bis zur Buchung",
          caption:
            "Die neue Buchungsstrecke führt Gäste in drei statt fünf Klicks von der Zimmerwahl zur Bestätigung.",
        },
        {
          figure: "1.",
          label: "Designer im Hotel",
          caption:
            "Ich war der erste Designer des Hotels, direkt mit dem Inhaber und begleitet von meinem Professor.",
        },
        {
          figure: "9 Monate",
          label: "Von der Recherche zur Übergabe",
          caption:
            "Von Marktrecherche und Gap-Analyse bis zum kompletten Redesign, übergeben an die Entwickler.",
        },
      ],
    },
    context: {
      label: "Kontext",
      heading:
        "Das Hotel Rennschuh hatte mehr zu bieten, als seine Website zeigte.",
      emphasis: ["mehr zu bieten"],
      body: [
        "Das Hotel in Göttingen empfängt Geschäfts- wie Freizeitreisende. Neben über 100 Zimmern hat es auch Tagungsräume zu füllen.",
        "Doch die Website machte es dem Hotel schwerer, sein Angebot zu vermitteln und aus Interesse Direktbuchungen zu machen.",
        "Ich kam als erster Designer des Hotels dazu und habe neun Monate mit dem Inhaber gearbeitet, begleitet von meinem Professor an der Hochschule, bevor das Design an die Entwicklung ging.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "Gäste brauchten länger, um sich zu entscheiden.",
      emphasis: ["länger, um sich zu entscheiden"],
      body: [
        "Die Website wirkte veraltet, doch das Problem ging über das Aussehen hinaus. Das Buchungserlebnis spiegelte nicht wider, wie Gäste tatsächlich einen Aufenthalt auswählen.",
        "Drei Dinge standen im Weg:",
      ],
      painPoints: [
        "Das visuelle Erlebnis passte nicht mehr zu einem 4-Sterne-Hotel.",
        "Die Buchungsstrecke erzeugte unnötige kognitive Belastung.",
        "Der Weg zur Buchung spiegelte nicht die unterschiedlichen Prioritäten wider, die Gäste mitbringen.",
      ],
      after:
        "Vor Ort bot das Hotel ein stärkeres Erlebnis, als es online vermittelte.",
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/hotel-rennschuh-old-site.webp",
        alt: "Die Website des Hotels vor dem Redesign",
      },
    },
    goals: {
      label: "Ziele + Leitstern",
      heading: "Die Buchungsstrecke daran ausrichten, wie Gäste entscheiden.",
      emphasis: ["wie Gäste entscheiden"],
      body: [
        "Es ging nicht nur darum, die Website moderner aussehen zu lassen. Das Erlebnis sollte leichter verständlich, relevanter für unterschiedliche Gäste und nützlicher für das Hotel werden.",
      ],
      items: [
        {
          lead: "Wachstum skalieren",
          body: "Mehr Besucher der Website in Direktbuchungen verwandeln.",
        },
        {
          lead: "Dem Gast folgen",
          body: "Die Buchungsstrecke daran ausrichten, wie Gäste tatsächlich entscheiden.",
        },
        {
          lead: "Vertrauen gewinnen",
          body: "Die visuelle Sprache auf ein 4-Sterne-Niveau heben.",
        },
        {
          lead: "Realistisch bleiben",
          body: "Jede Entscheidung für das Team tragfähig halten, das das Hotel täglich betreibt.",
        },
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/hotel-rennschuh-guest-segments.webp",
        alt: "Gästesegmente aus einem frühen Design-Review",
      },
    },
    process: {
      label: "Prozess + zentrale Erkenntnisse",
      heading:
        "Erst den Markt verstehen. Dann genauer auf die Menschen schauen.",
      emphasis: ["den Markt", "die Menschen"],
      body: [
        "Ich habe mit lokaler Marktrecherche und einer Gap-Analyse begonnen und die eigenen Daten des Hotels genutzt, um zu verstehen, wo sein digitales Erlebnis zurückblieb.",
        "Danach habe ich Contextual-Inquiry-Sessions mit Hotelmanagern geführt, um die verschiedenen Gäste zu verstehen, die sie betreuen, und was jede Persona braucht, bevor sie bucht.",
      ],
      insights: [
        {
          lead: "Erkenntnis 1: Das Hotel war besser als seine Website.",
          body: "Vor Ort bot das Hotel mehr, als die Website vermittelte. Das Redesign musste diese Lücke schließen und das digitale Erlebnis stimmiger mit dem Hotel selbst machen.",
        },
        {
          lead: "Erkenntnis 2: Unterschiedliche Gäste, unterschiedliche Gründe zu buchen.",
          body: "Geschäftsreisende und Familien im Urlaub suchen nicht nach denselben Dingen. Ihre Prioritäten sollten bestimmen, wie Informationen geordnet sind und wie die Buchungsstrecke ihnen bei der Entscheidung hilft.",
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading:
        "Eine Website, die Gästen hilft, das Wichtige zu finden und sicher zu buchen.",
      emphasis: ["das Wichtige zu finden", "sicher zu buchen"],
      body: [
        "Ich habe Website und Buchungsstrecke auf Basis der eigenen Daten des Hotels, lokaler Marktrecherche und der Bedürfnisse der Gäste neu gestaltet.",
        "Das Ergebnis: ein klareres Navigationsmodell, eine stimmigere Bildsprache und ein Buchungserlebnis, das Gäste vom Erkunden des Hotels bis zur Wahl ihres Aufenthalts führt.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/hotel-rennschuh-new-site.webp",
        alt: "Die neu gestaltete Website und Buchungsstrecke",
      },
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Navigation",
          benefit: "Ein klarerer Einstieg.",
          body: [
            "Auf der bisherigen Website fanden sich Gäste nur schwer zurecht. Es ging nicht darum, mehr Informationen zu ordnen, sondern sie danach zu ordnen, was unterschiedliche Gäste wirklich brauchen.",
            "Ich habe Marktrecherche, Gap-Analyse und die Bedürfnisse der Personas genutzt, um die Informationsarchitektur neu zu denken.",
            "Die neue Navigation rückt die relevantesten Informationen näher an die Menschen, die danach suchen — so kommt man leichter vom Erkunden des Hotels zur Wahl des Aufenthalts.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/hotel-rennschuh-navigation.webp",
            alt: "Das neue Navigationsmodell",
          },
        },
        {
          headline: "Bildsprache",
          benefit: "Das Hotel, online.",
          body: [
            "Vor Ort bot das Hotel ein stärkeres Erlebnis, als seine Website vermittelte.",
            "Mit dem visuellen Redesign wollte ich diese Lücke schließen — nicht mit einer übertrieben polierten Oberfläche, sondern mit einem digitalen Erlebnis, das stimmiger zum 4-Sterne-Angebot des Hotels passt.",
            "Die neue Bildsprache bringt eine modernere, stimmige Oberfläche und hält das Erlebnis dabei klar, zugänglich und einfach zu nutzen.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/hotel-rennschuh-visual-language.webp",
            alt: "Die neue Bildsprache",
          },
        },
        {
          headline: "Buchungsstrecke",
          benefit: "Ein reibungsloserer Weg zur Buchung.",
          body: [
            "Gäste buchen nicht geradlinig. Sie vergleichen, prüfen Details und suchen nach Sicherheit, bevor sie sich festlegen.",
            "Die Buchungsstrecke musste diesen Prozess unterstützen, statt Gäste nur von einem Screen zum nächsten zu schieben.",
            "Ich habe den Ablauf so gestaltet, dass Zimmerwahl und Buchung leichter verständlich sind, unnötige Reibung wegfällt und Gäste mit mehr Sicherheit zur Bestätigung kommen.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/hotel-rennschuh-booking-journey.webp",
            alt: "Die neu gestaltete Buchungsstrecke",
          },
        },
      ],
    },
    reflections: {
      label: "Reflexionen",
      items: [
        {
          mark: "1",
          lead: "Weniger Klicks bedeuten mehr als Tempo.",
          body: [
            "Es ging nicht nur darum, die Zahl der Schritte zu verringern, sondern das Nachdenken bei jedem Schritt.",
            "Weniger Auswahl auf einmal machte die Strecke leichter verständlich — aus fünf Klicks bis zur Buchung wurden drei.",
          ],
        },
        {
          mark: "2",
          lead: "Personas prägen den Weg.",
          body: [
            "Geschäftsreisende und Familien im Urlaub suchen nicht nach denselben Dingen.",
            "Das Design an ihren unterschiedlichen Prioritäten auszurichten zeigte mir: Personas sind am nützlichsten, wenn sie bestimmen, wo Informationen erscheinen — nicht nur, für wen die Website gestaltet ist.",
          ],
        },
        {
          mark: "3",
          lead: "Auch die Menschen hinter der Rezeption zählen.",
          body: [
            "Ein Redesign funktioniert nur, wenn die Menschen, die das Hotel führen, es auch am Laufen halten können.",
            "Mit dem Hotelteam und mit Gästen zu testen zeigte mir, dass eine gute Buchungsstrecke für beide Seiten funktionieren muss — für die, die buchen, und für die, die das Erlebnis möglich machen.",
          ],
        },
      ],
    },
  },
};
