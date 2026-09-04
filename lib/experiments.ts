import type { Locale } from "@/lib/i18n";

export interface Experiment {
  title: string;
  caption: string;
  tags: string[];
  cover?: string;
  contain?: boolean;
}

export const experiments: Record<Locale, Experiment[]> = {
  en: [
    {
      title: "Partypop",
      caption:
        "A party planner for parents juggling guest lists, themes, vendors and timelines.",
      tags: ["Claude Code", "Live"],
      cover: "/partypop-preview.webp",
      contain: true,
    },
    {
      title: "Lorem ipsum 02",
      caption:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.",
      tags: ["Lovable", "Prototype"],
    },
  ],
  de: [
    {
      title: "Partypop",
      caption:
        "Ein Party-Planer für Eltern, die Gästelisten, Themen, Dienstleister und Zeitpläne jonglieren.",
      tags: ["Claude Code", "Live"],
      cover: "/partypop-preview.webp",
      contain: true,
    },
    {
      title: "Lorem ipsum 02",
      caption:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.",
      tags: ["Lovable", "Prototyp"],
    },
  ],
};
