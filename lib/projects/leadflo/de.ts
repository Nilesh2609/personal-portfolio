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
        "BDR-Workflows in einem einheitlichen Kampagnen-Arbeitsbereich beschleunigen",
      tags: [
        "7 Monate",
        "0 to 1",
        "Produktdesign",
        "Designsysteme",
        "Veröffentlicht",
      ],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-leadflo.webp",
        alt: "Der zusammengeführte Vertriebs-Arbeitsbereich von LeadFlo",
      },
    },
    product: {
      label: "Produkt",
      name: "LeadFlo",
      body: "Ein Kampagnen-Arbeitsbereich, den ich für BDRs gestaltet habe, damit sie eine Kampagne von der Zielgruppe bis zum Reporting führen, ohne zwischen getrennten Tools zu wechseln.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Webbasierter B2B-SaaS-Arbeitsbereich" },
        { label: "Rolle", value: "Produktdesigner" },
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
        name: "Fünf Tools, eine Kampagne.",
        body: "BDRs wechselten zwischen getrennten Tools, um Leads zu finden, Daten anzureichern, Kampagnen zu starten und Ergebnisse zu berichten. Der zersplitterte Ablauf machte selbst einfache Aufgaben mühsamer.",
      },
      {
        label: "Lösung",
        name: "Ein Arbeitsbereich, sinnvoll verknüpft.",
        body: "Ich habe das Redesign rund um ein gemeinsames Objektmodell geleitet und Leads, Accounts, Kampagnen und Ergebnisse in einem verbundenen Arbeitsbereich zusammengeführt.",
      },
      {
        label: "Ergebnis",
        name: "Eine klarere Grundlage für Kampagnenarbeit.",
        body: "Der neu gestaltete Arbeitsbereich verbindet den gesamten Kampagnenzyklus an einem Ort, getragen von einem Designsystem mit über 100 Komponenten für Konsistenz und künftige Produktentwicklung.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "5 → 1",
          label: "Tools zusammengeführt",
          caption:
            "Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einem Arbeitsbereich.",
        },
        {
          figure: "100+",
          label: "Designsystem-Komponenten",
          caption:
            "Eine wiederverwendbare Grundlage für konsistente Produktentwicklung im gesamten Arbeitsbereich.",
        },
        {
          figure: "400+",
          label: "Nutzer im Unternehmen",
          caption:
            "Mitarbeitende aus Vertrieb und Fachbereichen, die im Tagesgeschäft mit diesen Tools arbeiten.",
        },
      ],
    },
    context: {
      label: "Kontext",
      heading:
        "Nexsales hilft Unternehmen, die richtigen Zielgruppen zu erreichen.",
      emphasis: ["die richtigen Zielgruppen"],
      body: [
        "Nexsales ist ein B2B-Unternehmen für Demand Generation und Daten. Seine Business Development Reps arbeiten an Leadgenerierung, Datenanreicherung, Kampagnenausführung und Reporting, damit Kunden ihre Zielgruppen erreichen und verstehen.",
        "Vor LeadFlo verteilten sich diese Aufgaben auf Legacy-Tools und Offline-Prozesse. Jedes Tool übernahm einen Teil der Arbeit, aber die Kampagne selbst hatte keinen eigenen Ort.",
        "Sieben Monate lang habe ich den Umbau dieses Ökosystems zu einem verbundenen Arbeitsbereich geleitet.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "BDRs verloren Zeit beim ständigen Wechsel zwischen Tools.",
      emphasis: ["verloren Zeit"],
      body: [
        "Eine einzige Kampagne konnte fünf verschiedene Tools umfassen.",
        "BDRs mussten Leadlisten aus Goldmine ziehen, sie anreichern und prüfen, Kampagnen in einem separaten Ausführungstool aufsetzen und für individuelle Berichte auf Analysten zurückgreifen.",
        "Das Problem war nicht nur die Zahl der Tools. Es war die Arbeit zwischen ihnen.",
        "Datensätze lagen doppelt vor. Kennzahlen stimmten nicht immer überein. Und eine einfache Kundenfrage zu beantworten konnte bedeuten, auf jemanden aus einem anderen Modul zu warten.",
        "Der Ablauf ließ BDRs das System verwalten, statt sich auf die Kampagne zu konzentrieren.",
      ],
    },
    goals: {
      label: "Ziele + Leitstern",
      heading: "Ein Tool, von der Zielgruppe bis zum Reporting.",
      emphasis: ["von der Zielgruppe bis zum Reporting"],
      body: [
        "Ziel war ein Arbeitsbereich, mit dem BDRs den Kampagnenzyklus mit weniger Wechseln und mehr Selbstständigkeit durchlaufen.",
      ],
      items: [
        {
          lead: "Den Ablauf vereinen",
          body: "Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einem zusammenhängenden Erlebnis zusammenführen.",
        },
        {
          lead: "Mit weniger Reibung starten",
          body: "Zeit und Kontextwechsel beim Aufsetzen einer Kampagne verringern.",
        },
        {
          lead: "Für das Kommende bauen",
          body: "Ein Designsystem und eine Produktgrundlage schaffen, die künftige Funktionen tragen, ohne bei null anzufangen.",
        },
      ],
    },
    process: {
      label: "Prozess + zentrale Erkenntnisse",
      heading:
        "Ich habe den Kampagnenablauf gemeinsam mit den Menschen nachgezeichnet, die ihn nutzten.",
      emphasis: ["den Menschen"],
      body: [
        "Ich habe Einzelgespräche mit Modulverantwortlichen geführt und BDRs in laufenden Sitzungen begleitet, um zu verstehen, wie Kampagnen durch das bestehende Ökosystem liefen.",
        "Die Recherche zeigte mir, wo der Ablauf ins Stocken geriet — und wo sich die zugrunde liegende Produktstruktur ändern musste.",
      ],
      insights: [
        {
          lead: "Erkenntnis 1: Fünf Tools, eine Aufgabe.",
          body: [
            "Jede Kampagne lief durch fünf getrennte Tools. Jedes übernahm einen anderen Teil des Prozesses, aber keines gab BDRs einen vollständigen Blick auf die Kampagne.",
            "Das führte zu doppelten Datensätzen, uneinheitlichen Kennzahlen und unnötigem Aufwand, Informationen zwischen Systemen zu übertragen.",
          ],
        },
        {
          lead: "Erkenntnis 2: Die BDR-Warteschlange.",
          body: [
            "Berichtsanfragen mussten oft über BDRs aus verschiedenen Modulen laufen.",
            "Selbst eine einfache Kundenfrage konnte zu einer Anfrage an jemand anderen werden, sodass das Reporting von der Verfügbarkeit anderer abhing.",
            "Die Chance lag darin, BDRs mehr der benötigten Informationen direkt im Arbeitsbereich zu geben.",
          ],
        },
        {
          lead: "Erkenntnis 3: Reibung zeigt sich in der Praxis.",
          body: [
            "Gespräche mit Stakeholdern halfen mir, das System zu verstehen, aber BDRs zu begleiten zeigte, wie sich der Ablauf tatsächlich verhielt.",
            "Die größten Bremsen standen nicht immer in der Dokumentation. Sie zeigten sich in kleinen Momenten: beim Wechseln von Tools, beim Prüfen von Datensätzen und bei der Frage, was als Nächstes zu tun ist.",
          ],
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading: "LeadFlo verbindet die Kampagne in einem Arbeitsbereich.",
      emphasis: ["einem Arbeitsbereich"],
      body: [
        "Das Redesign bringt Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einem einzigen Tool zusammen.",
        "Statt von BDRs zu verlangen, dass sie verstehen, wie die zugrunde liegenden Tools zusammenhängen, hält LeadFlo die Kampagne für sie verbunden.",
        "Der Arbeitsbereich gibt jeder Phase des Prozesses einen klareren Ort, während die gemeinsame Struktur Leads, Accounts, Kampagnen und Ergebnisse durchgehend miteinander verknüpft.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/leadflo-workspace.webp",
        alt: "Der zusammengeführte LeadFlo-Arbeitsbereich",
      },
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Ein zusammengeführtes Tool",
          benefit: "Leads, Accounts, Kampagnen und Ergebnisse verbinden.",
          body: [
            "Bevor ich einzelne Screens gestaltete, musste ich verstehen, wie die zentralen Objekte zusammenhängen.",
            "Ein Lead konnte zu einem Account gehören. Ein Account konnte Teil einer Kampagne sein. Eine Kampagne konnte Ergebnisse liefern, die verstanden und berichtet werden mussten.",
            "Diese Beziehungen abzubilden wurde zur Grundlage des Arbeitsbereichs.",
            "So konnte sich das Produkt von fünf getrennten Tools zu einem verbundenen System entwickeln, mit weniger Datenabweichungen, die entstanden, weil jedes Tool seine eigene Version der Wahrheit führte.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/leadflo-object-model.webp",
            alt: "Das gemeinsame Objektmodell",
          },
        },
        {
          headline: "Das Designsystem",
          benefit: "Einen komplexen Arbeitsbereich leichter bauen und nutzen.",
          body: [
            "LeadFlo vereinte viele Informationen und Funktionen. Ohne eine einheitliche visuelle und interaktive Sprache drohte jede neue Funktion mehr Komplexität hinzuzufügen.",
            "Ich habe ein Designsystem mit über 100 Komponenten gebaut, um eine gemeinsame Grundlage für den gesamten Arbeitsbereich zu schaffen.",
            "Das System half, wiederkehrende Muster zu vereinheitlichen, dichte Informationen leichter navigierbar zu machen und neue Funktionen konsistent zu halten.",
            "Es gab dem Team außerdem einen verlässlicheren Weg, künftige Arbeit in Goldmine und RightLeads zu gestalten und auszuliefern.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/leadflo-design-system.webp",
            alt: "Das Designsystem",
          },
        },
      ],
    },
    gallery: {
      label: "Quer durch den Arbeitsbereich",
      items: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-clients.webp",
          alt: "Client Management",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-leads.webp",
          alt: "Die Lead-Datenbank",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-accounts.webp",
          alt: "Account-Insights in RightLeads",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/leadflo-gift-cards.webp",
          alt: "Gift-Card-Überblick",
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
            "Zu verstehen, wie Leads, Accounts, Kampagnen und Ergebnisse zusammenhängen, war wichtiger als jede visuelle Änderung.",
            "Sobald die Produktstruktur klar war, fielen die weiteren Designentscheidungen leichter.",
          ],
        },
        {
          mark: "2",
          lead: "Mit echten Nutzern gestalten.",
          body: [
            "BDRs zu begleiten zeigte mir, wo der Ablauf wirklich ins Stocken geriet.",
            "Reporting-Abläufe zu testen half, aus diesen Beobachtungen Entscheidungen zu machen, die darauf beruhten, wie Menschen arbeiteten — nicht darauf, wie das System funktionieren sollte.",
          ],
        },
        {
          mark: "3",
          lead: "In kleinen Schritten verbessern.",
          body: [
            "Jeden Schritt des Ablaufs zu messen gab mir die Möglichkeit, Reibung zu erkennen und das Erlebnis auf Basis von Belegen anzupassen.",
            "Die größten Verbesserungen kamen nicht durch mehr Funktionen. Sie kamen daher, die bestehende Arbeit leichter verständlich zu machen und leichter zu erledigen.",
          ],
        },
      ],
    },
  },
};
