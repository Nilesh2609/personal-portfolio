import type { Locale } from "@/lib/i18n";

export interface Experiment {
  title: string;
  caption: string;
  tags: string[];
}

export const experiments: Record<Locale, Experiment[]> = {
  en: [
    {
      title: "Lorem ipsum 01",
      caption:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.",
      tags: ["Claude Code", "Live"],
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
      title: "Lorem ipsum 01",
      caption:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.",
      tags: ["Claude Code", "Live"],
    },
    {
      title: "Lorem ipsum 02",
      caption:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.",
      tags: ["Lovable", "Prototyp"],
    },
  ],
};
