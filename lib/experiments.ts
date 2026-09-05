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
        "I built a party planner that turns ten questions into a full plan: checklist, shopping list, vendors — in under a minute.",
      highlight: "in under a minute",
      tags: ["Side project", "Cursor", "Idea Browser", "Live"],
      cover: "/cover-partypop.webp",
    },
    {
      slug: "nileshai",
      title: "nileshai",
      caption:
        "I built the terminal that answers as me, taking on a persona based on the role you pick.",
      tags: ["Side project", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
    },
  ],
  de: [
    {
      slug: "partypop",
      title: "Partypop",
      caption:
        "Ich habe einen Party-Planer gebaut, der aus zehn Fragen einen kompletten Plan macht: Checkliste, Einkaufsliste, Dienstleister — in unter einer Minute.",
      highlight: "in unter einer Minute",
      tags: ["Nebenprojekt", "Cursor", "Idea Browser", "Live"],
      cover: "/cover-partypop.webp",
    },
    {
      slug: "nileshai",
      title: "nileshai",
      caption:
        "Ich habe das Terminal gebaut, das als ich antwortet — in einer Persona, die zur Rolle passt, die du wählst.",
      tags: ["Nebenprojekt", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
    },
  ],
};
