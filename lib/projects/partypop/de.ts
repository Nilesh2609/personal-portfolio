import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "partypop",
    kind: "side",
    meta: "Nebenprojekt",
    title: "partypop",
    oneLiner:
      "Ich habe einen Party-Planer gebaut, der aus 10 kurzen Fragen in unter einer Minute einen kompletten Plan macht.",
    highlight: "in unter einer Minute",
    tags: ["Nebenprojekt", "Cursor", "Interaktionsdesign"],
    cover: "/cover-partypop.webp",
    viewed: false,
  },
  page: {
    headline: "Mein erster eigener Build",
    link: {
      label: "Ausprobieren",
      href: "https://party-pop-nine.vercel.app/",
      mark: { text: "Ausprobieren", width: 113, viewBoxWidth: 161 },
    },
    lead: "Eine KI, die aus einem Budget und einem Motto einen Plan für einen Kindergeburtstag macht. Das erste Mal, dass ich etwas entworfen und dann auch selbst gebaut habe.",
    role: ["Nur ich, entwerfen und bauen"],
    skills: ["Cursor", "Convex", "Clerk", "Perplexity", "Vercel"],
    details: [{ label: "Status", value: "Live" }],
    idea: {
      heading:
        "Ein Kindergeburtstag ist ein wochenlanges Projekt, das Eltern schwer zu fassen bekommen.",
      emphasis: ["wochenlanges Projekt"],
      body: [
        "Pinterest-Boards, Zusagen per WhatsApp, Anrufe bei Anbietern, eine Einkaufsliste und viele Entscheidungen, die überall verstreut liegen. Eltern treffen fünfzig Entscheidungen, bevor auch nur die Torte bestellt ist, und vergessen trotzdem etwas. PartyPop nimmt ein Budget und ein Motto und gibt einen Plan zurück, mit dem man wirklich arbeiten kann: echte Anbieter aus der Umgebung, recherchiert, kein Moodboard.",
      ],
    },
    why: {
      heading:
        "Ich hatte nie etwas über den Prototyp hinaus gebracht. Das hier musste einfach live gehen.",
      emphasis: ["live gehen"],
      body: [
        "Ich habe ewig überlegt, was ich bauen soll, also habe ich aufgehört zu wählen. Ideabrowser hat mir an einem Nachmittag ein belegtes Problem geliefert, und die Zeit ist ins Bauen geflossen. Keine Nutzer, kein Launch-Plan, keine Roadmap — es ging nur darum, etwas fertig zu bekommen.",
      ],
    },
    steps: [
      {
        label: "Budget und Motto rein",
        body: "Du sagst, was du ausgeben willst und worauf das Kind gerade steht. Alles Weitere richtet sich danach.",
      },
      {
        label: "Perplexity übernimmt die Recherche",
        body: "Es holt echte Anbieter, statt plausibel klingende zu erfinden. Ein Plan nützt nur, wenn man die Dinge darin auch kaufen kann.",
      },
      {
        label: "Convex hält alles zusammen",
        body: "Genommen, um schnell voranzukommen. Dass sich die Daten live aktualisieren, hat das Ganze lebendig gemacht — darauf hatte ich es gar nicht angelegt.",
      },
    ],
    takeaway: {
      heading: "Ich habe aufgehört, für die Übergabe zu entwerfen.",
      body: [
        "Zu wissen, dass ich es selbst bauen würde, hat verändert, was ich entworfen habe. Der Umfang wurde kleiner. Die Entscheidungen ehrlicher. Der Plan, der am Ende herauskommt, ist noch grob — darauf hatte ich es noch nicht optimiert.",
      ],
    },
  },
};
