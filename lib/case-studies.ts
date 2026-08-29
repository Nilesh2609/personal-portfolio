import type { Locale } from "@/lib/i18n";

export interface CaseStudy {
  slug: string;
  meta: string;
  title: string;
  oneLiner: string;
  tags: string[];
  viewed: boolean;
  problem: string;
  approach: string;
  outcome: string;
  metric: string;
}

export const caseStudySlugs = [
  "hotel-rennshuh",
  "nexsales-pipeline",
  "nexsales-reporting",
  "ai-vibe-coded-project",
] as const;

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "hotel-rennshuh",
      meta: "Internship",
      title: "Hotel Rennshuh",
      oneLiner: "A booking flow rebuilt around the front desk, not the funnel.",
      tags: ["0→1", "Booking flow", "Shipped"],
      viewed: true,
      problem:
        "[PLACEHOLDER] The booking flow was designed for conversion metrics, while the people living in it every day were front-desk staff handling exceptions.",
      approach:
        "[PLACEHOLDER] Shadowed front-desk shifts, mapped the real sequence of interruptions, and rebuilt the flow around recovery rather than the happy path.",
      outcome:
        "[PLACEHOLDER] Shipped to the property and used daily, with fewer abandoned bookings handed to staff to finish manually.",
      metric: "placeholder metric",
    },
    {
      slug: "nexsales-pipeline",
      meta: "Product",
      title: "Nexsales, case one",
      oneLiner: "Pipeline tooling for teams who live in one table all day.",
      tags: ["Pipeline tooling", "Design system", "Shipped"],
      viewed: false,
      problem:
        "[PLACEHOLDER] Sales teams spent their entire day inside a single dense table that had grown one column at a time.",
      approach:
        "[PLACEHOLDER] Rebuilt the table as a system — density modes, consistent row actions, and a component set the team could extend without me.",
      outcome:
        "[PLACEHOLDER] Adopted across the product, with the design system absorbing later features instead of forking.",
      metric: "placeholder metric",
    },
    {
      slug: "nexsales-reporting",
      meta: "Product",
      title: "Nexsales, case two",
      oneLiner: "A second pass at reporting — fewer numbers, better ones.",
      tags: ["Reporting", "Research", "In progress"],
      viewed: false,
      problem:
        "[PLACEHOLDER] Reporting showed everything it could measure, which meant nobody could tell what mattered.",
      approach:
        "[PLACEHOLDER] Interviewed the people who actually acted on the reports and cut the surface down to the decisions they were making.",
      outcome:
        "[PLACEHOLDER] In progress — first cut in testing with a pilot group.",
      metric: "placeholder metric",
    },
    {
      slug: "ai-vibe-coded-project",
      meta: "Side project",
      title: "AI vibe coded project",
      oneLiner: "Two weekends, one prompt loop, a surprisingly usable app.",
      tags: ["0→1", "Prototype", "2 weekends"],
      viewed: false,
      problem:
        "[PLACEHOLDER] I wanted to find out how far design intent survives when the build happens at prompt speed.",
      approach:
        "[PLACEHOLDER] Designed and built in the same loop, treating each prompt as a spec and each render as a critique.",
      outcome:
        "[PLACEHOLDER] A working app in two weekends, and a much clearer sense of where AI tooling helps and where it flattens the work.",
      metric: "placeholder metric",
    },
  ],
  de: [
    {
      slug: "hotel-rennshuh",
      meta: "Praktikum",
      title: "Hotel Rennshuh",
      oneLiner:
        "Eine Buchungsstrecke, neu gedacht von der Rezeption aus — nicht vom Funnel.",
      tags: ["0→1", "Buchungsstrecke", "Veröffentlicht"],
      viewed: true,
      problem:
        "[PLATZHALTER] Die Buchungsstrecke war auf Conversion-Kennzahlen ausgelegt, während die Menschen, die täglich damit arbeiteten, Ausnahmen an der Rezeption abfingen.",
      approach:
        "[PLATZHALTER] Schichten an der Rezeption begleitet, die tatsächliche Abfolge der Unterbrechungen kartiert und den Ablauf um die Fehlerfälle herum neu gebaut.",
      outcome:
        "[PLATZHALTER] Im Hotel ausgerollt und täglich im Einsatz, mit weniger abgebrochenen Buchungen, die das Team manuell nacharbeiten musste.",
      metric: "Platzhalter-Kennzahl",
    },
    {
      slug: "nexsales-pipeline",
      meta: "Produkt",
      title: "Nexsales, Fall eins",
      oneLiner: "Pipeline-Tools für Teams, die den ganzen Tag in einer Tabelle leben.",
      tags: ["Pipeline-Tools", "Designsystem", "Veröffentlicht"],
      viewed: false,
      problem:
        "[PLATZHALTER] Vertriebsteams verbrachten den ganzen Tag in einer einzigen dichten Tabelle, die Spalte für Spalte gewachsen war.",
      approach:
        "[PLATZHALTER] Die Tabelle als System neu gebaut — Dichte-Modi, einheitliche Zeilenaktionen und ein Komponentenset, das das Team ohne mich erweitern kann.",
      outcome:
        "[PLATZHALTER] Im ganzen Produkt übernommen; das Designsystem trägt spätere Features mit, statt zu zerfasern.",
      metric: "Platzhalter-Kennzahl",
    },
    {
      slug: "nexsales-reporting",
      meta: "Produkt",
      title: "Nexsales, Fall zwei",
      oneLiner: "Ein zweiter Anlauf beim Reporting — weniger Zahlen, dafür bessere.",
      tags: ["Reporting", "Nutzerforschung", "In Arbeit"],
      viewed: false,
      problem:
        "[PLATZHALTER] Das Reporting zeigte alles, was messbar war — und damit konnte niemand mehr erkennen, worauf es ankam.",
      approach:
        "[PLATZHALTER] Mit den Menschen gesprochen, die tatsächlich auf Basis der Berichte handeln, und die Oberfläche auf ihre Entscheidungen zusammengestrichen.",
      outcome:
        "[PLATZHALTER] In Arbeit — die erste Fassung wird gerade mit einer Pilotgruppe getestet.",
      metric: "Platzhalter-Kennzahl",
    },
    {
      slug: "ai-vibe-coded-project",
      meta: "Nebenprojekt",
      title: "KI-Projekt, vibe-coded",
      oneLiner:
        "Zwei Wochenenden, eine Prompt-Schleife, eine überraschend brauchbare App.",
      tags: ["0→1", "Prototyp", "2 Wochenenden"],
      viewed: false,
      problem:
        "[PLATZHALTER] Ich wollte herausfinden, wie viel gestalterische Absicht überlebt, wenn im Prompt-Tempo gebaut wird.",
      approach:
        "[PLATZHALTER] Gestaltet und gebaut in derselben Schleife — jeder Prompt eine Spezifikation, jedes Rendering eine Kritik.",
      outcome:
        "[PLATZHALTER] Eine funktionierende App in zwei Wochenenden und ein deutlich klareres Gefühl dafür, wo KI-Werkzeuge helfen und wo sie die Arbeit einebnen.",
      metric: "Platzhalter-Kennzahl",
    },
  ],
};

export function getCaseStudy(
  locale: Locale,
  slug: string,
): CaseStudy | undefined {
  return caseStudies[locale].find((cs) => cs.slug === slug);
}
