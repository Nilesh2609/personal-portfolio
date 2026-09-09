import type { Locale } from "@/lib/i18n";
import { DEFAULT_LOCALE } from "@/lib/i18n";

export type MediaRatio = "3/2" | "16/9" | "4/3" | "1/1";

export type Media = {
  kind: "image" | "video";
  ratio: MediaRatio;
  /** Fills the placeholder plate once the real art exists. */
  src?: string;
  alt?: string;
  caption?: string;
};

export type DetailRow = { label: string; value: string };
export type SummaryBlock = { label: string; heading: string; body: string };
export type MetricBlock = { figure: string; label: string; caption: string };
export type LeadInBlock = { lead: string; body: string };
export type DeepDive = {
  label: string;
  /** The piece of the design, named. */
  headline: string;
  /** What it buys the user — set lighter, beneath the name. */
  benefit: string;
  body: string;
  media?: Media;
};
export type NextStep = { heading: string; body: string; media?: Media };

/** Every section is optional — a case study renders only the ones it carries. */
export interface CaseStudyTemplate {
  slug: string;
  hero?: { headline: string; chips: string[]; lead?: string; media?: Media };
  details?: { label: string; rows: DetailRow[] };
  summary?: SummaryBlock[];
  metrics?: { label?: string; items: MetricBlock[] };
  context?: {
    label: string;
    heading: string;
    /** Fragments of `heading` set in ink; the rest of the line drops to taupe. */
    emphasis?: string[];
    body: string[];
  };
  problem?: {
    label: string;
    heading: string;
    emphasis?: string[];
    body: string;
    painPoints: string[];
  };
  goals?: {
    label: string;
    heading: string;
    emphasis?: string[];
    /** Short names for what success meant, set as chips. */
    pillars: string[];
  };
  process?: {
    label: string;
    heading: string;
    emphasis?: string[];
    media?: Media[];
    insights: LeadInBlock[];
  };
  solution?: {
    label: string;
    heading: string;
    emphasis?: string[];
    media?: Media;
  };
  /** Collapsed until asked for — branding is supporting material, not the argument. */
  branding?: {
    label: string;
    heading: string;
    emphasis?: string[];
    toggle: string;
    media?: Media;
  };
  deepDives?: { label: string; items: DeepDive[] };
  reflections?: { label: string; items: LeadInBlock[] };
  nextSteps?: { label: string; items: NextStep[] };
  closing?: { line: string; signOff: string };
}

const P = "Placeholder:";

