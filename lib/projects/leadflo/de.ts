import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "leadflo",
    kind: "case",
    meta: "Internes Produkt",
    title: "LeadFlo",
    oneLiner:
      "Ich habe LeadFlo gestaltet, einen einzigen Arbeitsbereich, in dem BDRs eine Kampagne von der Zielgruppe bis zum Reporting führen.",
    tags: ["Digitalisierung", "Designsystem", "Übergabe"],
    cover: "/cover-leadflo.webp",
    viewed: false,
  },
  page: {
    slug: "leadflo",
    overviewLabel: "Überblick",
    hero: {
      headline:
        "BDR-Workflows beschleunigen, um Marketingkampagnen schneller umzusetzen",
      tags: [
        "7 Monate",
        "0 to 1 Produktdesign",
        "Designsysteme",
        "Veröffentlicht",
      ],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-leadflo.webp",
        alt: "Der vereinte Vertriebs-Arbeitsbereich von LeadFlo",
      },
    },
    product: {
      label: "Produkt",
      name: "LeadFlo",
      body: "Ein vereinter Kampagnen-Arbeitsbereich, der Business-Development-Workflows beschleunigt. Weil Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einem zusammenhängenden Fluss liegen, kommen BDRs mit weniger Reibung von der Planung zu Ergebnissen.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Webbasierter B2B-SaaS-Arbeitsbereich" },
        { label: "Rolle", value: "Product Designer" },
        {
          label: "Team",
          value:
            "Product Directors ∙ Delivery Manager ∙ Entwicklung ∙ Data Analyst ∙ QA",
        },
        {
          label: "Umfang",
          value: "UX ∙ UI ∙ Produktarchitektur ∙ Designsystem ∙ Handoff",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Digitales Chaos",
        body: "Vor LeadFlo mussten BDRs zwischen mehr als fünf getrennten Legacy-Tools wechseln. Die hohe kognitive Last wurde zum Engpass, schon um eine einzige Kampagne zu starten.",
      },
      {
        label: "Lösung",
        name: "Ein gemeinsamer Arbeitsbereich.",
        body: "Ich habe den Neuaufbau des Ökosystems rund um ein gemeinsames Objektmodell geleitet, das Leads, Accounts, Kampagnen und Ergebnisse in einem Fluss verbindet. Ziel war, dass sich die Komplexität des Legacy-Systems für unsere Teams einfacher anfühlt.",
      },
      {
        label: "Ergebnis",
        name: "Eine bessere Grundlage",
        body: "Der neu gestaltete Arbeitsbereich bringt Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einen vereinten Fluss. Das Designsystem mit über 100 Komponenten schafft eine konsistente Grundlage für die weitere Produktentwicklung.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "5 → 1",
          label: "Tools vereint",
          caption: "Von der Zielgruppe bis zum Reporting in einem Arbeitsbereich.",
        },
        {
          figure: "100+",
          label: "Designsystem-Komponenten",
          caption:
            "Eine wiederverwendbare Grundlage für konsistente Produktentwicklung.",
        },
        {
          figure: "4 → 1",
          label: "Vernetzter Ablauf",
          caption:
            "Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einem Fluss, um Tool-Wechsel und kognitive Last zu verringern.",
        },
      ],
    },
    context: {
      label: "Kontext",
      heading:
        "Nexsales ist ein B2B-Unternehmen für Demand Generation und Daten, das Unternehmen hilft, die richtigen Zielgruppen zu erreichen.",
      emphasis: ["Demand Generation", "die richtigen Zielgruppen"],
      body: [
        "Seine Business Development Reps ziehen Leadlisten, reichern sie an und prüfen sie, führen Kampagnen durch und berichten Kunden, was funktioniert hat.",
        "Vor LeadFlo verteilten sich diese Aufgaben auf Legacy-Tools und Offline-Arbeit, was eine zersplitterte Arbeitsumgebung schuf. Sieben Monate lang habe ich den Umbau dieses Ökosystems zu einem einzigen Arbeitsbereich geleitet.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "BDRs verloren jede Woche Stunden durch Tool-Hopping.",
      emphasis: ["jede Woche Stunden"],
      body: [
        "Fünf Tools standen zwischen ihnen und einer Kampagne. Um eine einzige Kampagne zu starten und darüber zu berichten, musste ein BDR:",
      ],
      painPoints: [
        "Leadlisten aus Goldmine ziehen.",
        "Sie anreichern und prüfen.",
        "Kampagnen in einem separaten Ausführungstool aufsetzen.",
        "Analysten um individuelle Berichte bitten.",
      ],
      after:
        "Das führte zu doppelten Datensätzen, uneinheitlichen Kennzahlen und einem Ablauf, in dem selbst einfache Kundenfragen zu Analystenanfragen werden konnten.",
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "Die fünf Tools, zwischen denen BDRs wechselten",
      },
    },
    goals: {
      label: "Ziele + Nordstern",
      heading: "Ein Tool, von der Zielgruppe bis zum Reporting.",
      emphasis: ["von der Zielgruppe bis zum Reporting"],
      body: [
        "Ziel war ein einziger Arbeitsbereich, mit dem BDRs schneller starten und Ergebnisse selbst erklären können.",
      ],
      items: [
        {
          lead: "Tools vereinen",
          body: "Zielgruppenauswahl, Anreicherung, Ausführung und Reporting in einen zusammenhängenden Fluss bringen.",
        },
        {
          lead: "Schneller starten",
          body: "Zeit und Kontextwechsel beim Aufsetzen einer Kampagne verringern.",
        },
        {
          lead: "Künftige Arbeit skalieren",
          body: "Ein Designsystem bauen, das künftige Funktionen leichter gestalten und ausliefern lässt.",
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
        "Ich habe Einzelgespräche mit allen Modulverantwortlichen geführt und BDRs in laufenden Sitzungen begleitet, um den gesamten Kampagnenablauf zu kartieren.",
      emphasis: [
        "Einzelgespräche mit allen Modulverantwortlichen",
        "BDRs in laufenden Sitzungen begleitet",
      ],
      body: ["Drei Erkenntnisse prägten das Redesign."],
      insights: [
        {
          lead: "Erkenntnis 1: Fünf Tools, eine Aufgabe.",
          body: "Jede Kampagne lief durch fünf getrennte Tools, was doppelte Datensätze und Kennzahlen erzeugte, die nicht immer übereinstimmten.",
        },
        {
          lead: "Erkenntnis 2: Die BDR-Warteschlange.",
          body: "Berichtsanfragen mussten über BDRs aus verschiedenen Modulen laufen, sodass selbst eine einfache Kundenfrage Warten auf jemand anderen bedeuten konnte.",
        },
        {
          lead: "Erkenntnis 3: Reibung zeigt sich in der Praxis.",
          body: "Echte BDRs bei der Arbeit zu beobachten zeigte, wo der Ablauf ins Stocken geriet — oft an Stellen, die aus Gesprächen mit Stakeholdern allein nicht offensichtlich waren.",
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading: "LeadFlo verbindet die Kampagne zu einem Fluss.",
      emphasis: ["einem Fluss"],
      body: [
        "Der neu gestaltete Arbeitsbereich verbindet Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting über ein gemeinsames Objektmodell.",
        "Statt von Nutzern zu verlangen, dass sie verstehen, wie die zugrunde liegenden Tools zusammenhängen, hält LeadFlo den Ablauf für sie verbunden.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "Der vereinte LeadFlo-Arbeitsbereich",
      },
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Ein vereintes Tool",
          benefit: "Leads, Accounts, Kampagnen und Ergebnisse verbinden.",
          body: [
            "Bevor ich einen Screen angefasst habe, habe ich geklärt, wie die zentralen Objekte zusammenhängen.",
            "Das wurde zur Grundlage des Arbeitsbereichs: Fünf Tools arbeiten als ein System, und es gibt weniger Datenabweichungen, die entstanden, weil jedes Tool seine eigene Version der Wahrheit führte.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Das gemeinsame Objektmodell",
          },
        },
        {
          headline: "Das Designsystem",
          benefit: "Jede neue Funktion konsistent halten.",
          body: [
            "Ich habe ein Designsystem mit über 100 Komponenten gebaut, um dem Arbeitsbereich eine konsistente Grundlage zu geben.",
            "Das System fängt die Backend-Komplexität ohne dekorativen Lärm ab und macht künftige Funktionen in Goldmine und RightLeads schneller zu gestalten und auszuliefern.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Das Designsystem",
          },
        },
      ],
    },
    reflections: {
      label: "Reflexionen",
      items: [
        {
          mark: "1",
          lead: "Mit den Grundlagen beginnen.",
          body: [
            "Zu klären, wie Leads, Accounts, Kampagnen und Ergebnisse zusammenhängen, war wichtiger als jede visuelle Änderung.",
            "Ein klares Produkt machte alle weiteren Designentscheidungen leichter.",
          ],
        },
        {
          mark: "2",
          lead: "Mit echten Nutzern gestalten.",
          body: [
            "BDRs zu begleiten zeigte, wo der Ablauf wirklich ins Stocken geriet.",
            "Das Testen des Reportings half, aus diesen Beobachtungen etwas zu machen, das Menschen nutzen konnten.",
          ],
        },
        {
          mark: "3",
          lead: "In kleinen Schritten verbessern.",
          body: [
            "Jeden Schritt zu messen gab mir die Möglichkeit, die Abläufe auf Basis von Belegen statt Annahmen anzupassen.",
          ],
        },
      ],
    },
  },
};
