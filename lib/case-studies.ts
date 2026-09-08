import type { Locale } from "@/lib/i18n";

export type Stat = { value: string; label: string };
export type Block = { label: string; body: string };

/** Marks copy the knowledge base does not cover yet. */
export const TBD = "To be written —";

export interface CaseStudy {
  slug: string;
  /** "case" renders the case study spine, "side" the side project spine. */
  kind: "case" | "side";
  meta: string;
  title: string;
  oneLiner: string;
  highlight?: string;
  tags: string[];
  cover?: string;
  viewed: boolean;
  metric: string;

  headline: string;
  lead: string;
  link?: { label: string; href: string };
  role: string[];
  team: string[];
  timeline: string;
  skills: string[];
  stats?: Stat[];
  overview: string;
  challenge: string;
  process?: Block[];
  decisions: Block[];
  outcomes?: Block[];
  learnings: Block[];
  closing?: string;
}

export const caseStudySlugs = [
  "hotel-rennschuh",
  "leadflo",
  "tam-calculator",
  "nileshai",
  "partypop",
] as const;

/** The work grid on the home page — Partypop is reached from Experiments only. */
export const featuredSlugs = [
  "hotel-rennschuh",
  "leadflo",
  "tam-calculator",
  "nileshai",
] as const;

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "hotel-rennschuh",
      kind: "case",
      meta: "Working student",
      title: "Hotel Rennschuh",
      oneLiner:
        "I redesigned a local hotel's website and booking journey that consistently delivered NPS >50.",
      highlight: "NPS >50",
      tags: ["0→1", "Booking flow", "Handed off"],
      cover: "/cover-hotel-rennschuh.webp",
      viewed: true,
      metric: "NPS consistently above 50",
      headline: "Rebuilding a hotel's booking journey around how guests decide",
      lead: "I redesigned the website and end-to-end booking journey for a 4-star hotel in Göttingen, turning competitive research and the hotel's own booking data into a new navigation model. NPS stayed consistently above 50, and the work extended into my master's thesis.",
      role: ["UX/UI Designer (Werkstudent)"],
      team: [
        "Hotel product owner",
        "Professor advisor",
        "Content and photography",
        "Developers (post-design)",
      ],
      timeline: "July 2025 – March 2026",
      skills: [
        "Competitive research",
        "Market research",
        "Gap analysis",
        "Information architecture",
        "Booking flow design",
        "Figma",
        "Replit",
      ],
      overview:
        "Hotel Rennschuh is a 4-star business and leisure hotel in Göttingen with over 100 rooms and conference facilities. Its website looked dated and was failing to turn visitors into direct bookings. Over nine months I rebuilt the booking journey end to end, checking every decision against how the hotel actually runs day to day.",
      challenge:
        "The hotel's website looked visually outdated and was failing to convert visitors into direct bookings. The booking flow was unclear and not aligned with how guests actually make decisions.",
      process: [
        {
          label: "Research and gap analysis",
          body: "Competitive research, market research and gap analysis to understand where the experience was breaking down.",
        },
        {
          label: "Reading the booking data",
          body: "Translated booking data and the hotel's business goals into a new navigation model.",
        },
        {
          label: "End-to-end redesign",
          body: "Redesigned the full booking journey in Figma, using Replit for concept prototyping.",
        },
      ],
      decisions: [
        {
          label: "Simplified navigation",
          body: "Reduced friction on the path to booking.",
        },
        {
          label: "A 4-star visual language",
          body: "Rebuilt the visual language to match a 4-star hospitality standard.",
        },
        {
          label: "Checked against operations",
          body: "Collaborated with hotel staff so the design stayed operationally realistic.",
        },
      ],
      outcomes: [
        {
          label: "36% more online bookings",
          body: "Educating the owners and staff on UX and conversion tactics drove a 36% increase in online bookings.",
        },
        {
          label: "NPS consistently above 50",
          body: "Guest satisfaction with the booking experience held above 50 throughout.",
        },
        {
          label: "20% faster delivery",
          body: "Coordinating with owners, developers and hotel staff to define clear requirements accelerated project delivery by 20%.",
        },
        {
          label: "Handed off to developers",
          body: "The design was handed off for build, and extended into my master's thesis on GDPR compliance and website tracking tools.",
        },
      ],
      learnings: [
        {
          label: `${TBD} what this project taught you`,
          body: `${TBD} the knowledge base records outcomes for this project but no key learnings, unlike LeadFlo and TAM Calculator.`,
        },
      ],
      closing: "Full case study available as a private walkthrough on request.",
    },
    {
      slug: "leadflo",
      kind: "case",
      meta: "In-house product",
      title: "LeadFlo",
      oneLiner:
        "I designed LeadFlo, a single workspace where BDRs take a campaign from targeting to reporting in one place.",
      tags: ["Sales workflow", "Design system", "Shipped"],
      cover: "/cover-leadflo.webp",
      viewed: false,
      metric: "35% faster campaign setup",
      headline: "Reimagining sales workflows for scattered BDR teams",
      lead: "I redesigned LeadFlo into one workspace so BDRs could launch campaigns faster, switch tools less, and answer client questions without relying on analysts.",
      link: {
        label: "Read the full case study",
        href: "https://nileshdesign.framer.website/projects/leadflo",
      },
      role: ["UI/UX Designer (lead)"],
      team: [
        "Product Directors",
        "Product Manager",
        "Delivery Manager",
        "Frontend & Backend Engineers",
        "Data Analyst",
        "QA",
      ],
      timeline: "December 2023 – June 2024 · 7 months",
      skills: [
        "User experience",
        "Market research",
        "IA & product architecture",
        "Visual design",
        "Design systems",
        "Prototyping",
        "Design handoff",
        "Figma",
        "Miro",
        "Notion",
      ],
      overview:
        "LeadFlo is a unified workspace for business development teams who were previously juggling five disconnected tools just to launch a single campaign. Over seven months I led the end-to-end redesign of that ecosystem into one flow, from targeting through to reporting, so teams could launch faster and explain results without an analyst.",
      challenge:
        "BDRs were juggling five disconnected tools — Goldmine, RightLeads, execution tools and reporting — to launch a single campaign. That meant duplicate records, inconsistent metrics and constant context-switching, and analysts were a bottleneck for every report request.",
      process: [
        {
          label: "Discovery and pain points",
          body: "1:1s with each module owner — Campaigns, Reporting, Goldmine, RightLeads and Data Science — to map the full workflow.",
        },
        {
          label: "Shadowing real users",
          body: "Observed BDRs and analysts in live sessions to find where the friction actually was, rather than where stakeholders assumed it was.",
        },
        {
          label: "Workflow analysis",
          body: "Analysed the complex workflows to identify what could be simplified on the front end.",
        },
      ],
      decisions: [
        {
          label: "One shared object model",
          body: "Unified all five tools into a single cohesive workspace built on a shared object model.",
        },
        {
          label: "A UI that masks complexity",
          body: "Built a modern interface that hid back-end complexity without ornamental noise.",
        },
        {
          label: "Template-first reporting",
          body: "Introduced templates with “explain this” nudges so teams stopped queuing behind an analyst.",
        },
        {
          label: "A 100+ component design system",
          body: "Delivered a design system for consistent, scalable work on everything that came after.",
        },
      ],
      outcomes: [
        {
          label: "35% faster campaign setup",
          body: "Pilot BDRs completed end-to-end campaigns up to 35% faster on the unified workspace.",
        },
        {
          label: "30% fewer analyst-dependent reports",
          body: "A clearer object model and consistent patterns reduced data mismatches and report requests that needed an analyst.",
        },
        {
          label: "More self-serve reporting",
          body: "Templates and nudges increased self-serve report usage and cut ad-hoc requests.",
        },
        {
          label: "A system that outlived the project",
          body: "The 100+ component design system now supports faster feature shipping across Goldmine and RightLeads.",
        },
      ],
      learnings: [
        {
          label: "The object model mattered more than the visuals",
          body: "Getting clear on how leads, accounts, campaigns and results connect mattered more than anything I changed visually.",
        },
        {
          label: "Shadowing beat assumptions",
          body: "Watching real BDRs and analysts drove adoption more than stakeholder opinion did.",
        },
        {
          label: "Pilot before you commit",
          body: "Run a pilot and measure setup time and tool-switching before changing flows, rather than guessing.",
        },
      ],
    },
    {
      slug: "tam-calculator",
      kind: "case",
      meta: "In-house product",
      title: "TAM Calculator",
      oneLiner:
        "I designed a calculator app for a data company that cuts data discovery from 4 weeks to under 1.",
      highlight: "from 4 weeks to under 1",
      tags: ["Market sizing", "Research", "Shipped"],
      cover: "/cover-tam-calculator.webp",
      viewed: false,
      metric: "Board-ready scenarios, no spreadsheet",
      headline: "More than “just a calculator”",
      lead: "I designed a market sizing tool that feels as simple as a calculator but handles the messy reality of TAM, SAM and customer fit for PMs, RevOps and Finance.",
      link: {
        label: "Read the full case study",
        href: "https://nileshdesign.framer.website/projects/tam-calculator",
      },
      role: ["Product Designer (solo)"],
      team: [
        "Product Manager",
        "Delivery Manager",
        "Frontend & Backend Engineers",
        "Data Analyst",
        "QA",
      ],
      timeline: "April 2023 – February 2024 · 11 months",
      skills: [
        "User experience",
        "Market research",
        "IA & product architecture",
        "Visual design",
        "Design systems",
        "Prototyping",
        "Figma",
        "MS Clarity",
        "Notion",
      ],
      overview:
        "TAM Calculator helps PMs, RevOps and Finance build TAM, SAM and SOM without wrestling large Excel files. It shows the math behind every number and lets teams export board-ready charts with clear footnotes. The free tier covers TAM; the paid tier adds SAM and Customer Fit.",
      challenge:
        "PMs, RevOps and Finance relied on complex, breakable Excel files for TAM/SAM/SOM sizing. The numbers were hard to trust and even harder to explain in a stakeholder review, and the free and paid tiers felt like two disconnected products.",
      process: [
        {
          label: "Stakeholder interviews",
          body: "Talked to PMs, RevOps and Finance about how they sized markets today and exactly where trust broke down.",
        },
        {
          label: "Competitive research",
          body: "Quick market research on comparable tools to see what conventions were worth keeping.",
        },
        {
          label: "Synthesis and prioritisation",
          body: "Synthesised the insights and pinpointed the areas that needed to be right first.",
        },
        {
          label: "Validation with analytics",
          body: "Implemented MS Clarity to watch real behaviour after launch and iterate on evidence rather than opinion.",
        },
      ],
      decisions: [
        {
          label: "Show the math",
          body: "Inputs and formulas stay visible on purpose — transparency is what builds trust in a number.",
        },
        {
          label: "Shared terminology with engineering",
          body: "Agreed the vocabulary with developers early to avoid confusion at handoff.",
        },
        {
          label: "One system, not three tools",
          body: "Designed TAM, SAM and Customer Fit as one connected system, with free and paid as a seamless upgrade path.",
        },
      ],
      outcomes: [
        {
          label: "Numbers leaders could trust",
          body: "Business leaders said the assumptions and numbers were “much easier to trust” during reviews.",
        },
        {
          label: "A straightforward handoff",
          body: "Developers called the handoff “straightforward”, making the Figma flows easier to translate into maintainable code.",
        },
        {
          label: "Board-ready scenarios",
          body: "Teams could compare TAM scenarios and share charts with consistent footnotes across departments.",
        },
        {
          label: "No more spreadsheets",
          body: "BDR and business teams stopped wrestling with Excel to size a market.",
        },
      ],
      learnings: [
        {
          label: "Clarity beats complexity",
          body: "Showing the math built more trust than adding advanced controls would have.",
        },
        {
          label: "Free and paid must feel like one system",
          body: "Otherwise the upgrade becomes a dead end rather than a next step.",
        },
        {
          label: "Analytics plus feedback beats guessing",
          body: "MS Clarity alongside stakeholder feedback told us what to iterate on.",
        },
      ],
    },
    {
      slug: "nileshai",
      kind: "side",
      meta: "Side project",
      title: "nileshai",
      oneLiner:
        "I built the terminal that answers as me, taking on a persona based on the role you pick.",
      tags: ["Side project", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
      viewed: false,
      metric: "Live",
      headline: "A portfolio you can interrogate",
      lead: "I designed and built an AI terminal that answers questions about my work from a knowledge base of markdown files, with operator modes that tune the answer to whoever is asking. The aesthetic is borrowed from Alien Isolation.",
      link: { label: "Visit nileshai", href: "https://nileshai.vercel.app" },
      role: ["Solo — designer and vibe coder"],
      team: ["Solo"],
      timeline: `${TBD} start and end dates are not recorded`,
      skills: [
        "Product design",
        "Vibe coding",
        "Cursor",
        "React",
        "TypeScript",
        "Vercel",
      ],
      overview:
        "nileshai is a personal AI portfolio chatbot built as an interactive terminal. Visitors ask about my work, skills and background, and it answers from a knowledge base of markdown files. It has operator modes and an exportable chat log, and the same markdown knowledge base now feeds the chatbot on this site.",
      challenge:
        "Standard portfolio sites are passive. I wanted visitors — recruiters, collaborators and curious strangers — to engage with the work through conversation rather than scrolling past it.",
      decisions: [
        {
          label: "A terminal, not a chat window",
          body: "Chose a terminal UI over a standard chat interface to carry some personality and stand apart.",
        },
        {
          label: "Operator modes",
          body: "Modes such as Collaborator tailor the response to the kind of visitor asking.",
        },
        {
          label: "Markdown as the knowledge base",
          body: "Structured the knowledge as markdown files for easy maintenance and precise retrieval.",
        },
      ],
      learnings: [
        {
          label: `${TBD} what building it taught you`,
          body: `${TBD} the knowledge base records the decisions behind nileshai but no reflections on building it.`,
        },
      ],
    },
    {
      slug: "partypop",
      kind: "side",
      meta: "Side project",
      title: "Partypop",
      oneLiner:
        "I built a party planner that turns ten questions into a full plan: checklist, shopping list, vendors — in under a minute.",
      highlight: "in under a minute",
      tags: ["Side project", "Cursor", "Idea Browser", "Live"],
      cover: "/cover-partypop.webp",
      viewed: false,
      metric: "Live",
      headline: "Taking the overwhelm out of planning a kids' party",
      lead: "I designed and built Partypop end to end as a solo vibe coding project — a party planner for busy parents that turns ten questions into a complete plan.",
      link: {
        label: "Visit Partypop",
        href: "https://party-pop-nine.vercel.app/",
      },
      role: ["Solo — designer and vibe coder"],
      team: ["Solo"],
      timeline: `${TBD} start and end dates are not recorded`,
      skills: [
        "Product design",
        "Vibe coding",
        "Cursor",
        "Claude Code",
        "Convex",
        "Clerk",
        "Vercel",
      ],
      overview:
        "Partypop is a party planning app for parents organising kids' parties. It answers ten quick questions and returns a complete plan — checklist, shopping list, day-of schedule and local vendors — and was built entirely with AI-assisted tooling.",
      challenge:
        "Busy parents organising kids' parties juggle too many moving parts — guest lists, themes, vendors, timelines — with no dedicated tool built for their specific context.",
      decisions: [
        {
          label: "A guided flow over a blank page",
          body: "Focused on reducing planning overwhelm through a simple, guided flow rather than an empty planner.",
        },
        {
          label: `${TBD} the rest of your key decisions`,
          body: `${TBD} the knowledge base describes the approach but does not list design decisions for Partypop the way it does for nileshai.`,
        },
      ],
      learnings: [
        {
          label: `${TBD} what building it taught you`,
          body: `${TBD} no reflections are recorded for Partypop yet.`,
        },
      ],
    },
  ],
  de: [
    {
      slug: "hotel-rennschuh",
      kind: "case",
      meta: "Werkstudent",
      title: "Hotel Rennschuh",
      oneLiner:
        "Ich habe Website und Buchungsstrecke eines lokalen Hotels neu gestaltet — dauerhaft mit einem NPS über 50.",
      highlight: "NPS über 50",
      tags: ["0→1", "Buchungsstrecke", "Übergeben"],
      cover: "/cover-hotel-rennschuh.webp",
      viewed: true,
      metric: "NPS dauerhaft über 50",
      headline:
        "Eine Buchungsstrecke, neu gebaut entlang der Entscheidung der Gäste",
      lead: "Ich habe Website und Buchungsstrecke eines 4-Sterne-Hotels in Göttingen neu gestaltet und Wettbewerbsrecherche sowie die eigenen Buchungsdaten des Hauses in ein neues Navigationsmodell übersetzt. Der NPS lag dauerhaft über 50, und die Arbeit mündete in meine Masterarbeit.",
      role: ["UX/UI-Designer (Werkstudent)"],
      team: [
        "Product Owner des Hotels",
        "Betreuender Professor",
        "Content und Fotografie",
        "Entwicklung (nach dem Design)",
      ],
      timeline: "Juli 2025 – März 2026",
      skills: [
        "Wettbewerbsrecherche",
        "Marktrecherche",
        "Gap-Analyse",
        "Informationsarchitektur",
        "Gestaltung der Buchungsstrecke",
        "Figma",
        "Replit",
      ],
      overview:
        "Das Hotel Rennschuh ist ein 4-Sterne-Business- und Freizeithotel in Göttingen mit über 100 Zimmern und Tagungsräumen. Die Website wirkte veraltet und verwandelte Besucher kaum in Direktbuchungen. In neun Monaten habe ich die Buchungsstrecke durchgängig neu gebaut und jede Entscheidung daran gemessen, wie das Haus tatsächlich arbeitet.",
      challenge:
        "Die Website des Hotels wirkte veraltet und verwandelte Besucher kaum in Direktbuchungen. Der Weg zur Buchung war unklar und passte nicht dazu, wie Gäste tatsächlich entscheiden.",
      process: [
        {
          label: "Recherche und Gap-Analyse",
          body: "Wettbewerbsrecherche, Marktrecherche und Gap-Analyse, um zu verstehen, wo die Erfahrung bricht.",
        },
        {
          label: "Die Buchungsdaten lesen",
          body: "Buchungsdaten und Geschäftsziele des Hotels in ein neues Navigationsmodell übersetzt.",
        },
        {
          label: "Durchgängiger Redesign",
          body: "Die gesamte Buchungsstrecke in Figma neu gestaltet, mit Replit für Konzept-Prototypen.",
        },
      ],
      decisions: [
        {
          label: "Vereinfachte Navigation",
          body: "Weniger Reibung auf dem Weg zur Buchung.",
        },
        {
          label: "Eine 4-Sterne-Bildsprache",
          body: "Die visuelle Sprache auf ein 4-Sterne-Niveau gehoben.",
        },
        {
          label: "Am Betrieb geprüft",
          body: "Mit dem Hotelteam abgestimmt, damit das Design im Alltag tragfähig bleibt.",
        },
      ],
      outcomes: [
        {
          label: "36 % mehr Onlinebuchungen",
          body: "Schulungen der Eigentümer und des Teams zu UX und Conversion brachten 36 % mehr Onlinebuchungen.",
        },
        {
          label: "NPS dauerhaft über 50",
          body: "Die Zufriedenheit mit der Buchungserfahrung lag durchgehend über 50.",
        },
        {
          label: "20 % schnellere Umsetzung",
          body: "Klare Anforderungen gemeinsam mit Eigentümern, Entwicklung und Hotelteam beschleunigten die Umsetzung um 20 %.",
        },
        {
          label: "Übergabe an die Entwicklung",
          body: "Das Design ging in die Umsetzung und mündete in meine Masterarbeit zu DSGVO-Konformität und Tracking-Tools.",
        },
      ],
      learnings: [
        {
          label: `${TBD} was dich dieses Projekt gelehrt hat`,
          body: `${TBD} die Wissensbasis hält für dieses Projekt Ergebnisse fest, aber keine Learnings — anders als bei LeadFlo und TAM Calculator.`,
        },
      ],
      closing:
        "Die vollständige Case Study gibt es auf Anfrage als private Präsentation.",
    },
    {
      slug: "leadflo",
      kind: "case",
      meta: "Internes Produkt",
      title: "LeadFlo",
      oneLiner:
        "Ich habe LeadFlo gestaltet, einen einzigen Arbeitsbereich, in dem BDRs eine Kampagne von der Zielgruppe bis zum Reporting führen.",
      tags: ["Vertriebsprozess", "Designsystem", "Veröffentlicht"],
      cover: "/cover-leadflo.webp",
      viewed: false,
      metric: "35 % schnellere Kampagnenerstellung",
      headline: "Vertriebsabläufe neu gedacht für verstreute BDR-Teams",
      lead: "Ich habe LeadFlo zu einem einzigen Arbeitsbereich umgebaut, damit BDRs Kampagnen schneller starten, weniger zwischen Tools wechseln und Kundenfragen ohne Analysten beantworten können.",
      link: {
        label: "Zur vollständigen Case Study",
        href: "https://nileshdesign.framer.website/projects/leadflo",
      },
      role: ["UI/UX-Designer (Lead)"],
      team: [
        "Product Directors",
        "Product Manager",
        "Delivery Manager",
        "Frontend- und Backend-Entwicklung",
        "Data Analyst",
        "QA",
      ],
      timeline: "Dezember 2023 – Juni 2024 · 7 Monate",
      skills: [
        "User Experience",
        "Marktrecherche",
        "IA und Produktarchitektur",
        "Visuelles Design",
        "Designsysteme",
        "Prototyping",
        "Design-Handoff",
        "Figma",
        "Miro",
        "Notion",
      ],
      overview:
        "LeadFlo ist ein gemeinsamer Arbeitsbereich für Business-Development-Teams, die zuvor fünf getrennte Tools brauchten, um eine einzige Kampagne zu starten. In sieben Monaten habe ich den Redesign dieses Ökosystems geleitet — von der Zielgruppe bis zum Reporting in einem Fluss.",
      challenge:
        "BDRs jonglierten fünf getrennte Tools — Goldmine, RightLeads, Ausführung und Reporting —, um eine einzige Kampagne zu starten. Die Folge: doppelte Datensätze, uneinheitliche Kennzahlen und ständiger Kontextwechsel. Analysten waren bei jeder Berichtsanfrage der Engpass.",
      process: [
        {
          label: "Discovery und Schmerzpunkte",
          body: "Einzelgespräche mit allen Modulverantwortlichen — Kampagnen, Reporting, Goldmine, RightLeads und Data Science —, um den gesamten Ablauf zu kartieren.",
        },
        {
          label: "Echte Nutzer begleiten",
          body: "BDRs und Analysten in laufenden Sitzungen beobachtet, um zu finden, wo die Reibung wirklich sitzt.",
        },
        {
          label: "Workflow-Analyse",
          body: "Die komplexen Abläufe analysiert, um zu erkennen, was sich im Frontend vereinfachen lässt.",
        },
      ],
      decisions: [
        {
          label: "Ein gemeinsames Objektmodell",
          body: "Alle fünf Tools in einem Arbeitsbereich auf einem gemeinsamen Objektmodell vereint.",
        },
        {
          label: "Eine Oberfläche, die Komplexität verbirgt",
          body: "Eine moderne Oberfläche, die die Backend-Komplexität ohne dekorativen Lärm abfängt.",
        },
        {
          label: "Reporting mit Vorlagen zuerst",
          body: "Vorlagen und Hinweise, die Kennzahlen selbst erklären, damit niemand mehr auf einen Analysten wartet.",
        },
        {
          label: "Ein Designsystem mit über 100 Komponenten",
          body: "Grundlage für konsistente und skalierbare Arbeit an allem, was danach kam.",
        },
      ],
      outcomes: [
        {
          label: "35 % schnellere Kampagnenerstellung",
          body: "BDRs im Pilotbetrieb schlossen Kampagnen durchgängig bis zu 35 % schneller ab.",
        },
        {
          label: "30 % weniger analystenabhängige Berichte",
          body: "Ein klareres Objektmodell und einheitliche Muster reduzierten Datenabweichungen und Berichtsanfragen.",
        },
        {
          label: "Mehr Self-Service-Reporting",
          body: "Vorlagen und Hinweise erhöhten die Eigennutzung und senkten Ad-hoc-Anfragen.",
        },
        {
          label: "Ein System, das das Projekt überdauert",
          body: "Das Designsystem trägt heute die Entwicklung neuer Funktionen in Goldmine und RightLeads.",
        },
      ],
      learnings: [
        {
          label: "Das Objektmodell zählte mehr als die Optik",
          body: "Zu klären, wie Leads, Accounts, Kampagnen und Ergebnisse zusammenhängen, wirkte stärker als jede visuelle Änderung.",
        },
        {
          label: "Beobachten schlägt Annahmen",
          body: "Echte BDRs und Analysten zu begleiten trieb die Akzeptanz stärker als Meinungen der Stakeholder.",
        },
        {
          label: "Erst pilotieren, dann festlegen",
          body: "Aufsetzzeit und Tool-Wechsel messen, bevor man Abläufe verändert, statt zu raten.",
        },
      ],
    },
    {
      slug: "tam-calculator",
      kind: "case",
      meta: "Internes Produkt",
      title: "TAM Calculator",
      oneLiner:
        "Ich habe eine Rechner-App für ein Datenunternehmen gestaltet, die die Datenrecherche von vier Wochen auf unter eine verkürzt.",
      highlight: "von vier Wochen auf unter eine",
      tags: ["Marktdimensionierung", "Nutzerforschung", "Veröffentlicht"],
      cover: "/cover-tam-calculator.webp",
      viewed: false,
      metric: "Board-taugliche Szenarien, ohne Tabelle",
      headline: "Mehr als „nur ein Rechner“",
      lead: "Ich habe ein Werkzeug zur Marktdimensionierung gestaltet, das sich so einfach anfühlt wie ein Taschenrechner, aber die unordentliche Realität von TAM, SAM und Customer Fit für PMs, RevOps und Finance abbildet.",
      link: {
        label: "Zur vollständigen Case Study",
        href: "https://nileshdesign.framer.website/projects/tam-calculator",
      },
      role: ["Product Designer (allein)"],
      team: [
        "Product Manager",
        "Delivery Manager",
        "Frontend- und Backend-Entwicklung",
        "Data Analyst",
        "QA",
      ],
      timeline: "April 2023 – Februar 2024 · 11 Monate",
      skills: [
        "User Experience",
        "Marktrecherche",
        "IA und Produktarchitektur",
        "Visuelles Design",
        "Designsysteme",
        "Prototyping",
        "Figma",
        "MS Clarity",
        "Notion",
      ],
      overview:
        "Der TAM Calculator hilft PMs, RevOps und Finance, TAM, SAM und SOM ohne große Excel-Dateien zu berechnen. Er zeigt die Rechnung hinter jeder Zahl und exportiert board-taugliche Diagramme mit klaren Fußnoten. Die kostenlose Stufe deckt TAM ab, die bezahlte ergänzt SAM und Customer Fit.",
      challenge:
        "PMs, RevOps und Finance arbeiteten mit komplexen, fehleranfälligen Excel-Dateien für TAM/SAM/SOM. Den Zahlen war schwer zu trauen und noch schwerer, sie im Stakeholder-Review zu erklären. Kostenlose und bezahlte Stufe wirkten wie zwei getrennte Produkte.",
      process: [
        {
          label: "Stakeholder-Interviews",
          body: "Gespräche mit PMs, RevOps und Finance darüber, wie sie Märkte heute dimensionieren und wo genau das Vertrauen bricht.",
        },
        {
          label: "Wettbewerbsrecherche",
          body: "Kurze Marktrecherche zu vergleichbaren Werkzeugen, um zu sehen, welche Konventionen es zu behalten lohnt.",
        },
        {
          label: "Synthese und Priorisierung",
          body: "Erkenntnisse zusammengeführt und die Bereiche bestimmt, die zuerst stimmen mussten.",
        },
        {
          label: "Validierung mit Analytics",
          body: "MS Clarity eingeführt, um echtes Verhalten nach dem Launch zu beobachten und auf Belegen statt Meinungen zu iterieren.",
        },
      ],
      decisions: [
        {
          label: "Die Rechnung zeigen",
          body: "Eingaben und Formeln bleiben bewusst sichtbar — Transparenz schafft Vertrauen in eine Zahl.",
        },
        {
          label: "Gemeinsame Begriffe mit der Entwicklung",
          body: "Die Terminologie früh abgestimmt, um Verwirrung bei der Übergabe zu vermeiden.",
        },
        {
          label: "Ein System statt drei Werkzeuge",
          body: "TAM, SAM und Customer Fit als ein zusammenhängendes System gestaltet, mit nahtlosem Upgrade-Pfad.",
        },
      ],
      outcomes: [
        {
          label: "Zahlen, denen Führungskräfte trauen",
          body: "Führungskräfte nannten Annahmen und Zahlen im Review „deutlich vertrauenswürdiger“.",
        },
        {
          label: "Eine unkomplizierte Übergabe",
          body: "Die Entwicklung nannte den Handoff „unkompliziert“ — die Figma-Flows ließen sich gut in wartbaren Code überführen.",
        },
        {
          label: "Board-taugliche Szenarien",
          body: "Teams konnten TAM-Szenarien vergleichen und Diagramme mit einheitlichen Fußnoten teilen.",
        },
        {
          label: "Schluss mit Tabellen",
          body: "Vertriebs- und Business-Teams mussten für die Marktdimensionierung nicht mehr mit Excel ringen.",
        },
      ],
      learnings: [
        {
          label: "Klarheit schlägt Komplexität",
          body: "Die Rechnung zu zeigen schuf mehr Vertrauen als zusätzliche Regler es getan hätten.",
        },
        {
          label: "Kostenlos und bezahlt müssen ein System sein",
          body: "Sonst wird das Upgrade zur Sackgasse statt zum nächsten Schritt.",
        },
        {
          label: "Analytics plus Feedback schlägt Raten",
          body: "MS Clarity zusammen mit Stakeholder-Feedback zeigte, woran zu arbeiten war.",
        },
      ],
    },
    {
      slug: "nileshai",
      kind: "side",
      meta: "Nebenprojekt",
      title: "nileshai",
      oneLiner:
        "Ich habe das Terminal gebaut, das als ich antwortet — in einer Persona, die zur Rolle passt, die du wählst.",
      tags: ["Nebenprojekt", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
      viewed: false,
      metric: "Live",
      headline: "Ein Portfolio, das man befragen kann",
      lead: "Ich habe ein KI-Terminal gestaltet und gebaut, das Fragen zu meiner Arbeit aus einer Wissensbasis aus Markdown-Dateien beantwortet — mit Operator-Modi, die die Antwort auf die fragende Person ausrichten. Die Ästhetik ist bei Alien Isolation geborgt.",
      link: { label: "nileshai ansehen", href: "https://nileshai.vercel.app" },
      role: ["Allein — Design und Vibe Coding"],
      team: ["Allein"],
      timeline: `${TBD} Start- und Enddatum sind nicht erfasst`,
      skills: [
        "Produktdesign",
        "Vibe Coding",
        "Cursor",
        "React",
        "TypeScript",
        "Vercel",
      ],
      overview:
        "nileshai ist ein persönlicher KI-Chatbot als interaktives Terminal. Besucher fragen nach Arbeit, Skills und Hintergrund, und er antwortet aus einer Wissensbasis aus Markdown-Dateien. Es gibt Operator-Modi und einen exportierbaren Chatverlauf — dieselbe Wissensbasis speist heute den Chatbot dieser Seite.",
      challenge:
        "Portfolioseiten sind passiv. Ich wollte, dass Besucher — Recruiter, Mitstreiter und neugierige Fremde — die Arbeit im Gespräch befragen, statt daran vorbeizuscrollen.",
      decisions: [
        {
          label: "Ein Terminal, kein Chatfenster",
          body: "Ein Terminal statt einer üblichen Chat-Oberfläche, um Persönlichkeit zu zeigen und aufzufallen.",
        },
        {
          label: "Operator-Modi",
          body: "Modi wie Collaborator richten die Antwort auf die Art der fragenden Person aus.",
        },
        {
          label: "Markdown als Wissensbasis",
          body: "Das Wissen als Markdown-Dateien strukturiert — leicht zu pflegen und präzise abzurufen.",
        },
      ],
      learnings: [
        {
          label: `${TBD} was der Bau dich gelehrt hat`,
          body: `${TBD} die Wissensbasis hält die Entscheidungen hinter nileshai fest, aber keine Reflexionen zum Bau.`,
        },
      ],
    },
    {
      slug: "partypop",
      kind: "side",
      meta: "Nebenprojekt",
      title: "Partypop",
      oneLiner:
        "Ich habe einen Party-Planer gebaut, der aus zehn Fragen einen kompletten Plan macht: Checkliste, Einkaufsliste, Dienstleister — in unter einer Minute.",
      highlight: "in unter einer Minute",
      tags: ["Nebenprojekt", "Cursor", "Idea Browser", "Live"],
      cover: "/cover-partypop.webp",
      viewed: false,
      metric: "Live",
      headline: "Die Überforderung aus der Kinderparty nehmen",
      lead: "Ich habe Partypop allein und durchgängig als Vibe-Coding-Projekt gestaltet und gebaut — ein Party-Planer für Eltern, der aus zehn Fragen einen kompletten Plan macht.",
      link: {
        label: "Partypop ansehen",
        href: "https://party-pop-nine.vercel.app/",
      },
      role: ["Allein — Design und Vibe Coding"],
      team: ["Allein"],
      timeline: `${TBD} Start- und Enddatum sind nicht erfasst`,
      skills: [
        "Produktdesign",
        "Vibe Coding",
        "Cursor",
        "Claude Code",
        "Convex",
        "Clerk",
        "Vercel",
      ],
      overview:
        "Partypop ist ein Planer für Eltern, die Kindergeburtstage organisieren. Zehn kurze Fragen ergeben einen kompletten Plan — Checkliste, Einkaufsliste, Ablauf und lokale Dienstleister. Gebaut vollständig mit KI-gestützten Werkzeugen.",
      challenge:
        "Eltern, die Kindergeburtstage organisieren, jonglieren zu viele Teile — Gästelisten, Themen, Dienstleister, Zeitpläne — ohne ein Werkzeug, das für diesen Kontext gemacht ist.",
      decisions: [
        {
          label: "Ein geführter Ablauf statt einer leeren Seite",
          body: "Die Überforderung durch einen einfachen, geführten Ablauf reduzieren statt durch einen leeren Planer.",
        },
        {
          label: `${TBD} deine weiteren Designentscheidungen`,
          body: `${TBD} die Wissensbasis beschreibt den Ansatz, listet für Partypop aber keine Designentscheidungen wie bei nileshai.`,
        },
      ],
      learnings: [
        {
          label: `${TBD} was der Bau dich gelehrt hat`,
          body: `${TBD} für Partypop sind noch keine Reflexionen erfasst.`,
        },
      ],
    },
  ],
};

export function getCaseStudy(
  locale: Locale,
  slug: string,
): CaseStudy | undefined {
  return caseStudies[locale].find((cs) => cs.slug === slug);
}

/** The reading order onward. Partypop is not a target — it hands off to the first case study. */
export function getNextCaseStudy(locale: Locale, slug: string): CaseStudy {
  const index = featuredSlugs.indexOf(slug as (typeof featuredSlugs)[number]);
  const next = featuredSlugs[(index + 1) % featuredSlugs.length];
  return caseStudies[locale].find((cs) => cs.slug === next)!;
}
