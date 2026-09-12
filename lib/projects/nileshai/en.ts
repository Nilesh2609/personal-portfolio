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
    headline:
      "Letting visitors interrogate a portfolio instead of scrolling past it",
    tags: ["Solo Build", "Terminal UI", "Vibe Coding", "Live"],
    link: { label: "Visit nileshai", href: "https://nileshai.vercel.app" },
    lead: "An AI-powered terminal that answers questions about my work, skills and background. By pulling from a knowledge base of markdown files, nileshai lets recruiters, collaborators and curious strangers ask instead of scroll.",
    role: ["Solo — designer + vibe coder"],
    skills: ["Cursor", "React", "TypeScript", "Vercel"],
    summary: [
      {
        label: "Problem",
        name: "Passive Portfolios",
        body: "Standard portfolio sites are passive. Visitors scroll past the work instead of engaging with it, and a recruiter and a collaborator get exactly the same page even though they want different things.",
      },
      {
        label: "Solution",
        name: "A Terminal That Answers",
        body: "I designed and built an interactive terminal, with an aesthetic borrowed from Alien Isolation, that answers questions about my work, skills and background from a knowledge base of markdown files. Operator modes tune each answer to whoever is asking.",
      },
      {
        label: "Result",
        name: "A Portfolio That Talks Back",
        body: "nileshai is live, with operator modes and an exportable chat log. Its knowledge base now also powers the chatbot on this site.",
      },
    ],
    decisions: [
      {
        label: "A Terminal, Not a Chat Window",
        body: "I chose a terminal interface over a standard chat to give the portfolio personality and help it stand out.",
      },
      {
        label: "Operator Modes",
        body: "Modes like Collaborator tailor each answer to the kind of visitor asking.",
      },
      {
        label: "Markdown as Memory",
        body: "The knowledge base is a set of markdown files, which keeps it easy to maintain and precise to retrieve from.",
      },
    ],
  },
};