export const placeholderTemplate: CaseStudyTemplate = {
  slug: "placeholder",
  hero: {
    headline: `${P} outcome-driven headline about the project`,
    chips: [
      `${P} project type`,
      `${P} discipline`,
      `${P} duration`,
      `${P} status`,
    ],
    lead: `${P} two sentences on what the thing is and who it is for.`,
    media: { kind: "image", ratio: "3/2", alt: `${P} hero image` },
  },
  details: {
    label: "Project details",
    rows: [
      { label: "Surface", value: `${P} platform or medium` },
      { label: "Role", value: `${P} what you were responsible for` },
      { label: "Team", value: `${P} who you worked alongside` },
      { label: "Scope", value: `${P} what the engagement covered` },
    ],
  },
  summary: [
    {
      label: "Problem",
      heading: `${P} bold sub-heading`,
      body: `${P} one-sentence problem statement, with a second sentence naming who it hurt and how often.`,
    },
    {
      label: "Solution",
      heading: `${P} bold sub-heading`,
      body: `${P} one-sentence solution statement, with a second sentence on the mechanism that made it work.`,
    },
    {
      label: "Result",
      heading: `${P} bold sub-heading`,
      body: `${P} one-sentence result statement, with a second sentence putting the number in context.`,
    },
  ],
  metrics: {
    label: "Impact",
    items: [
      {
        figure: "00%",
        label: `${P} short metric label`,
        caption: `${P} how this was measured`,
      },
      {
        figure: "0.0x",
        label: `${P} short metric label`,
        caption: `${P} how this was measured`,
      },
      {
        figure: "000",
        label: `${P} short metric label`,
        caption: `${P} how this was measured`,
      },
    ],
  },
  context: {
    label: "Context",
    heading: `${P} large sub-heading setting the scene`,
    body: [
      `${P} first context paragraph — the organisation, the market, and the state of the product when the work started.`,
      `${P} second context paragraph — the constraints in play, and why this problem landed on your desk when it did.`,
    ],
  },
  problem: {
    label: "Problem",
    heading: `${P} large sub-heading naming the core problem`,
    body: `${P} body paragraph unpacking the problem — what users were trying to do, where it broke down, and what it cost the business.`,
    painPoints: [
      `${P} first pain point`,
      `${P} second pain point`,
      `${P} third pain point`,
      `${P} fourth pain point`,
    ],
  },
  goals: {
    label: "Goals + north star",
    heading: `${P} large sub-heading framing what success meant`,
    pillars: [
      `${P} first goal`,
      `${P} second goal`,
      `${P} third goal`,
      `${P} fourth goal`,
    ],
  },
  process: {
    label: "Process & key insights",
    heading: `${P} large sub-heading describing the research approach`,
    media: [
      { kind: "image", ratio: "4/3", alt: `${P} research artefact` },
      { kind: "image", ratio: "4/3", alt: `${P} research artefact` },
    ],
    insights: [
      {
        lead: `${P} first insight`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
      {
        lead: `${P} second insight`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
      {
        lead: `${P} third insight`,
        body: `${P} a sentence explaining what the research turned up and what it changed.`,
      },
    ],
  },
  solution: {
    label: "Solution",
    heading: `${P} large statement sub-heading summarising the solution in one line`,
    media: { kind: "image", ratio: "16/9", alt: `${P} solution overview` },
  },
  branding: {
    label: "Branding",
    heading: `${P} sub-heading on the visual identity`,
    toggle: "Branding",
    media: { kind: "image", ratio: "3/2", alt: `${P} brand sheet` },
  },
  deepDives: {
    label: "Design deep-dives",
    items: [
      {
        label: "Design 1/3",
        headline: `${P} feature name`,
        benefit: `${P} the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "image",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
          caption: `${P} optional caption line under the media`,
        },
      },
      {
        label: "Design 2/3",
        headline: `${P} feature name`,
        benefit: `${P} the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "video",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
        },
      },
      {
        label: "Design 3/3",
        headline: `${P} feature name`,
        benefit: `${P} the benefit it delivers`,
        body: `${P} body paragraph on how this piece works and why it was designed this way.`,
        media: {
          kind: "image",
          ratio: "16/9",
          alt: `${P} feature walkthrough`,
          caption: `${P} optional caption line under the media`,
        },
      },
    ],
  },
  reflections: {
    label: "Reflections",
    items: [
      {
        lead: `${P} first reflection`,
        body: `${P} one or two sentences on what you would keep doing, and why.`,
      },
      {
        lead: `${P} second reflection`,
        body: `${P} one or two sentences on what you got wrong, and what it taught you.`,
      },
      {
        lead: `${P} third reflection`,
        body: `${P} one or two sentences on what surprised you about the work.`,
      },
    ],
  },
  nextSteps: {
    label: "What I'd do next",
    items: [
      {
        heading: `${P} first next step`,
        body: `${P} a short paragraph on what you would build or test next and what it would prove.`,
        media: { kind: "image", ratio: "4/3", alt: `${P} concept sketch` },
      },
      {
        heading: `${P} second next step`,
        body: `${P} a short paragraph on what you would build or test next and what it would prove.`,
        media: { kind: "image", ratio: "4/3", alt: `${P} concept sketch` },
      },
    ],
  },
  closing: {
    line: `${P} a short closing line about what the project means to you.`,
    signOff: `${P} sign-off`,
  },
};

/** Marks copy the knowledge base does not cover yet — mirrors `TBD` in case-studies.ts. */
const TBD = "To be written —";

const hotelRennschuhEn: CaseStudyTemplate = {
  slug: "hotel-rennschuh",
  hero: {
    headline: "Rebuilding a hotel's booking journey around how guests decide",
    chips: ["0 → 1 booking flow", "UX/UI + IA", "9 months", "Handed off"],
    lead: "Hotel Rennschuh is a 4-star business and leisure hotel in Göttingen. I redesigned its website and end-to-end booking journey, turning competitive research and the hotel's own booking data into a new navigation model.",
    media: {
      kind: "image",
      ratio: "3/2",
      src: "/cover-hotel-rennschuh.webp",
      alt: "Hotel Rennschuh booking journey redesign",
    },
  },
  details: {
    label: "Project details",
    rows: [
      { label: "Surface", value: "Website and direct booking journey" },
      { label: "Role", value: "UX/UI Designer (Werkstudent), sole designer" },
      {
        label: "Team",
        value:
          "Hotel product owner · professor advisor · content and photography · developers",
      },
      {
        label: "Scope",
        value:
          "Research · information architecture · booking flow · visual language · handoff",
      },
    ],
  },
  summary: [
    {
      label: "Problem",
      heading: "A dated site that guests read but did not book on",
      body: "The website looked years behind the rooms it was selling, and the path to a booking was unclear. Visitors researched the hotel on it without converting into direct bookings.",
    },
    {
      label: "Solution",
      heading: "A journey rebuilt on the hotel's own data",
      body: "I turned competitive research, market research and a gap analysis into a new navigation model, then redesigned the booking journey end to end. Every decision was checked against how the house actually runs day to day.",
    },
    {
      label: "Result",
      heading: "More direct bookings, satisfaction held",
      body: "Online bookings rose 36% and NPS stayed consistently above 50 throughout. The design was handed to developers and extended into my master's thesis.",
    },
  ],
  metrics: {
    label: "Impact",
    items: [
      {
        figure: "36%",
        label: "More online bookings",
        caption: "After educating owners and staff on UX and conversion",
      },
      {
        figure: "> 50",
        label: "NPS, held throughout",
        caption: "Guest satisfaction with the booking experience",
      },
      {
        figure: "20%",
        label: "Faster delivery",
        caption: "From defining requirements across owners, devs and staff",
      },
    ],
  },
  context: {
    label: "Context",
    heading:
      "Hotel Rennschuh is a 4-star business and leisure hotel in Göttingen, with over 100 rooms and conference facilities.",
    emphasis: ["4-star business and leisure hotel", "over 100 rooms"],
    body: [
      "It sells two quite different stays from one address: weekday guests booking a room around a meeting, and weekend guests booking a break. Conference facilities sit alongside both, which means the site has to answer three sets of questions without making any of them feel like a detour.",
      "I joined as a working student in July 2025 and stayed nine months, working with the hotel's product owner, a professor advisor, and the people who run the front desk. The website was the front door to all of it, and it was the part nobody had touched in years.",
    ],
  },
  problem: {
    label: "Problem",
    heading:
      "The site looked years behind the rooms it was selling, and the path to a booking did not follow how guests actually decide.",
    emphasis: [
      "years behind the rooms it was selling",
      "how guests actually decide",
    ],
    body: "Guests arrived, read, and left. The visual language undersold a 4-star property, and the booking flow asked for commitments in an order that did not match the way people settle on a hotel. What the site was losing was not traffic — it was the conversion of the interest it already had.",
    painPoints: [
      "A dated visual language that undersold a 4-star property",
      "An unclear path from landing on the site to a completed booking",
      "A booking flow ordered around the system, not the guest's decision",
      "Visitors who researched on the site without converting to direct bookings",
    ],
  },
  goals: {
    label: "Goals + north star",
    heading:
      "To rebuild the journey so a guest can go from first impression to confirmed direct booking without ever losing the thread.",
    emphasis: ["first impression", "confirmed direct booking"],
    pillars: [
      "Simplify the path",
      "Look the part",
      "Convert direct",
      "Stay operationally real",
    ],
  },
  process: {
    label: "Process & key insights",
    heading:
      "I ran competitive and market research, a gap analysis, and read the hotel's own booking data to find where the journey broke down.",
    emphasis: [
      "competitive and market research",
      "gap analysis",
      "own booking data",
    ],
    insights: [
      {
        lead: "The gap was in the middle, not the ends",
        body: "competitive and market research showed the hotel competing well on rooms and price, and losing people between arriving on the site and choosing a room.",
      },
      {
        lead: "The booking data disagreed with the menu",
        body: "what guests actually booked, and in what order, did not match how the navigation was organised — so the data became the navigation model rather than a cosmetic refresh.",
      },
      {
        lead: "Operations set the real constraints",
        body: "sitting with the people who run the house surfaced the rules a booking flow has to respect, long before any of it reached a developer.",
      },
    ],
  },
  solution: {
    label: "Solution",
    heading:
      "A booking journey ordered the way guests decide, in a visual language that finally matches the property.",
    emphasis: ["ordered the way guests decide", "matches the property"],
    media: {
      kind: "image",
      ratio: "16/9",
      alt: "The redesigned booking journey, end to end",
    },
  },
  deepDives: {
    label: "Design deep-dives",
    items: [
      {
        label: "Design 1/3",
        headline: "The simplified navigation",
        benefit: "removing friction from the path to booking",
        body: "The old navigation mirrored how the hotel is organised internally. The new one mirrors the order a guest decides in — when, what kind of room, and then everything else. Reducing the number of choices before the booking step took the guesswork out of the path and made the direct route the obvious one.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Navigation model, before and after",
          caption: "The navigation model, derived from the booking data",
        },
      },
      {
        label: "Design 2/3",
        headline: "A 4-star visual language",
        benefit: "making the site worth the room rate",
        body: "The rooms were 4-star; the website was not, and guests price a hotel by what they see before they see the room. Rebuilding the type, photography and spacing to a 4-star hospitality standard closed the gap between what the hotel is and what the site implied it was.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "The rebuilt visual language across key pages",
        },
      },
      {
        label: "Design 3/3",
        headline: "Checked against operations",
        benefit: "keeping the design true once the front desk uses it",
        body: "A booking journey is only as good as the house that has to honour it. Working through each flow with the hotel's staff kept the design operationally realistic, and defining clear requirements with owners, developers and staff accelerated delivery by 20%.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Flows annotated with the operational rules behind them",
        },
      },
    ],
  },
  reflections: {
    label: "Reflections",
    items: [
      {
        lead: `${TBD} what this project taught you`,
        body: `${TBD} the knowledge base records outcomes for this project but no key learnings, unlike LeadFlo and TAM Calculator.`,
      },
    ],
  },
  closing: {
    line: "The design went to the developers, and the questions it raised about tracking and consent became my master's thesis. The full walkthrough is available privately on request.",
    signOff: "Göttingen · March 2026",
  },
};

