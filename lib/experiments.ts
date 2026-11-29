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
      slug: "hr-tappa",
      title: "HR-Tappa",
      caption:
        "A fifty-person paper time sheet, replaced by a sticker by the door.",
      highlight: "a sticker by the door",
      tags: ["Service Design", "B2B Tool", "AI Automation"],
      cover: "/plate-tappa-cover-en.webp",
    },
    {
      slug: "muster-voice",
      title: "Muster Voice",
      caption:
        "An AI receptionist that answers the hotel phone and hands every request to the desk.",
      highlight: "hands every request to the desk",
      tags: ["Conversation Design", "Voice AI", "AI Automation"],
      cover: "/plate-voice-cover-en.webp",
    },
    {
      slug: "muster-chat",
      title: "Muster Chat",
      caption:
        "A hotel chatbot that answers from the hotel's own notes and admits when it doesn't know.",
      highlight: "admits when it doesn't know",
      tags: ["Content Design", "AI Chatbot", "AI Automation"],
      cover: "/plate-chat-cover-en.webp",
    },
    {
      slug: "nileshai",
      title: "nileshai",
      caption:
        "I built a terminal that answers questions about my work, tuning each answer to whoever is asking.",
      tags: ["Side project", "Claude Code", "Product concept"],
      cover: "/cover-nileshai.webp",
    },
    {
      slug: "partypop",
      title: "Partypop",
      caption:
        "I built a party planner that turns 10 quick questions into a complete plan in under a minute.",
      highlight: "in under a minute",
      tags: ["Side project", "Cursor", "Interaction design"],
      cover: "/cover-partypop.webp",
    },
  ],
  de: [
    {
      slug: "hr-tappa",
      title: "HR-Tappa",
      caption:
        "Ein Papier-Stundenzettel für fünfzig Leute, ersetzt durch einen Sticker an der Tür.",
      highlight: "einen Sticker an der Tür",
      tags: ["Service Design", "B2B-Tool", "KI-Automatisierung"],
      cover: "/plate-tappa-cover-de.webp",
    },
    {
      slug: "muster-voice",
      title: "Muster Voice",
      caption:
        "Ein KI-Rezeptionist, der ans Hoteltelefon geht und jede Anfrage an den Empfang weitergibt.",
      highlight: "jede Anfrage an den Empfang weitergibt",
      tags: ["Conversation Design", "Voice AI", "KI-Automatisierung"],
      cover: "/plate-voice-cover-de.webp",
    },
    {
      slug: "muster-chat",
      title: "Muster Chat",
      caption:
        "Ein Hotel-Chatbot, der aus den eigenen Notizen des Hotels antwortet und zugibt, wenn er etwas nicht weiß.",
      highlight: "zugibt, wenn er etwas nicht weiß",
      tags: ["Content Design", "KI-Chatbot", "KI-Automatisierung"],
      cover: "/plate-chat-cover-de.webp",
    },
    {
      slug: "nileshai",
      title: "nileshai",
      caption:
        "Ich habe ein Terminal gebaut, das Fragen zu meiner Arbeit beantwortet und jede Antwort auf die fragende Person ausrichtet.",
      tags: ["Nebenprojekt", "Claude Code", "Produktkonzept"],
      cover: "/cover-nileshai.webp",
    },
    {
      slug: "partypop",
      title: "Partypop",
      caption:
        "Ich habe einen Party-Planer gebaut, der aus 10 kurzen Fragen in unter einer Minute einen kompletten Plan macht.",
      highlight: "in unter einer Minute",
      tags: ["Nebenprojekt", "Cursor", "Interaktionsdesign"],
      cover: "/cover-partypop.webp",
    },
  ],
};
