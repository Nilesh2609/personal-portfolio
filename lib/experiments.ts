import type { Locale } from "@/lib/i18n";

export interface Experiment {
  title: string;
  caption: string;
  tags: string[];
}

export const experiments: Record<Locale, Experiment[]> = {
  en: [
    {
      title: "[PLACEHOLDER] Experiment 01",
      caption:
        "[PLACEHOLDER] One-line description of what this was and why it existed.",
      tags: ["Claude Code", "Live"],
    },
    {
      title: "[PLACEHOLDER] Experiment 02",
      caption:
        "[PLACEHOLDER] One-line description of what this was and why it existed.",
      tags: ["Lovable", "Prototype"],
    },
  ],
  de: [
    {
      title: "[PLATZHALTER] Experiment 01",
      caption:
        "[PLATZHALTER] Ein Satz dazu, was das war und warum es entstanden ist.",
      tags: ["Claude Code", "Live"],
    },
    {
      title: "[PLATZHALTER] Experiment 02",
      caption:
        "[PLATZHALTER] Ein Satz dazu, was das war und warum es entstanden ist.",
      tags: ["Lovable", "Prototyp"],
    },
  ],
};
