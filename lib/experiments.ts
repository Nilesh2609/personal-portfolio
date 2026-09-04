import type { Locale } from "@/lib/i18n";

export interface Experiment {
  title: string;
  caption: string;
  tags: string[];
  cover?: string;
}

export const experiments: Record<Locale, Experiment[]> = {
  en: [
    {
      title: "Partypop",
      caption:
        "A party planner for parents juggling guest lists, themes, vendors and timelines.",
      tags: ["Claude Code", "Live"],
      cover: "/cover-partypop.webp",
    },
    {
      title: "nileshai",
      caption:
        "An AI terminal that answers from a markdown knowledge base — the same one behind this site’s chatbot.",
      tags: ["AI", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
    },
  ],
  de: [
    {
      title: "Partypop",
      caption:
        "Ein Party-Planer für Eltern, die Gästelisten, Themen, Dienstleister und Zeitpläne jonglieren.",
      tags: ["Claude Code", "Live"],
      cover: "/cover-partypop.webp",
    },
    {
      title: "nileshai",
      caption:
        "Ein KI-Terminal, das aus einer Markdown-Wissensbasis antwortet — derselben, die den Chatbot dieser Seite speist.",
      tags: ["KI", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
    },
  ],
};
