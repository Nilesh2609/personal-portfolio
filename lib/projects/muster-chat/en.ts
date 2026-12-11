import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "muster-chat",
    kind: "side",
    meta: "Client prototype",
    title: "Muster Chat",
    oneLiner:
      "I built a hotel chatbot that answers from the hotel's own notes and admits when it doesn't know.",
    tags: ["Prototype", "Gemini", "Knowledge base"],
    cover: "/plate-chat-cover-en.webp",
    viewed: false,
  },
  page: {
    headline:
      "Answering guests after hours with a chatbot that knows its limits",
    tags: ["1 weekend", "Content design", "AI chatbot", "Prototype"],
    hero: {
      kind: "image",
      ratio: "3/2",
      src: "/plate-chat-answer-en.webp",
      alt: "The chat answering a guest's question about breakfast",
    },
    context: {
      heading: "Guests ask at eleven at night, when reception is asleep.",
      emphasis: ["eleven at night"],
      body: [
        "Breakfast times, parking, whether the pool is open, how far it is from the station. All of it is on the website somewhere, which isn't the same as being findable. So the question gets asked anyway: by phone, the next morning, to someone who has answered it four hundred times.",
      ],
      note: true,
    },
    design: {
      heading: "Part of the hotel, not a widget bolted on.",
      emphasis: ["not a widget bolted on"],
      intro:
        "The chat uses the same Hotel Muster identity as the rest of the site, so guests trust it as the hotel speaking, not a third-party bot.",
      points: [
        {
          label: "Short answers that end in a next step",
          body: "Every reply closes with something to do: a booking link, a map, the phone number.",
        },
        {
          label: "“I don't know” is designed, not an error",
          body: "When it can't confirm something, it says so plainly and hands over the phone number. It's a helpful handover, not a dead end.",
        },
        {
          label: "Prices are always “from”",
          body: "It quotes a starting price and links to booking, so it never promises a room or a rate.",
        },
        {
          label: "The language follows the guest",
          body: "German or English, without a toggle.",
        },
        {
          label: "The real design work is the content",
          body: "One Markdown file per topic, plus a separate file of things it must not guess. Deciding what the hotel definitely knows, half knows, and must never say was most of the job.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-chat-welcome-en.webp",
          alt: "The way in: the hotel's own mark, and the questions guests actually ask",
        },
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-chat-handover-en.webp",
          alt: "The chat saying it cannot check availability, and handing the guest to reception",
        },
      ],
    },
    build: {
      heading: "Simple enough for the hotel to keep running.",
      emphasis: ["keep running"],
      stack: ["Gemini", "Groq", "Vercel AI SDK", "Next.js"],
      points: [
        {
          label: "Markdown as the knowledge base",
          body: "Staff change what the bot knows by editing a sentence in a text file, without touching code.",
        },
        {
          label: "No vector database",
          body: "The whole hotel fits in the prompt. A retrieval layer would be one more thing to go quietly wrong.",
        },
        {
          label: "Two models, one fallback",
          body: "Gemini answers. If its free tier runs out, Groq takes over, and the guest never notices.",
        },
        {
          label: "Twenty questions after every change",
          body: "A test script asks the same twenty questions after every edit, including the ones it must refuse. It's how I know an edit didn't break anything. The prototype passed all 20 on 28 Oct 2026.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-chat-phone-en.webp",
          alt: "The same chat on a phone, where most guests will meet it",
        },
      ],
    },
    predicted: {
      heading: "What a pilot should show.",
      emphasis: ["a pilot"],
      intro:
        "These are the outcomes I expect, and how a pilot would test each one.",
      points: [
        {
          label: "Fewer repeat questions to reception",
          body: "Measure: phone questions on topics the bot covers, before vs during the pilot.",
        },
        {
          label: "Guests get answers when no one is at the desk",
          body: "Measure: share of evening and night questions answered without a handover.",
        },
        {
          label: "Content gaps become visible",
          body: "Measure: the “I don't know” log, which shows exactly what the hotel should add to its notes.",
        },
        {
          label: "Zero invented prices or promises",
          body: "Measure: the 20-question script passing 20/20 after every change.",
        },
      ],
    },
  },
};
