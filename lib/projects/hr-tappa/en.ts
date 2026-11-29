import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "hr-tappa",
    kind: "side",
    meta: "Client prototype",
    title: "HR-Tappa",
    oneLiner:
      "I replaced a fifty-person paper time sheet with a sticker by the door.",
    tags: ["Prototype", "Convex", "Working time law"],
    cover: "/plate-tappa-cover-en.webp",
    viewed: false,
  },
  page: {
    headline:
      "Simplifying time tracking for fifty hotel staff with a tap at the door",
    tags: ["3 weeks", "Service design", "B2B tool", "Pilot"],
    hero: {
      kind: "image",
      ratio: "3/2",
      src: "/plate-tappa-dashboard-en.webp",
      alt: "The manager dashboard: who is in now, and who needs attention",
    },
    context: {
      heading: "A paper time sheet works fine until someone has to add it up.",
      emphasis: ["add it up"],
      body: [
        "Fifty people write their hours on a sheet by the door. At the end of the month someone types it all into Excel, chases the gaps and deciphers the handwriting. Nobody is lying. The numbers are just wrong by the time anyone needs them.",
        "The hotel is two houses, a Gasthaus and the hotel itself, and people move between them through the week. So the question isn't only how many hours someone worked. It's where. I built this as a prototype to find out whether a tap at the door could replace the sheet without anyone having to learn anything.",
      ],
      note: true,
    },
    design: {
      heading: "Two users, two very different moments.",
      emphasis: ["two very different moments"],
      points: [
        {
          label: "Staff: one glance at the door",
          body: "A dark phone screen with one large time and a clear “Clocked in” state, readable in a second with a coat half on.",
        },
        {
          label: "Managers: everything that needs a decision",
          body: "A light table showing who is in now, where, and since when. A day over ten hours is flagged in red for a person to confirm, never quietly trimmed to something legal.",
        },
        {
          label: "Corrections that leave a trail",
          body: "Every fix asks for a reason and keeps what the row said before, so a manager sorting out a forgotten clock-out doesn't have to feel like a detective.",
        },
        {
          label: "The same quiet Hotel Muster identity",
          body: "So it feels like the hotel's own tool.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-tappa-me-de.webp",
          alt: "The staff view in German: clock-in status, hours this week and month, and a calendar of the month",
        },
        {
          kind: "image",
          ratio: "3/2",
          src: "/plate-tappa-me-en.webp",
          alt: "The same staff view in English, for the people on the team who don't read German",
        },
      ],
    },
    build: {
      heading: "Built so nothing can quietly go wrong.",
      emphasis: ["quietly go wrong"],
      stack: ["Next.js", "Convex", "Clerk", "Vercel"],
      points: [
        {
          label: "A sticker, not an app",
          body: "The NFC sticker holds a plain web link that the phone opens by itself. No install and no permission prompt, and it works on a six-year-old Android.",
        },
        {
          label: "The server keeps the time",
          body: "Convex stores every clock-in with the server's time, never the phone's, so a wrong phone clock can't move a shift by a minute. It also keeps the “in now” list live.",
        },
        {
          label: "Clerk for sign-in",
          body: "So staff and managers each see only what they should.",
        },
        {
          label: "Nothing is ever deleted",
          body: "A removed shift is hidden, not gone, and every edit records who changed it, when and why. If the hours are ever questioned, the history is the answer.",
        },
      ],
      stackMedia: true,
      media: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-tappa-schedule-en.webp",
          alt: "The week planned per place, with missed shifts outlined in red",
        },
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-tappa-timesheet-en.webp",
          alt: "The timesheet for a pay period, with missed shifts flagged and an Excel export",
        },
      ],
    },
    predicted: {
      heading: "What the pilot is testing.",
      emphasis: ["the pilot"],
      intro:
        "The schedule management app is running next to the paper sheet, so the same month can be compared side by side.",
      points: [
        {
          label: "Month-end prep drops from hours of typing to an export",
          body: "Measure: time to prepare payroll hours, paper vs app.",
        },
        {
          label: "Fewer gaps reach payroll",
          body: "Measure: missing clock-outs still unresolved at month end.",
        },
        {
          label: "Over-ten-hour days caught the same day",
          body: "Measure: flags raised and confirmed vs days found later on paper.",
        },
        {
          label: "Staff actually use it",
          body: "Measure: share of shifts recorded in the app vs on the sheet.",
        },
      ],
    },
  },
};