const hotelRennschuhDe: CaseStudyTemplate = {
  slug: "hotel-rennschuh",
  hero: {
    headline:
      "Eine Buchungsstrecke, neu gebaut entlang der Entscheidung der Gäste",
    chips: ["0 → 1 Buchungsstrecke", "UX/UI + IA", "9 Monate", "Übergeben"],
    lead: "Das Hotel Rennschuh ist ein 4-Sterne-Business- und Freizeithotel in Göttingen. Ich habe Website und Buchungsstrecke neu gestaltet und Wettbewerbsrecherche sowie die eigenen Buchungsdaten des Hauses in ein neues Navigationsmodell übersetzt.",
    media: {
      kind: "image",
      ratio: "3/2",
      src: "/cover-hotel-rennschuh.webp",
      alt: "Redesign der Buchungsstrecke des Hotel Rennschuh",
    },
  },
  details: {
    label: "Projektdetails",
    rows: [
      { label: "Fläche", value: "Website und direkte Buchungsstrecke" },
      {
        label: "Rolle",
        value: "UX/UI-Designer (Werkstudent), allein gestaltet",
      },
      {
        label: "Team",
        value:
          "Product Owner des Hotels · betreuender Professor · Content und Fotografie · Entwicklung",
      },
      {
        label: "Umfang",
        value:
          "Recherche · Informationsarchitektur · Buchungsstrecke · Bildsprache · Übergabe",
      },
    ],
  },
  summary: [
    {
      label: "Problem",
      heading:
        "Eine veraltete Website, auf der gelesen, aber nicht gebucht wurde",
      body: "Die Website wirkte Jahre älter als die Zimmer, die sie verkaufte, und der Weg zur Buchung war unklar. Besucher informierten sich, buchten aber nicht direkt.",
    },
    {
      label: "Lösung",
      heading: "Eine Strecke, gebaut auf den eigenen Daten des Hauses",
      body: "Ich habe Wettbewerbsrecherche, Marktrecherche und eine Gap-Analyse in ein neues Navigationsmodell übersetzt und die Buchungsstrecke durchgängig neu gestaltet. Jede Entscheidung wurde daran gemessen, wie das Haus tatsächlich arbeitet.",
    },
    {
      label: "Ergebnis",
      heading: "Mehr Direktbuchungen, die Zufriedenheit gehalten",
      body: "Die Onlinebuchungen stiegen um 36 %, der NPS lag durchgehend über 50. Das Design ging in die Entwicklung und mündete in meine Masterarbeit.",
    },
  ],
  metrics: {
    label: "Wirkung",
    items: [
      {
        figure: "36 %",
        label: "Mehr Onlinebuchungen",
        caption: "Nach Schulungen der Eigentümer und des Teams zu UX",
      },
      {
        figure: "> 50",
        label: "NPS, durchgehend",
        caption: "Zufriedenheit mit der Buchungserfahrung",
      },
      {
        figure: "20 %",
        label: "Schnellere Umsetzung",
        caption: "Durch klare Anforderungen mit Eigentümern und Entwicklung",
      },
    ],
  },
  context: {
    label: "Kontext",
    heading:
      "Das Hotel Rennschuh ist ein 4-Sterne-Business- und Freizeithotel in Göttingen mit über 100 Zimmern und Tagungsräumen.",
    emphasis: ["4-Sterne-Business- und Freizeithotel", "über 100 Zimmern"],
    body: [
      "Aus einer Adresse werden zwei sehr verschiedene Aufenthalte verkauft: Gäste, die unter der Woche ein Zimmer um einen Termin herum buchen, und Gäste, die am Wochenende eine Auszeit buchen. Die Tagungsräume kommen dazu — die Website muss also drei Fragestellungen beantworten, ohne dass eine davon wie ein Umweg wirkt.",
      "Ich kam im Juli 2025 als Werkstudent dazu und blieb neun Monate, gemeinsam mit dem Product Owner des Hotels, einem betreuenden Professor und den Menschen an der Rezeption. Die Website war die Eingangstür zu all dem — und der Teil, den seit Jahren niemand angefasst hatte.",
    ],
  },
  problem: {
    label: "Problem",
    heading:
      "Die Website wirkte Jahre älter als die Zimmer, die sie verkaufte, und der Weg zur Buchung folgte nicht der Entscheidung der Gäste.",
    emphasis: [
      "Jahre älter als die Zimmer, die sie verkaufte",
      "der Entscheidung der Gäste",
    ],
    body: "Gäste kamen an, lasen und gingen wieder. Die Bildsprache verkaufte ein 4-Sterne-Haus unter Wert, und die Buchungsstrecke verlangte Festlegungen in einer Reihenfolge, die nicht dazu passt, wie Menschen sich für ein Hotel entscheiden. Verloren ging nicht der Traffic, sondern die Umwandlung des Interesses, das ohnehin schon da war.",
    painPoints: [
      "Eine veraltete Bildsprache, die ein 4-Sterne-Haus unter Wert verkaufte",
      "Ein unklarer Weg von der Startseite zur abgeschlossenen Buchung",
      "Eine Buchungsstrecke, geordnet nach dem System statt nach dem Gast",
      "Besucher, die sich informierten, aber nicht direkt buchten",
    ],
  },
  goals: {
    label: "Ziele + Nordstern",
    heading:
      "Die Strecke so neu bauen, dass ein Gast vom ersten Eindruck bis zur bestätigten Direktbuchung nie den Faden verliert.",
    emphasis: ["ersten Eindruck", "bestätigten Direktbuchung"],
    pillars: [
      "Den Weg vereinfachen",
      "Dem Haus entsprechen",
      "Direkt buchen lassen",
      "Im Betrieb tragfähig bleiben",
    ],
  },
  process: {
    label: "Prozess & Erkenntnisse",
    heading:
      "Ich habe Wettbewerbs- und Marktrecherche, eine Gap-Analyse und die eigenen Buchungsdaten des Hauses genutzt, um zu finden, wo die Strecke bricht.",
    emphasis: [
      "Wettbewerbs- und Marktrecherche",
      "Gap-Analyse",
      "eigenen Buchungsdaten",
    ],
    insights: [
      {
        lead: "Die Lücke lag in der Mitte, nicht an den Enden",
        body: "Wettbewerbs- und Marktrecherche zeigten ein Haus, das bei Zimmern und Preis gut mithält und die Gäste zwischen Ankunft auf der Seite und Zimmerwahl verliert.",
      },
      {
        lead: "Die Buchungsdaten widersprachen der Navigation",
        body: "was tatsächlich gebucht wurde, und in welcher Reihenfolge, passte nicht zur Struktur der Website — die Daten wurden zum Navigationsmodell statt zu einer kosmetischen Auffrischung.",
      },
      {
        lead: "Der Betrieb setzte die eigentlichen Grenzen",
        body: "die Gespräche mit dem Team im Haus brachten die Regeln zutage, die eine Buchungsstrecke einhalten muss — lange bevor irgendetwas die Entwicklung erreichte.",
      },
    ],
  },
  solution: {
    label: "Lösung",
    heading:
      "Eine Buchungsstrecke in der Reihenfolge der Entscheidung, in einer Bildsprache, die endlich zum Haus passt.",
    emphasis: ["in der Reihenfolge der Entscheidung", "zum Haus passt"],
    media: {
      kind: "image",
      ratio: "16/9",
      alt: "Die neu gestaltete Buchungsstrecke, durchgängig",
    },
  },
  deepDives: {
    label: "Design im Detail",
    items: [
      {
        label: "Design 1/3",
        headline: "Die vereinfachte Navigation",
        benefit: "weniger Reibung auf dem Weg zur Buchung",
        body: "Die alte Navigation bildete ab, wie das Hotel intern organisiert ist. Die neue bildet ab, in welcher Reihenfolge ein Gast entscheidet — wann, welche Art Zimmer, und danach alles Weitere. Weniger Entscheidungen vor dem Buchungsschritt machten den direkten Weg zum naheliegenden.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Navigationsmodell, vorher und nachher",
          caption: "Das Navigationsmodell, abgeleitet aus den Buchungsdaten",
        },
      },
      {
        label: "Design 2/3",
        headline: "Eine 4-Sterne-Bildsprache",
        benefit: "damit die Seite den Zimmerpreis trägt",
        body: "Die Zimmer waren 4 Sterne, die Website nicht — und Gäste bewerten ein Hotel nach dem, was sie vor dem Zimmer sehen. Typografie, Fotografie und Weißraum auf 4-Sterne-Niveau zu heben schloss die Lücke zwischen dem, was das Haus ist, und dem, was die Seite nahelegte.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Die neue Bildsprache auf den zentralen Seiten",
        },
      },
      {
        label: "Design 3/3",
        headline: "Am Betrieb geprüft",
        benefit: "damit das Design auch an der Rezeption trägt",
        body: "Eine Buchungsstrecke ist nur so gut wie das Haus, das sie einlösen muss. Jede Strecke mit dem Hotelteam durchzugehen hielt das Design im Alltag tragfähig, und klare Anforderungen mit Eigentümern, Entwicklung und Team beschleunigten die Umsetzung um 20 %.",
        media: {
          kind: "image",
          ratio: "16/9",
          alt: "Strecken, annotiert mit den Regeln aus dem Betrieb",
        },
      },
    ],
  },
  reflections: {
    label: "Rückblick",
    items: [
      {
        lead: `${TBD} was dich dieses Projekt gelehrt hat`,
        body: `${TBD} die Wissensbasis hält für dieses Projekt Ergebnisse fest, aber keine Learnings — anders als bei LeadFlo und TAM Calculator.`,
      },
    ],
  },
  closing: {
    line: "Das Design ging in die Entwicklung, und die Fragen zu Tracking und Einwilligung, die dabei aufkamen, wurden meine Masterarbeit. Die vollständige Präsentation gibt es auf Anfrage privat.",
    signOff: "Göttingen · März 2026",
  },
};

export const caseStudyTemplates: Record<Locale, CaseStudyTemplate[]> = {
  en: [placeholderTemplate, hotelRennschuhEn],
  de: [placeholderTemplate, hotelRennschuhDe],
};

export function getCaseStudyTemplate(
  locale: Locale,
  slug: string,
): CaseStudyTemplate | undefined {
  return caseStudyTemplates[locale].find((entry) => entry.slug === slug);
}

/** Static params for the template route — kept out of the work grid until filled in. */
export const caseStudyTemplateSlugs = caseStudyTemplates[DEFAULT_LOCALE].map(
  (entry) => entry.slug,
);
