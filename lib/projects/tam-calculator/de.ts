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
        "Datenrecherche durch ein maßgeschneidertes Berechnungstool beschleunigen",
      tags: [
        "0 to 1 Produktdesign",
        "Marktdimensionierung",
        "11 Monate",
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
      body: "Ein Werkzeug zur Marktdimensionierung für PMs, RevOps und Finance, das sich so einfach anfühlt wie ein Taschenrechner. Weil es die Rechnung hinter jeder Zahl zeigt, berechnen Teams TAM, SAM und SOM ohne fehleranfällige Tabellen und können sie in jedem Review erklären.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Oberfläche", value: "Webbasiertes B2B-SaaS-Werkzeug" },
        { label: "Rolle", value: "Product Designer (allein)" },
        {
          label: "Team",
          value: "PM ∙ Delivery Manager ∙ Entwicklung ∙ Data Analyst ∙ QA",
        },
        {
          label: "Umfang",
          value: "UX ∙ IA und Produktarchitektur ∙ Prototyping ∙ Analytics",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "Zweifel an der Tabelle",
        body: "Teams berechneten Märkte in großen Excel-Dateien, die langsam zu pflegen und leicht kaputtzumachen waren — also begannen alle, den Zahlen zu misstrauen. Selbst wenn die Rechnung stimmte, war sie im Review schwer zu erklären.",
      },
      {
        label: "Lösung",
        name: "Die Rechnung zeigen",
        body: "Ich habe einen Rechner gestaltet, der jede Eingabe und Formel sichtbar hält, mit TAM, SAM und Customer Fit als einem zusammenhängenden System.",
      },
      {
        label: "Ergebnis",
        name: "Zahlen, denen man traut",
        body: "Die Datenrecherche sank von vier Wochen auf unter eine, und Führungskräfte nannten die Zahlen im Review „deutlich vertrauenswürdiger“. Die Entwicklung nannte den Handoff „unkompliziert“.",
      },
    ],
    context: {
      label: "Kontext",
      heading:
        "Der TAM Calculator ist ein Werkzeug zur Marktdimensionierung für PMs, RevOps und Finance.",
      emphasis: [
        "Werkzeug zur Marktdimensionierung",
        "PMs, RevOps und Finance",
      ],
      body: [
        "Und was berechnet er? In der kostenlosen Version den Total Addressable Market, in der bezahlten zusätzlich Serviceable Addressable Market und Customer Fit.",
        "Zu jeder Zahl gehört die Rechnung dahinter, und Teams können board-taugliche Diagramme mit klaren Fußnoten exportieren und abteilungsübergreifend teilen.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "Teams berechneten Märkte in Tabellen, denen niemand so recht traute, mit Zahlen, die niemand leicht erklären konnte.",
      emphasis: ["niemand so recht traute", "niemand leicht erklären konnte"],
      body: "Die Marktdimensionierung steckte in großen, fragilen Excel-Dateien. Damit hatten die Teams zu kämpfen:",
      painPoints: [
        "Tabellen, die langsam zu pflegen und leicht kaputtzumachen waren",
        "Zahlen, die sich im Review schwer erklären ließen",
        "Eine kostenlose und eine bezahlte Stufe, die wie zwei getrennte Produkte wirkten",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "Die Tabellen, mit denen Teams Märkte berechneten",
      },
    },
    goals: {
      label: "Ziele + Nordstern",
      heading:
        "Einen Rechner gestalten, der sich einfach anfühlt, seine Rechnung zeigt und mit dem Team von TAM zu SAM und Customer Fit wächst.",
      emphasis: ["seine Rechnung zeigt", "mit dem Team"],
      items: [
        {
          lead: "Vertrauen schaffen",
          body: "Eingaben und Formeln klar zeigen, damit jede Zahl prüfbar und erklärbar ist.",
        },
        {
          lead: "Tabellen ersetzen",
          body: "Teams Märkte berechnen lassen, ohne mit großen, fehleranfälligen Excel-Dateien zu ringen.",
        },
        {
          lead: "Die Stufen verbinden",
          body: "Das Upgrade von kostenlosem TAM zu bezahltem SAM und Customer Fit wie ein System wirken lassen.",
        },
        {
          lead: "Power-User gewinnen",
          body: "Gelegenheitsnutzer zu Power-Usern machen, je tiefer sie einsteigen.",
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
        "Ich habe PMs, RevOps und Finance interviewt, vergleichbare Werkzeuge recherchiert und nach dem Launch echtes Verhalten mit MS Clarity beobachtet.",
      emphasis: ["PMs, RevOps und Finance", "MS Clarity"],
      insights: [
        {
          lead: "Erkenntnis 1: Fragile Tabellen",
          body: "Große Excel-Dateien brauchten Zeit zur Pflege und brachen oft, sodass die Zahlen darin angezweifelt wurden.",
        },
        {
          lead: "Erkenntnis 2: Die Erklärungslücke",
          body: "PMs und RevOps konnten anderen kaum erklären, wie TAM berechnet wurde, was jedes Review erschwerte.",
        },
        {
          lead: "Erkenntnis 3: Zwei Werkzeuge in Verkleidung",
          body: "Kostenlos und bezahlt wirkten getrennt, sodass der Schritt von TAM zu SAM und Customer Fit sich wie ein Neuanfang anfühlte.",
        },
      ],
    },
    solution: {
      label: "Lösung",
      heading:
        "TAM Calculator, ein transparentes Werkzeug zur Marktdimensionierung, das die Rechnung hinter jeder Zahl zeigt und in einem System von TAM zu SAM und Customer Fit wächst.",
      emphasis: ["die Rechnung hinter jeder Zahl", "einem System"],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "Die Oberfläche des TAM Calculator",
      },
    },
    deepDives: {
      label: "Design im Detail",
      items: [
        {
          headline: "Sichtbare Eingaben & Formeln",
          benefit: "Zahlen, die jeder prüfen kann",
          body: "Jede Eingabe und Formel bleibt bewusst sichtbar. Die Rechnung zu zeigen schuf mehr Vertrauen, als zusätzliche Regler es getan hätten, und gab PMs und RevOps eine Möglichkeit, jede Zahl im Review nachvollziehbar zu erklären.",
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Sichtbare Eingaben & Formeln",
          },
        },
        {
          headline: "Board-taugliche Diagramme",
          benefit: "Szenarien abteilungsübergreifend teilen",
          body: "Teams vergleichen TAM-Szenarien und exportieren Diagramme mit einheitlichen Fußnoten, sodass dieselben Zahlen in jedem Review gleich gelesen werden.",
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Board-taugliche Diagramme",
          },
        },
        {
          headline: "Ein zusammenhängendes System",
          benefit: "upgraden, ohne neu anzufangen",
          body: "Ich habe TAM, SAM und Customer Fit als ein System statt als drei Werkzeuge gestaltet. Kostenlos und bezahlt teilen dieselbe Struktur, sodass ein Upgrade Tiefe hinzufügt, statt zurück an den Anfang zu schicken.",
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "Ein zusammenhängendes System",
          },
        },
      ],
    },
    reflections: {
      label: "Reflexionen",
      items: [
        {
          mark: "1",
          lead: "Klarheit schlägt Komplexität",
          body: "Eingaben und Formeln klar zu zeigen schuf mehr Vertrauen als zusätzliche Regler.",
        },
        {
          mark: "2",
          lead: "Begriffe früh abstimmen",
          body: "Gemeinsame Begriffe für Segmente, Filter und Ergebnisse machten den Rechner leichter zu bauen und zu pflegen.",
        },
        {
          mark: "3",
          lead: "Kostenlos und bezahlt verbinden",
          body: "TAM, SAM und Customer Fit als ein System zu gestalten vermied Sackgassen beim Upgrade.",
        },
      ],
    },
    nextSteps: {
      label: "Was ich als Nächstes tun würde",
      items: [
        {
          heading: "Customer Fit um ein Ideal Customer Profile erweitern",
          emphasis: ["Ideal Customer Profile"],
          body: "Customer Fit sollte weiter wachsen — mit einem Ideal Customer Profile und einer „Clone Your Customer“-Funktion als nächstem Schritt auf der Roadmap.",
        },
      ],
    },
  },
};
