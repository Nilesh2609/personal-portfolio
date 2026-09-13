import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "nileshai",
    kind: "side",
    meta: "Side project",
    title: "nileshai",
    oneLiner:
      "I built a terminal that answers questions about my work, tuning each answer to whoever is asking.",
    tags: ["Side project", "Claude Code", "Product concept"],
    cover: "/cover-nileshai.webp",
    viewed: false,
  },
  page: {
    headline: "A Portfolio That Talks Back",
    link: {
      label: "Try it",
      href: "https://nileshai.vercel.app",
      mark: { text: "Try it", width: 57, viewBoxWidth: 81 },
    },
    lead: "A chatbot that answers questions about my work, built because people kept asking me things I wasn't around to answer. Runs in a terminal, and tailors the answer to whoever's asking.",
    role: ["Just me, designing and vibe coding"],
    skills: ["Cursor", "Vercel"],
    details: [{ label: "knowledge base", value: "Markdown files" }],
    summary: [
      {
        label: "Problem",
        name: "People kept asking me the same things",
        body: "Questions about a case study, a tool I used, why I left a job. All of it had to wait for me to be at a keyboard. And the answer a recruiter needed was never the answer a founder needed.",
      },
      {
        label: "Solution",
        name: "So I made it answer back",
        body: "I built a terminal and stole the look from Alien Isolation. You ask it something, it digs through markdown files about me and answers. Switch the operator mode and you get a different answer to the same question.",
      },
      {
        label: "Result",
        name: "It's live",
        body: "You can export the chat log if you want to keep it. The same markdown files now run the chatbot on this site too.",
      },
    ],
    why: {
      heading:
        "People were already asking me questions. I just stopped being the bottleneck.",
      emphasis: ["bottleneck"],
      body: [
        "A recruiter asking about impact and a founder asking about scope want two different answers to the same question. Now they get them without waiting on me.",
      ],
    },
    decisions: [
      {
        label: "Why a terminal",
        body: "A blinking prompt asks you a question. A scrolling page just asks you to keep scrolling.",
      },
      {
        label: "Operator modes",
        body: "You tell it who you are before you start. Recruiters and founders get numbers and outcomes; everyone else gets the process.",
      },
      {
        label: "It won't bluff",
        body: "The bot only answers from my own notes. Ask it something that isn't in there and it says so, then points you at my inbox.",
      },
    ],
    outcome: {
      heading: "It's live, and this site's chatbot runs on the same files.",
      emphasis: ["same files"],
      body: [
        "Ask it about my work at nileshai.vercel.app. You can export the chat if you want to keep it.",
      ],
    },
  },
};
