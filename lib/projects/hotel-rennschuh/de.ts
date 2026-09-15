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
        name: "Designlücke",
        body: "Die Website des Hotels wirkte digital veraltet, und der Inhaber hatte das Gefühl, dass der digitale Auftritt hinter der lokalen Konkurrenz zurückblieb. Die Lücke zwischen dem tatsächlichen Angebot des Hotels und seinem digitalen Auftritt ließ sich immer schwerer übersehen.",
      },
      {
        label: "Lösung",
        name: "Ein schlankes Redesign",
        body: "Ich habe das Redesign der Hotelwebsite geleitet — beginnend mit einer Markt- und Gap-Analyse, einschließlich der eigenen Daten des Hotels. Diese Erkenntnisse flossen in ein neues Navigationsmodell und eine visuell moderne Website, die das Angebot des Hotels besser widerspiegelt und Gäste zur Buchung führt.",
      },
      {
        label: "Ergebnis",
        name: "Ein besseres Erlebnis",
        body: "Die neue Website sollte sich von der lokalen Konkurrenz abheben und es Gästen leichter machen, relevante Informationen zu finden und ein Zimmer mit weniger Klicks zu buchen. Indem das Redesign den digitalen Auftritt näher an das tatsächliche Angebot des Hotels brachte, entstand ein klarerer, intuitiverer Weg zur Buchung.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "50+",
          label: "Net Promoter Score",
          caption:
            "Gäste zeigten eine hohe Bereitschaft, das Hotel weiterzuempfehlen.",
        },
        {
          figure: "5 → 3",
          label: "Klicks bis zur Buchung",
          caption:
            "Gäste beschrieben die neue Buchungsstrecke als einfacher – mit weniger Klicks bis zum gebuchten Zimmer.",
        },
        {
          figure: "9/10",
          label: "Tester fühlten sich sicherer",
          caption:
            "Aus Nutzertests mit über 20 Gästen und internen Mitarbeitenden über einen Monat.",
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
        "Ich kam als erster Designer (Werkstudent) dazu und habe neun Monate lang die digitale Buchungsstrecke mit dem Inhaber des Hotels neu gebaut, begleitet von meinem Professor an der Hochschule, bevor das Design an die Entwicklung ging.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "Gäste buchten nur zögerlich. Die Website wirkte veraltet, und die Buchungsstrecke erschwerte Gästen die Entscheidung.",
      emphasis: ["buchten nur zögerlich", "erschwerte Gästen die Entscheidung"],
      body: "Der digitale Auftritt des Hotels arbeitete gegen das Erlebnis, das es bot. Drei Dinge standen im Weg:",
      painPoints: [
        "Eine Bildsprache, die nicht mehr zu einem 4-Sterne-Hotel passte.",
        "Eine Buchungsstrecke, die unnötige kognitive Last erzeugte.",
        "Ein Weg zur Buchung, der nicht widerspiegelte, wie Gäste tatsächlich Entscheidungen treffen.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "Die Website des Hotels vor dem Redesign",
      },
    },
    goals: {
      label: "Ziele + Nordstern",
      heading:
        "Die Buchungsstrecke entlang der Entscheidung der Gäste neu gestalten.",
      emphasis: ["Entscheidung der Gäste"],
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
        alt: "Die Ziele und der Nordstern im Überblick",
      },
    },
    process: {
      label: "Prozess + zentrale Erkenntnisse",
      heading:
        "Ich habe lokale Marktrecherche und eine Gap-Analyse durchgeführt und dann Contextual-Inquiry-Sessions mit Hotelmanagern geführt, um verschiedene Gäste-Personas zu verstehen und wie ihre Bedürfnisse die Buchungsstrecke prägen können.",
      emphasis: ["Contextual-Inquiry-Sessions", "Gäste-Personas"],
      insights: [
        {
          lead: "Erkenntnis 1: Eine digitale Lücke",
          body: "Das Hotel bot vor Ort mehr, als seine Website vermittelte. Das Redesign musste diese Lücke schließen und das digitale Erlebnis näher an die Qualität des Hotels selbst bringen.",
        },
        {
          lead: "Erkenntnis 2: Persona-Bedürfnisse zuerst",
          body: "Gäste kommen mit unterschiedlichen Prioritäten, also musste sich das Design an ihren Bedürfnissen ausrichten. Zu verstehen, wonach jede Persona sucht, half, eine klarere und relevantere Buchungsstrecke zu gestalten.",
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading:
        "Eine neu gestaltete Website mit Buchungsstrecke, gebaut auf den eigenen Daten des Hotels, die Gäste vom ersten Besuch bis zur Direktbuchung führt.",
      emphasis: ["Buchungsstrecke", "Direktbuchung"],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "Die neu gestaltete Website und Buchungsstrecke",
      },
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Navigation",
          benefit: "Ein klarerer Einstieg",
          body: [
            "Auf der bisherigen Website fanden sich Gäste nur schwer zurecht. Ich habe Marktrecherche, Gap-Analyse und die Bedürfnisse der Gäste-Personas genutzt, um neu zu denken, wie die Informationen geordnet sein sollten.",
            "Das neue Navigationsmodell rückt die relevantesten Informationen näher an die Menschen, die danach suchen — und schafft einen klareren Weg vom Erkunden des Hotels bis zur Wahl des Aufenthalts.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Das neue Navigationsmodell",
          },
        },
        {
          headline: "Bildsprache",
          benefit: "Eine stimmigere Identität",
          body: [
            "Das Hotel bot vor Ort mehr, als seine Website vermittelte. Mit dem visuellen Redesign wollte ich diese Lücke schließen und das digitale Erlebnis näher an die Qualität des Hotels selbst bringen.",
            "Die neue Bildsprache bringt eine modernere, stimmige Oberfläche, die das Angebot des Hotels widerspiegelt und das Erlebnis dabei klar und zugänglich hält.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Die neue Bildsprache",
          },
        },
        {
          headline: "Buchungsstrecke",
          benefit: "Ein reibungsloserer Weg zur Buchung",
          body: [
            "Die Buchungsstrecke musste unterstützen, wie Gäste Entscheidungen treffen — statt sie nur von einem Screen zum nächsten zu schieben.",
            "Ich habe den Ablauf so gestaltet, dass Zimmerwahl und Buchung leichter verständlich sind, unnötige Reibung wegfällt und Gäste mit mehr Sicherheit zur Bestätigung kommen.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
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
          lead: "Design, das kognitive Last senkt",
          body: "Bei weniger Klicks ging es nicht nur um Tempo, sondern darum, wie Gäste denken. Weniger Auswahl pro Schritt nahm das Rätselraten aus der Buchung, und aus fünf Klicks wurden drei.",
        },
        {
          mark: "2",
          lead: "Personas prägen den Weg",
          body: "Geschäftsreisende und Familien im Urlaub suchen nicht nach denselben Dingen. Das Design an jeder Persona auszurichten zeigte mir, wo Informationen hingehören, damit jeder Gast schneller findet, was ihm wichtig ist.",
        },
        {
          mark: "3",
          lead: "Mit denen testen, die es betreiben",
          body: "Ein Redesign funktioniert nur, wenn die Menschen hinter der Rezeption es im Alltag tragen können. Mit dem Hotelteam und mit Gästen zu testen zeigte mir, dass eine gute Buchungsstrecke für beide Seiten einfach sein muss.",
        },
      ],
    },
  },
};
