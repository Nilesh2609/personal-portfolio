import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "tam-calculator",
    kind: "case",
    meta: "Internes Produkt",
    title: "TAM Calculator",
    oneLiner:
      "Ich habe eine Rechner-App für ein Datenunternehmen gestaltet, die die Datenrecherche von vier Wochen auf unter eine verkürzt.",
    highlight: "von vier Wochen auf unter eine",
    tags: ["0 → 1", "Interne Plattform", "Veröffentlicht"],
    cover: "/cover-tam-calculator.webp",
    viewed: false,
  },
  page: {
    slug: "tam-calculator",
    overviewLabel: "Überblick",
    hero: {
      headline:
        "Datenrecherche mit einer interaktiven Rechner-App beschleunigen",
      tags: [
        "11 Monate",
        "0 to 1",
        "Produktdesign",
        "Designsysteme",
        "Veröffentlicht",
      ],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-tam-calculator.webp",
        alt: "Der Arbeitsbereich zur Marktdimensionierung im TAM Calculator",
      },
    },
    product: {
      label: "Produkt",
      name: "TAM Calculator",
      body: "Ich habe ein Werkzeug zur Marktdimensionierung gestaltet, mit dem PMs, RevOps und Finance Marktchancen finden und bewerten, ohne mit komplexen Tabellen zu ringen. Der Rechner macht die Logik hinter jeder Zahl sichtbar, damit Teams ihre Annahmen verstehen, Szenarien vergleichen und board-taugliche Ergebnisse teilen.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Web" },
        { label: "Rolle", value: "Produktdesigner ∙ allein" },
        {
          label: "Team",
          value:
            "Product Manager ∙ Delivery Manager ∙ Frontend- & Backend-Entwicklung ∙ Data Analyst ∙ QA",
        },
        {
          label: "Umfang",
          value:
            "UX ∙ Marktforschung ∙ IA & Produktarchitektur ∙ Visual Design ∙ Designsysteme ∙ Prototyping",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Marktdimensionierung war langsam, und den Zahlen war schwer zu trauen.",
        body: "Teams berechneten TAM in großen Excel-Dateien, die aufwendig zu pflegen und fehleranfällig waren. Selbst wenn die Zahlen stimmten, war schwer zu erklären, wie sie zustande kamen, sodass Reviews oft über die Tabelle statt über den Markt selbst gingen.",
      },
      {
        label: "Lösung",
        name: "Ein Rechner, der auf Klarheit baut.",
        body: "Ich habe einen Arbeitsbereich gestaltet, der Annahmen, Berechnungen und Ergebnisse der Marktdimensionierung nachvollziehbarer macht, sodass Nutzer Szenarien erkunden, die Rechnung hinter jeder Zahl verstehen und Ergebnisse mit klaren Fußnoten exportieren können.",
      },
      {
        label: "Ergebnis",
        name: "Von vier Wochen Datenrecherche auf unter eine.",
        body: "Der neu gestaltete Rechner verkürzte die Datenrecherche von 4 Wochen auf unter 1 Woche, sodass Teams viel schneller vom Finden und Ordnen der Marktdaten zum Bewerten von Chancen kamen.",
      },
    ],
    metrics: {
      label: "Wirkung",
      items: [
        {
          figure: "4 → <1",
          label: "Wochen Datenrecherche",
          caption:
            "Die Zeit, um die für die Marktdimensionierung nötigen Daten zu finden und zu ordnen.",
        },
        {
          figure: "1",
          label: "Arbeitsbereich, von Eingaben bis zu Markteinblicken",
          caption:
            "Ein zusammenhängendes Erlebnis, um TAM-Berichte zu erstellen, zu verstehen und zu teilen.",
        },
        {
          figure: "Board-reif",
          label: "Diagramme mit klaren Fußnoten",
          caption:
            "Exportierbare Ergebnisse, die Annahmen und Berechnungen in Reviews leichter vermitteln.",
        },
      ],
    },
    context: {
      label: "Kontext",
      heading: "Marktdimensionierung ist mehr als eine Zahl.",
      emphasis: ["mehr als eine Zahl"],
      body: [
        "Der TAM Calculator wurde für PMs, RevOps und Finance gestaltet, die die Größe eines Marktes verstehen und dieses Verständnis anderen vermitteln müssen.",
        "Der bisherige Prozess stützte sich stark auf Tabellen. Sie waren flexibel, machten es aber schwer, Berechnungen zu pflegen, Annahmen zu erklären und Marktszenarien zu vergleichen.",
        "Die Chance lag darin, einen vertrauten Berechnungsprozess in ein strukturierteres Produkterlebnis zu verwandeln — eine, die mit TAM beginnt und zu SAM und Customer Fit wächst.",
        "Elf Monate lang habe ich als alleiniger Product Designer das Erlebnis von der Recherche über das Design bis zur Iteration geprägt.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "Die Tabelle musste zu viel leisten.",
      emphasis: ["zu viel leisten"],
      body: [
        "Marktdimensionierung begann oft mit einer großen Excel-Datei.",
        "Nutzer mussten Daten sammeln, ordnen, Annahmen anwenden, Marktsegmente berechnen und die Ergebnisse für das Review aufbereiten. Je größer die Datei wurde, desto aufwendiger wurde ihre Pflege.",
        "Drei Probleme stachen heraus:",
      ],
      items: [
        {
          lead: "Langsame Recherche",
          body: "Die für die Marktdimensionierung nötigen Daten zu finden und aufzubereiten konnte Wochen dauern.",
        },
        {
          lead: "Schwierige Erklärungen",
          body: "Nutzer konnten kaum erklären, wie die Endzahlen berechnet wurden, was Reviews erschwerte.",
        },
        {
          lead: "Getrennte Produkterlebnisse",
          body: "Das kostenlose TAM und die bezahlten Funktionen SAM und Customer Fit sollten sich wie Teile desselben Produkts anfühlen, nicht wie getrennte Werkzeuge.",
        },
      ],
    },
    goals: {
      label: "Ziele + Leitstern",
      heading:
        "Marktdimensionierung leichter zu recherchieren, zu verstehen und weiterzugeben.",
      emphasis: ["zu recherchieren, zu verstehen und weiterzugeben"],
      body: [
        "Ziel war ein Rechner, der die Arbeit vereinfacht, ohne die Logik hinter den Zahlen zu verbergen.",
      ],
      items: [
        {
          lead: "Recherchezeit verkürzen",
          body: "Nutzern helfen, schneller vom Finden der Marktdaten zum Arbeiten mit ihnen zu kommen.",
        },
        {
          lead: "Die Rechnung sichtbar machen",
          body: "Annahmen, Eingaben und Berechnungen klar zeigen, damit Nutzer die Ergebnisse erklären und ihnen vertrauen können.",
        },
        {
          lead: "Tiefere Analysen ermöglichen",
          body: "Eine verbundene Grundlage für TAM, SAM und Customer Fit schaffen, wenn Nutzer von einfacher Marktdimensionierung zu tieferer Bewertung übergehen.",
        },
        {
          lead: "Ergebnisse leichter vermitteln",
          body: "Teams helfen, Szenarien zu vergleichen und board-taugliche Diagramme mit einheitlichen Fußnoten zu exportieren.",
        },
      ],
    },
    process: {
      label: "Prozess + zentrale Erkenntnisse",
      heading: "Zuerst wollte ich verstehen, wie Teams Märkte heute berechnen.",
      emphasis: ["wie Teams Märkte heute berechnen"],
      body: [
        "Ich habe Stakeholder-Interviews mit PM-, RevOps- und Finance-Teams geführt, um zu verstehen, wie sie Märkte dimensionieren, was sie vom Rechner brauchen und wo der bestehende Prozess Reibung erzeugt.",
        "Außerdem habe ich vergleichbare Werkzeuge am Markt analysiert, um gängige Muster, Lücken und Chancen zu erkennen.",
        "Die Recherche zeigte mir, wo das Erlebnis einfacher werden musste — und wo es mehr Details offenlegen sollte.",
      ],
      insights: [
        {
          lead: "Erkenntnis 1: Eine Zahl ist nur so nützlich wie ihre Erklärung.",
          body: [
            "Nutzer brauchten mehr als eine endgültige Marktgröße.",
            "Sie mussten verstehen, woher die Zahl kam, welche Annahmen sie prägten und wie sie sie anderen erklären konnten.",
            "Damit wurde Transparenz zum zentralen Designprinzip: Der Rechner sollte die Begründung hinter dem Ergebnis zeigen, nicht nur das Ergebnis selbst.",
          ],
        },
        {
          lead: "Erkenntnis 2: Recherche ist Teil der Berechnung.",
          body: [
            "Die Arbeit begann nicht erst, wenn Nutzer Zahlen in einen Rechner eingaben.",
            "Viel Zeit floss in das Finden, Aufbereiten und Ordnen der Daten, die für einen Markt nötig waren.",
            "Die Chance lag darin, die Recherche näher an die Berechnung zu bringen und die Lücke zwischen dem Finden und dem Nutzen von Daten zu verkleinern.",
          ],
        },
        {
          lead: "Erkenntnis 3: Ein einfacher Einstieg braucht Raum zum Wachsen.",
          body: [
            "TAM war der Einstieg, aber das Produkt musste mit der Zeit tiefere Marktanalysen tragen.",
            "Die kostenlose und die kostenpflichtige Variante mussten sich deshalb von Anfang an zusammenhängend anfühlen, damit Nutzer zu SAM und Customer Fit wechseln konnten, ohne ein ganz neues Produkt lernen zu müssen.",
          ],
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading: "Ein Rechner, der die Arbeit sichtbar macht.",
      emphasis: ["die Arbeit sichtbar macht"],
      body: [
        "Ich habe den TAM Calculator um drei Prinzipien herum gestaltet: Klarheit, Struktur und Kontinuität.",
        "Das Erlebnis führt Nutzer durch die Marktdimensionierung, ohne die zugrunde liegende Logik zu verbergen. Eingaben, Annahmen, Berechnungen und Ergebnisse sind in einem verständlicheren Ablauf geordnet.",
        "Statt den Rechner als einzelnes Formular zu behandeln, habe ich ihn als Arbeitsbereich gestaltet, in dem Nutzer Marktszenarien erkunden, die Zahlen verstehen und Ergebnisse für andere aufbereiten.",
        "Die Grundlage trägt auch die weitere Richtung des Produkts — von TAM zu SAM und Customer Fit.",
      ],
      media: {
        kind: "image",
        ratio: "4/3",
        src: "/tam-calculator-inputs.webp",
        alt: "Die Oberfläche des TAM Calculators",
      },
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Die Rechnung verständlich machen",
          benefit: "Zeigen, wie jede Zahl entsteht.",
          body: [
            "Marktdimensionierung wird schwer erklärbar, wenn die Berechnung in einer Tabelle verborgen ist.",
            "Ich habe das Erlebnis so gestaltet, dass Annahmen und Formeln sichtbar sind, damit Nutzer verstehen, wie die Endzahl entsteht.",
            "So wurde der Rechner von einem Werkzeug, das nur ein Ergebnis liefert, zu einem, das Diskussion und Review unterstützt.",
            "Ziel war nicht, die Komplexität aus der Berechnung zu entfernen, sondern sie leichter nachvollziehbar zu machen.",
          ],
          media: {
            kind: "image",
            ratio: "4/3",
            src: "/tam-calculator-compare.webp",
            alt: "Sichtbare Eingaben & Formeln",
          },
        },
        {
          headline: "Eine klarere Informationsarchitektur",
          benefit: "Die Arbeit so ordnen, wie Nutzer denken.",
          body: [
            "Der Rechner musste verschiedene Arten von Informationen tragen: Markteingaben, Segmente, Filter, Berechnungen und Ergebnisse.",
            "Ich habe an der Informationsarchitektur gearbeitet, um eine logischere Beziehung zwischen diesen Elementen herzustellen.",
            "Die Struktur half Nutzern, klarer zu erkennen, wo sie sich befanden, woran sie arbeiteten und wie sich jede Entscheidung auf das Ergebnis auswirkte.",
            "Sie schuf außerdem eine Grundlage für weitere Funktionen, ohne dass das Produkt in Einzelteile zerfällt.",
          ],
          media: {
            kind: "image",
            ratio: "4/3",
            src: "/tam-calculator-dashboard.webp",
            alt: "Die Informationsarchitektur des Rechners",
          },
        },
        {
          headline: "Von TAM zu einem umfassenderen System",
          benefit: "Über die erste Berechnung hinaus gestalten.",
          body: [
            "TAM war der Ausgangspunkt, aber das Produkt musste zu SAM und Customer Fit wachsen.",
            "Ich habe das Erlebnis so gestaltet, dass sich diese Funktionen wie verbundene Teile eines Systems anfühlen.",
            "Das hieß, über einzelne Screens hinauszudenken: wie Nutzer zwischen verschiedenen Arten der Marktanalyse wechseln, wie ihre Arbeit erhalten bleibt und wie das Produkt mit der Zeit anspruchsvollere Bedürfnisse tragen kann.",
          ],
          media: {
            kind: "image",
            ratio: "4/3",
            src: "/tam-calculator-clone.webp",
            alt: "TAM, SAM und Customer Fit als ein System",
          },
        },
        {
          headline: "Ein Designsystem für ein komplexes Produkt",
          benefit: "Konsistenz, ohne die Arbeit zu bremsen.",
          body: [
            "Der Rechner vereinte dichte Informationen, komplexe Eingaben und verschiedene Arten von Ergebnissen.",
            "Ich habe ein wiederverwendbares Designsystem geschaffen, um einheitliche Muster im gesamten Produkt zu etablieren.",
            "Das System half, Komponenten zu vereinheitlichen, die visuelle Konsistenz zu verbessern und neue Funktionen leichter zu gestalten und zu entwickeln.",
            "Es gab dem Team außerdem eine gemeinsame Grundlage, um das Erlebnis in ein wartbares Produkt zu übersetzen.",
          ],
        },
      ],
    },
    gallery: {
      label: "Quer durch das Werkzeug",
      items: [
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-sam.webp",
          alt: "Eingaben für den Serviceable Available Market",
        },
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-upload.webp",
          alt: "Eine Kundenliste hochladen",
        },
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-file-status.webp",
          alt: "Dateistatus nach der Verarbeitung",
        },
        {
          kind: "image",
          ratio: "4/3",
          src: "/tam-calculator-add-filter.webp",
          alt: "Einen neuen Vergleich starten",
        },
      ],
    },
    outcomes: {
      label: "Ergebnisse",
      heading: "Schnellere Recherche, klarere Entscheidungen.",
      emphasis: ["klarere Entscheidungen"],
      body: [
        "Der neu gestaltete Rechner verkürzte die Datenrecherche von 4 Wochen auf unter 1 Woche.",
        "Über die gesparte Zeit hinaus ließ sich Marktdimensionierung mit dem neuen Erlebnis leichter erklären und weitergeben.",
        "Führungskräfte sagten, die Annahmen und Zahlen seien in Reviews „deutlich vertrauenswürdiger“. Teams schätzten außerdem, TAM-Szenarien zu vergleichen und board-taugliche Diagramme mit einheitlichen Fußnoten zu exportieren.",
        "Für die Entwicklung machten das strukturierte Design und der Handoff es leichter, die Abläufe in eine wartbare Codebasis zu übersetzen.",
      ],
    },
    reflections: {
      label: "Reflexionen",
      items: [
        {
          mark: "1",
          lead: "Klarheit ist eine Produktentscheidung.",
          body: [
            "In einem Werkzeug, das auf Berechnungen aufbaut, ist es verlockend, immer mehr Regler und Funktionen hinzuzufügen.",
            "Doch Eingaben, Annahmen und Formeln klar zu zeigen kann wertvoller sein als eine weitere fortgeschrittene Funktion.",
          ],
        },
        {
          mark: "2",
          lead: "Design und Entwicklung brauchen gemeinsame Begriffe.",
          body: [
            "Ein Rechner hängt von präzisen Beziehungen zwischen Segmenten, Filtern, Eingaben und Ergebnissen ab.",
            "Diese Begriffe früh abzustimmen machte das Erlebnis leichter zu gestalten, zu bauen und zu pflegen.",
          ],
        },
        {
          mark: "3",
          lead: "Für die nächste Stufe gestalten, nicht nur für das erste Release.",
          body: [
            "TAM war der Einstieg, aber das Produkt musste tiefere Marktanalysen tragen.",
            "TAM, SAM und Customer Fit als ein System zu denken half, isolierte Erlebnisse zu vermeiden, die später schwer zu verbinden gewesen wären.",
          ],
        },
        {
          mark: "4",
          lead: "Analytics machen Iteration fundierter.",
          body: [
            "MS Clarity zusammen mit Stakeholder-Feedback zu nutzen half, Verbesserungsbedarf zu erkennen, und stützte Entscheidungen auf beobachtetes Verhalten statt auf Annahmen.",
          ],
        },
      ],
    },
  },
};
