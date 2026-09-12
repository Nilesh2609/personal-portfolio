import type { Locale } from "@/lib/i18n";

export interface Experiment {
  slug: string;
  title: string;
  caption: string;
  highlight?: string;
  tags: string[];
  cover?: string;
}

export const experiments: Record<Locale, Experiment[]> = {
  en: [
    {
      slug: "partypop",
      title: "Partypop",
      caption:
        "I built a party planner that turns 10 quick questions into a complete plan in under a minute.",
      highlight: "in under a minute",
      tags: ["Side project", "Cursor", "Interaction design"],
      cover: "/cover-partypop.webp",
    },
    {
      slug: "nileshai",
      title: "nileshai",
      caption:
        "I built a terminal that answers questions about my work, tuning each answer to whoever is asking.",
      tags: ["Side project", "Claude Code", "Product concept"],
      cover: "/cover-nileshai.webp",
    },
  ],
  de: [
    {
      slug: "partypop",
      title: "Partypop",
      caption:
        "Ich habe einen Party-Planer gebaut, der aus 10 kurzen Fragen in unter einer Minute einen kompletten Plan macht.",
      highlight: "in unter einer Minute",
      tags: ["Nebenprojekt", "Cursor", "Interaktionsdesign"],
      cover: "/cover-partypop.webp",
    },
    {
      slug: "nileshai",
      title: "nileshai",
      caption:
        "Ich habe ein Terminal gebaut, das Fragen zu meiner Arbeit beantwortet und jede Antwort auf die fragende Person ausrichtet.",
      tags: ["Nebenprojekt", "Claude Code", "Produktkonzept"],
      cover: "/cover-nileshai.webp",
    },
  ],
};
