import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "nileshai",
    kind: "side",
    meta: "Nebenprojekt",
    title: "nileshai",
    oneLiner:
      "Ich habe ein Terminal gebaut, das Fragen zu meiner Arbeit beantwortet und jede Antwort auf die fragende Person ausrichtet.",
    tags: ["Nebenprojekt", "Claude Code", "Live"],
    cover: "/cover-nileshai.webp",
    viewed: false,
  },
  page: {
    headline: "Ein Portfolio, das man befragt, statt daran vorbeizuscrollen",
    tags: ["Allein gebaut", "Terminal-Oberfläche", "Vibe Coding", "Live"],
    link: { label: "nileshai ansehen", href: "https://nileshai.vercel.app" },
    lead: "Ein KI-gestütztes Terminal, das Fragen zu meiner Arbeit, meinen Skills und meinem Hintergrund beantwortet. Weil es aus einer Wissensbasis aus Markdown-Dateien schöpft, können Recruiter, Mitstreiter und neugierige Fremde fragen, statt zu scrollen.",
    role: ["Allein — Design + Vibe Coding"],
    skills: ["Cursor", "React", "TypeScript", "Vercel"],
    overview:
      "nileshai ist ein persönlicher Portfolio-Chatbot als interaktives Terminal, dessen Ästhetik bei Alien Isolation geborgt ist. Besucher fragen nach Arbeit, Skills und Hintergrund, und er antwortet aus einer Wissensbasis aus Markdown-Dateien. Es gibt Operator-Modi und einen exportierbaren Chatverlauf — und dieselbe Wissensbasis speist heute den Chatbot dieser Seite.",
    challenge:
      "Portfolioseiten sind passiv. Besucher scrollen an der Arbeit vorbei, statt sich mit ihr zu beschäftigen, und Recruiter wie Mitstreiter sehen genau dieselbe Seite, obwohl sie Unterschiedliches suchen.",
    decisions: [
      {
        label: "Ein Terminal, kein Chatfenster",
        body: "Ich habe mich für ein Terminal statt einer üblichen Chat-Oberfläche entschieden, damit das Portfolio Persönlichkeit zeigt und auffällt.",
      },
      {
        label: "Operator-Modi",
        body: "Modi wie Collaborator richten jede Antwort auf die Art der fragenden Person aus.",
      },
      {
        label: "Markdown als Gedächtnis",
        body: "Die Wissensbasis besteht aus Markdown-Dateien — leicht zu pflegen und präzise abzurufen.",
      },
    ],
  },
};
