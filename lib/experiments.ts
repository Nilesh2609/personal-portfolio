import type { Locale } from "@/lib/i18n";

export interface Experiment {
  title: string;
  caption: string;
  highlight?: string;
  tags: string[];
  cover?: string;
}

export const experiments: Record<Locale, Experiment[]> = {
  en: [
    {
      title: "Partypop",
      caption:
        "I built a party planner that turns ten questions into a full plan — checklist, shopping list, vendors — in under a minute.",
      highlight: "in under a minute",
      tags: ["Side project", "Cursor", "Idea Browser", "Live"],
      cover: "/cover-partypop.webp",
    },
    {
      title: "nileshai",
      caption:
        "I built the terminal that answers as me, and the same markdown knowledge base now feeds this site's chatbot.",
      tags: ["Side project", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
    },
  ],
  de: [
    {
      title: "Partypop",
      caption:
        "Ich habe einen Party-Planer gebaut, der aus zehn Fragen in unter einer Minute einen kompletten Plan macht — Checkliste, Einkaufsliste, Dienstleister.",
      highlight: "in unter einer Minute",
      tags: ["Nebenprojekt", "Cursor", "Idea Browser", "Live"],
      cover: "/cover-partypop.webp",
    },
    {
      title: "nileshai",
      caption:
        "Ich habe das Terminal gebaut, das als ich antwortet — dieselbe Markdown-Wissensbasis speist jetzt den Chatbot dieser Seite.",
      tags: ["Nebenprojekt", "Claude Code", "Live"],
      cover: "/cover-nileshai.webp",
    },
  ],
};
