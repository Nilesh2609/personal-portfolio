import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "leadflo",
    kind: "case",
    meta: "Internes Produkt",
    title: "LeadFlo",
    oneLiner:
      "Ich habe fünf Vertriebstools zu einem Arbeitsbereich vereint — BDRs erstellen Kampagnen jetzt bis zu 35 % schneller.",
    highlight: "bis zu 35 % schneller",
    tags: ["Vertriebsprozess", "Designsystem", "Veröffentlicht"],
    cover: "/cover-leadflo.webp",
    viewed: false,
  },
  page: {
    slug: "leadflo",
    hero: {
      headline: "Damit Vertriebsteams Kampagnen ohne Analysten starten können",
      tags: [
        "0 to 1 Produktdesign",
        "Designsysteme",
        "7 Monate",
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
      body: "Ein gemeinsamer Arbeitsbereich für Business-Development-Teams. Weil Zielgruppenauswahl, Anreicherung, Kampagnenausführung und Reporting in einem Fluss liegen, starten BDRs Kampagnen schneller und erklären Ergebnisse ohne Analysten.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Webbasierter B2B-SaaS-Arbeitsbereich" },
        { label: "Rolle", value: "UI/UX-Designer (Lead, ~80 % Anteil)" },
        {
          label: "Team",
          value:
            "Product Directors ∙ PM ∙ Delivery Manager ∙ Entwicklung ∙ Data Analyst ∙ QA",
        },
        {
          label: "Umfang",
          value: "UX ∙ IA und Produktarchitektur ∙ Designsystem ∙ Handoff",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Tool-Hopping",
        body: "BDRs jonglierten fünf getrennte Tools, um eine einzige Kampagne zu starten — mit doppelten Datensätzen, uneinheitlichen Kennzahlen und ständigem Kontextwechsel. Analysten wurden bei jedem Bericht zum Engpass.",
      },
      {
        label: "Lösung",
        name: "Ein gemeinsamer Arbeitsbereich",
        body: "Ich habe den durchgängigen Redesign geleitet, der diese Tools auf einem gemeinsamen Objektmodell zu einem Arbeitsbereich vereint — von der Zielgruppe bis zum Reporting.",
      },
      {
        label: "Ergebnis",
        name: "Schnellere, selbstständige Teams",
        body: "In einem dreimonatigen Pilot erstellten BDRs Kampagnen bis zu 35 % schneller, und analystenabhängige Berichtsanfragen sanken um rund 30 %. Ein Designsystem mit über 100 Komponenten hält neue Arbeit konsistent.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "35 %",
          label: "Schnellere Kampagnenerstellung",
          caption: "Bis zu 35 %, gemessen in einem dreimonatigen Pilot",
        },
        {
          figure: "30 %",
          label: "Weniger Analystenanfragen",
          caption: "Analystenabhängige Berichtsanfragen, rund 30 % weniger",
        },
        {
          figure: "5→1",
          label: "Tools vereint",
          caption:
            "Von der Zielgruppe bis zum Reporting in einem Arbeitsbereich",
        },
      ],
    },
    context: {
      label: "Kontext",
      heading:
        "Nexsales ist ein B2B-Unternehmen für Demand Generation und Daten, das globale Enterprise- und SaaS-Kunden betreut.",
      emphasis: ["Demand Generation", "globale Enterprise- und SaaS-Kunden"],
      body: [
        "Und wie machen sie das? Ihre Business Development Reps ziehen Leadlisten, reichern sie an und prüfen sie, führen Kampagnen durch und berichten Kunden, was funktioniert hat.",
        "Vor LeadFlo lag jeder dieser Schritte in einem anderen Tool. Ich habe sieben Monate lang den Umbau dieses Ökosystems zu einem einzigen Arbeitsbereich geleitet.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "BDRs verloren jede Woche Stunden durch Tool-Hopping. Fünf Tools standen zwischen ihnen und einer Kampagne.",
      emphasis: ["jede Woche Stunden", "einer Kampagne"],
      body: "Um eine einzige Kampagne zu starten und darüber zu berichten, musste ein BDR jedes Tool nacheinander durchlaufen. Damit hatten sie zu kämpfen:",
      painPoints: [
        "Leadlisten aus Goldmine ziehen",
        "Sie in RightLeads anreichern und prüfen",
        "Kampagnen in einem separaten Ausführungstool aufsetzen",
        "Für jeden individuellen Bericht Analysten anfragen",
      ],
    },
    goals: {
      label: "Ziele + Nordstern",
      heading:
        "Einen Arbeitsbereich gestalten, der eine Kampagne von der Zielgruppe bis zum Reporting trägt, damit BDRs schneller starten und Ergebnisse selbst erklären.",
      emphasis: ["Einen Arbeitsbereich", "selbst erklären"],
      items: [
        {
          lead: "Tools vereinen",
          body: "Goldmine, RightLeads, Ausführung und Reporting in einen zusammenhängenden Fluss bringen.",
        },
        {
          lead: "Schneller starten",
          body: "Zeit und Kontextwechsel beim Aufsetzen einer Kampagne verringern.",
        },
        {
          lead: "Selbstständiges Reporting",
          body: "Teams Kundenfragen beantworten lassen, ohne auf einen Analysten zu warten.",
        },
        {
          lead: "Künftige Arbeit skalieren",
          body: "Ein Designsystem bauen, das alles Folgende beschleunigt statt bremst.",
        },
      ],
    },
    process: {
      label: "Prozess + zentrale Erkenntnisse",
      heading:
        "Ich habe Einzelgespräche mit allen Modulverantwortlichen geführt und BDRs und Analysten in laufenden Sitzungen begleitet, um den gesamten Kampagnenablauf zu kartieren.",
      emphasis: [
        "Einzelgespräche mit allen Modulverantwortlichen",
        "BDRs und Analysten",
      ],
      insights: [
        {
          lead: "Erkenntnis 1: Fünf Tools, eine Aufgabe",
          body: "jede Kampagne lief durch fünf getrennte Tools, was doppelte Datensätze und Kennzahlen erzeugte, die nie ganz übereinstimmten.",
        },
        {
          lead: "Erkenntnis 2: Die Analystenschlange",
          body: "Berichtsanfragen liefen über Analysten, sodass selbst eine einfache Kundenfrage Warten bedeutete.",
        },
        {
          lead: "Erkenntnis 3: Reibung zeigt sich in der Praxis",
          body: "echte BDRs bei der Arbeit zu beobachten zeigte, wo die Reibung wirklich lag — nicht immer dort, wo Stakeholder sie vermuteten.",
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading:
        "LeadFlo, ein vereinter Vertriebs-Arbeitsbereich auf einem gemeinsamen Objektmodell, der BDRs von der Zielgruppe bis zum Reporting in einem Fluss hält.",
      emphasis: ["gemeinsamen Objektmodell", "in einem Fluss"],
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Das gemeinsame Objektmodell",
          benefit: "verbindet Leads, Accounts, Kampagnen und Ergebnisse",
          body: "Bevor ich einen Screen angefasst habe, habe ich geklärt, wie Leads, Accounts, Kampagnen und Ergebnisse zusammenhängen. Dieses gemeinsame Modell machte aus fünf Tools einen Arbeitsbereich und reduzierte die Datenabweichungen, die entstanden, weil jedes Tool seine eigene Version der Wahrheit führte.",
        },
        {
          headline: "Reporting mit Vorlagen zuerst",
          benefit: "Kundenfragen ohne Analysten beantworten",
          body: "Berichte beginnen mit Vorlagen, dazu Hinweise, die erklären, was eine Zahl bedeutet. Zusammen erhöhten sie die Eigennutzung und senkten die Ad-hoc-Anfragen, die früher bei Analysten landeten.",
        },
        {
          headline: "Das Designsystem",
          benefit: "hält jede neue Funktion konsistent",
          body: "Ich habe ein Designsystem mit über 100 Komponenten gebaut, damit die Oberfläche die Backend-Komplexität ohne dekorativen Lärm abfängt. Es trägt heute die schnellere Entwicklung neuer Funktionen in Goldmine und RightLeads.",
        },
      ],
    },
    reflections: {
      label: "Reflexionen",
      items: [
        {
          mark: "1",
          lead: "Mit den Grundlagen beginnen",
          body: "Zu klären, wie Leads, Accounts, Kampagnen und Ergebnisse zusammenhängen, war wichtiger als jede visuelle Änderung.",
        },
        {
          mark: "2",
          lead: "Mit echten Nutzern gestalten",
          body: "BDRs und Analysten zu begleiten und Berichte mit Vorlagen zu testen trieb die Akzeptanz stärker als Annahmen der Stakeholder.",
        },
        {
          mark: "3",
          lead: "In kleinen Schritten verbessern",
          body: "Ein Pilot, bei dem wir Aufsetzzeit und Tool-Wechsel gemessen haben, ließ uns die Abläufe nach Belegen anpassen statt zu raten.",
        },
      ],
    },
    closing: {
      line: "Und die BDRs von LeadFlo starteten ihre Kampagnen fortan, ohne auf einen Analysten zu warten.",
      signOff: "fin.",
    },
  },
};
