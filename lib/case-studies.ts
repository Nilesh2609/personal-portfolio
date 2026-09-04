import type { Locale } from "@/lib/i18n";

export interface CaseStudy {
  slug: string;
  meta: string;
  title: string;
  oneLiner: string;
  highlight?: string;
  tags: string[];
  cover?: string;
  viewed: boolean;
  problem: string;
  approach: string;
  outcome: string;
  metric: string;
}

export const caseStudySlugs = [
  "hotel-rennschuh",
  "leadflo",
  "tam-calculator",
  "nileshai",
] as const;

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "hotel-rennschuh",
      meta: "Working student",
      title: "Hotel Rennschuh",
      oneLiner:
        "I rebuilt a 100-room hotel's booking journey around how guests actually decide, growing direct bookings 36%.",
      highlight: "direct bookings 36%",
      tags: ["0→1", "Booking flow", "Handed off"],
      cover: "/cover-hotel-rennschuh.webp",
      viewed: true,
      problem:
        "The hotel's website looked visually outdated and was failing to turn visitors into direct bookings. The path to booking didn't match how guests actually make the decision.",
      approach:
        "Competitive research, market research and gap analysis to find where the experience broke down, then a read of the booking data behind it. That became a new navigation model and an end-to-end redesign of the booking journey, checked with hotel staff so it stayed operationally realistic.",
      outcome:
        "Direct online bookings up 36% and NPS consistently above 50, handed off to developers. The work extended into my master's thesis on GDPR compliance and tracking tools.",
      metric: "NPS consistently above 50",
    },
    {
      slug: "leadflo",
      meta: "In-house product",
      title: "LeadFlo",
      oneLiner:
        "I folded five disconnected sales tools into one workspace, cutting campaign setup 35% for the BDRs living in them.",
      highlight: "campaign setup 35%",
      tags: ["Sales workflow", "Design system", "Shipped"],
      cover: "/cover-leadflo.webp",
      viewed: false,
      problem:
        "BDRs juggled five disconnected tools — Goldmine, RightLeads, execution and reporting — to launch a single campaign. That meant duplicate records, inconsistent metrics and constant context-switching, with analysts a bottleneck for every report request.",
      approach:
        "1:1s with each module owner to map the full workflow, then shadowing BDRs and analysts in live sessions to find the real friction. Unified the five tools on one shared object model, and made reporting template-first with “explain this” nudges so teams stopped queuing behind an analyst.",
      outcome:
        "35% faster end-to-end campaign setup and 30% fewer analyst-dependent report requests, on a 100+ component design system that later features shipped on top of.",
      metric: "35% faster campaign setup",
    },
    {
      slug: "tam-calculator",
      meta: "In-house product",
      title: "TAM Calculator",
      oneLiner:
        "I moved market sizing out of spreadsheets nobody trusted, giving PMs and finance numbers they could defend in a board review.",
      tags: ["Market sizing", "Research", "Shipped"],
      cover: "/cover-tam-calculator.webp",
      viewed: false,
      problem:
        "PMs, RevOps and Finance sized TAM/SAM/SOM in complex Excel files. The numbers were slow to produce, easy to break, and hard to defend in a stakeholder review.",
      approach:
        "Stakeholder interviews to find where trust actually broke down, then designed TAM, SAM and Customer Fit as one connected system rather than three separate tools. Inputs and formulas stay visible on purpose, and MS Clarity watched real behaviour after launch.",
      outcome:
        "Business leaders said the numbers were much easier to trust and developers called the handoff straightforward. Free and paid read as one upgrade path instead of two disconnected products.",
      metric: "Board-ready scenarios, no spreadsheet",
    },
    {
      slug: "nileshai",
      meta: "Side project",
      title: "nileshai",
      oneLiner:
        "I built the terminal that answers as me, and the same markdown knowledge base now feeds this site's chatbot.",
      tags: ["0→1", "AI", "Live"],
      cover: "/cover-nileshai.webp",
      viewed: false,
      problem:
        "Portfolio sites are passive. I wanted recruiters, collaborators and curious strangers to interrogate the work in conversation instead of scrolling past it.",
      approach:
        "Designed and built an AI terminal interface, with the aesthetic borrowed from Alien Isolation. It answers from a knowledge base of markdown files covering skills, experience, projects and personality, and operator modes tune the answer to whoever is asking.",
      outcome:
        "Live at nileshai.vercel.app with an exportable chat log. The same markdown knowledge base now feeds the chatbot on this site.",
      metric: "Live",
    },
  ],
  de: [
    {
      slug: "hotel-rennschuh",
      meta: "Werkstudent",
      title: "Hotel Rennschuh",
      oneLiner:
        "Ich habe die Buchungsstrecke eines 100-Zimmer-Hotels daran ausgerichtet, wie Gäste tatsächlich entscheiden, und die Direktbuchungen um 36 % gesteigert.",
      highlight: "die Direktbuchungen um 36 % gesteigert",
      tags: ["0→1", "Buchungsstrecke", "Übergeben"],
      cover: "/cover-hotel-rennschuh.webp",
      viewed: true,
      problem:
        "Die Website des Hotels wirkte veraltet und verwandelte Besucher kaum in Direktbuchungen. Der Weg zur Buchung passte nicht dazu, wie Gäste tatsächlich entscheiden.",
      approach:
        "Wettbewerbs- und Marktrecherche sowie eine Gap-Analyse, um zu finden, wo die Erfahrung bricht, dazu eine Auswertung der Buchungsdaten. Daraus entstand ein neues Navigationsmodell und eine durchgängig neu gestaltete Buchungsstrecke — abgestimmt mit dem Hotelteam, damit sie im Alltag tragfähig bleibt.",
      outcome:
        "36 % mehr Direktbuchungen und NPS dauerhaft über 50, Übergabe an die Entwicklung abgeschlossen. Die Arbeit mündete in meine Masterarbeit zu DSGVO-Konformität und Tracking-Tools.",
      metric: "NPS dauerhaft über 50",
    },
    {
      slug: "leadflo",
      meta: "Internes Produkt",
      title: "LeadFlo",
      oneLiner:
        "Ich habe fünf getrennte Vertriebstools zu einem Arbeitsbereich zusammengeführt und die Kampagnenerstellung für BDRs um 35 % beschleunigt.",
      highlight: "um 35 % beschleunigt",
      tags: ["Vertriebsprozess", "Designsystem", "Veröffentlicht"],
      cover: "/cover-leadflo.webp",
      viewed: false,
      problem:
        "BDRs jonglierten fünf getrennte Tools — Goldmine, RightLeads, Ausführung und Reporting —, um eine einzige Kampagne zu starten. Die Folge: doppelte Datensätze, uneinheitliche Kennzahlen und ständiger Kontextwechsel, während Analysten bei jeder Berichtsanfrage zum Engpass wurden.",
      approach:
        "Einzelgespräche mit allen Modulverantwortlichen, um den gesamten Ablauf zu kartieren, danach BDRs und Analysten in laufenden Sitzungen begleitet. Die fünf Tools auf einem gemeinsamen Objektmodell vereint und das Reporting auf Vorlagen umgestellt, mit Hinweisen, die Kennzahlen selbst erklären.",
      outcome:
        "35 % schnellere Kampagnenerstellung und 30 % weniger analystenabhängige Berichtsanfragen — auf einem Designsystem mit über 100 Komponenten, auf dem spätere Features aufsetzen.",
      metric: "35 % schnellere Kampagnenerstellung",
    },
    {
      slug: "tam-calculator",
      meta: "Internes Produkt",
      title: "TAM Calculator",
      oneLiner:
        "Ich habe die Marktdimensionierung aus Tabellen geholt, denen niemand traute, und PMs und Finance Zahlen gegeben, die im Board-Review standhalten.",
      tags: ["Marktdimensionierung", "Nutzerforschung", "Veröffentlicht"],
      cover: "/cover-tam-calculator.webp",
      viewed: false,
      problem:
        "PMs, RevOps und Finance berechneten TAM/SAM/SOM in komplexen Excel-Dateien. Die Zahlen entstanden langsam, brachen leicht und ließen sich im Stakeholder-Review kaum begründen.",
      approach:
        "Stakeholder-Interviews, um zu finden, wo das Vertrauen tatsächlich bricht. TAM, SAM und Customer Fit als ein zusammenhängendes System gestaltet statt als drei getrennte Werkzeuge. Eingaben und Formeln bleiben bewusst sichtbar, und MS Clarity beobachtete das reale Verhalten nach dem Launch.",
      outcome:
        "Führungskräfte nannten die Zahlen deutlich vertrauenswürdiger, die Entwicklung die Übergabe unkompliziert. Kostenlose und bezahlte Stufe lesen sich als ein Upgrade-Pfad statt als zwei getrennte Produkte.",
      metric: "Board-taugliche Szenarien, ohne Tabelle",
    },
    {
      slug: "nileshai",
      meta: "Nebenprojekt",
      title: "nileshai",
      oneLiner:
        "Ich habe das Terminal gebaut, das als ich antwortet — dieselbe Markdown-Wissensbasis speist jetzt den Chatbot dieser Seite.",
      tags: ["0→1", "KI", "Live"],
      cover: "/cover-nileshai.webp",
      viewed: false,
      problem:
        "Portfolioseiten sind passiv. Ich wollte, dass Recruiter, Mitstreiter und neugierige Fremde die Arbeit im Gespräch befragen, statt daran vorbeizuscrollen.",
      approach:
        "Ein KI-Terminal gestaltet und gebaut, ästhetisch bei Alien Isolation geborgt. Es antwortet aus einer Wissensbasis aus Markdown-Dateien zu Skills, Erfahrung, Projekten und Persönlichkeit, und Operator-Modi richten die Antwort auf die fragende Person aus.",
      outcome:
        "Live unter nileshai.vercel.app, mit exportierbarem Chatverlauf. Dieselbe Markdown-Wissensbasis speist jetzt den Chatbot dieser Seite.",
      metric: "Live",
    },
  ],
};

export function getCaseStudy(
  locale: Locale,
  slug: string,
): CaseStudy | undefined {
  return caseStudies[locale].find((cs) => cs.slug === slug);
}
