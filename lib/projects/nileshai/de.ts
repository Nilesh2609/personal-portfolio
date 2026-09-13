import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "nileshai",
    kind: "side",
    meta: "Nebenprojekt",
    title: "nileshai",
    oneLiner:
      "Ich habe ein Terminal gebaut, das Fragen zu meiner Arbeit beantwortet und jede Antwort auf die fragende Person ausrichtet.",
    tags: ["Nebenprojekt", "Claude Code", "Produktkonzept"],
    cover: "/cover-nileshai.webp",
    viewed: false,
  },
  page: {
    headline: "Ein Portfolio, das zurückredet",
    link: {
      label: "Probier's aus",
      href: "https://nileshai.vercel.app",
      mark: { text: "Probier's aus", width: 111, viewBoxWidth: 158 },
    },
    lead: "Ein Chatbot, der Fragen zu meiner Arbeit beantwortet. Gebaut, weil mich Leute ständig Dinge gefragt haben, wenn ich gerade nicht da war. Läuft in einem Terminal und passt die Antwort an die Person an, die fragt.",
    role: ["Nur ich, Design und Vibe Coding"],
    skills: ["Cursor", "Vercel"],
    details: [{ label: "Wissensbasis", value: "Markdown-Dateien" }],
    summary: [
      {
        label: "Problem",
        name: "Die Leute fragten mich immer wieder dasselbe",
        body: "Fragen zu einer Fallstudie, zu einem Tool, warum ich einen Job verlassen habe. Alles musste warten, bis ich an einer Tastatur saß. Und die Antwort, die ein Recruiter brauchte, war nie die, die ein Gründer brauchte.",
      },
      {
        label: "Lösung",
        name: "Also hab ich es antworten lassen",
        body: "Ich habe ein Terminal gebaut und mir den Look von Alien Isolation geklaut. Du fragst etwas, es wühlt sich durch Markdown-Dateien über mich und antwortet. Wechsel den Operator-Modus, und dieselbe Frage bekommt eine andere Antwort.",
      },
      {
        label: "Ergebnis",
        name: "Es ist live",
        body: "Du kannst den Chatverlauf exportieren, wenn du ihn behalten willst. Dieselben Markdown-Dateien betreiben jetzt auch den Chatbot auf dieser Seite.",
      },
    ],
    why: {
      heading:
        "Die Leute haben mir sowieso schon Fragen gestellt. Ich habe nur aufgehört, der Engpass zu sein.",
      emphasis: ["Engpass"],
      body: [
        "Ein Recruiter, der nach Wirkung fragt, und ein Gründer, der nach dem Umfang fragt, brauchen auf dieselbe Frage zwei verschiedene Antworten. Jetzt bekommen sie die, ohne auf mich zu warten.",
      ],
    },
    decisions: [
      {
        label: "Warum ein Terminal",
        body: "Ein blinkender Prompt stellt dir eine Frage. Eine scrollende Seite bittet dich nur, weiterzuscrollen.",
      },
      {
        label: "Operator-Modi",
        body: "Du sagst ihm vorher, wer du bist. Recruiter und Gründer bekommen Zahlen und Ergebnisse, alle anderen den Prozess.",
      },
      {
        label: "Es blufft nicht",
        body: "Der Bot antwortet nur aus meinen eigenen Notizen. Fragst du etwas, das dort nicht steht, sagt er das und schickt dich zu meinem Postfach.",
      },
    ],
    outcome: {
      heading:
        "Es ist live, und der Chatbot dieser Seite läuft auf denselben Dateien.",
      emphasis: ["denselben Dateien"],
      body: [
        "Frag es auf nileshai.vercel.app nach meiner Arbeit. Du kannst den Chat exportieren, wenn du ihn behalten willst.",
      ],
    },
  },
};
