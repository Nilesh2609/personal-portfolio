import type { SideProjectEntry } from "@/lib/case-studies";

export const entry: SideProjectEntry = {
  card: {
    slug: "muster-voice",
    kind: "side",
    meta: "Client prototype",
    title: "Muster Voice",
    oneLiner:
      "I built an AI receptionist that answers the hotel phone and hands the request to the desk.",
    tags: ["Prototype", "Retell AI", "Voice"],
    cover: "/plate-voice-cover-en.webp",
    viewed: false,
  },
  page: {
    headline: "Freeing up the front desk with an AI phone receptionist",
    tags: ["1 weekend", "Conversation design", "Voice AI", "Prototype"],
    hero: {
      kind: "image",
      ratio: "3/2",
      src: "/plate-voice-board-en.webp",
      alt: "The reception dashboard: open requests, minutes used and every recent call",
    },
    context: {
      heading: "Reception is one desk doing two jobs.",
      emphasis: ["two jobs"],
      body: [
        "Someone is checking in while the phone rings, and the phone loses every time. Most of those calls are the same handful of questions: check-in time, parking, breakfast, a free room in May. A missed question makes for a worse stay. A missed booking enquiry is money that goes to the hotel down the road.",
        "You can't sell a hotel owner a voice agent with a slide, so I built one they could hear.",
      ],
      note: true,
    },
    design: {
      heading: "Two screens, two audiences.",
      emphasis: ["two audiences"],
      intro:
        "The caller never sees a screen, so the voice is the interface. The front desk only has seconds between guests, so the board has to read at a glance.",
      points: [
        {
          label: "The voice is designed too",
          body: "It opens in German, switches the moment you speak English, and says it's an AI in its first sentence, not in a disclaimer at the end.",
        },
        {
          label: "A written list of what it must never say",
          body: "No prices, no availability, no promises about a booking. Anything outside its job becomes a callback note instead of a made-up answer.",
        },
        {
          label: "The board leads with what staff act on",
          body: "Each request card shows a reference number, the request type and the key details. The newest request sits on top and is highlighted, with a plain status like „gerade eben“.",
        },
        {
          label: "A brand that stays quiet",
          body: "A dark red monogram, warm neutrals, and monospace labels for operational data, so it feels like part of the hotel and not a tech demo.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-voice-transcript-en.webp",
          alt: "A recorded call with its transcript opened, line by line",
        },
      ],
    },
    build: {
      heading: "Every tool picked for what the experience needed.",
      emphasis: ["what the experience needed"],
      stack: ["Retell AI", "Next.js", "Convex", "Vercel"],
      points: [
        {
          label: "Retell AI runs the voice",
          body: "It handles speech in and out. I wrote the agent's script, its rules and the list of things it refuses to answer.",
        },
        {
          label: "Convex makes the board live",
          body: "When a call ends, the request is saved and appears on the desk's board in about three seconds, without a refresh. Real-time wasn't a technical nice-to-have. It's what makes the handover feel trustworthy.",
        },
        {
          label: "A browser call, not a phone number",
          body: "A real number costs money and means touching the hotel's line before anyone has agreed to anything. A call in the browser proves the same thing at no risk.",
        },
        {
          label: "Free tiers only",
          body: "On Next.js and Vercel, so hearing it and saying no costs the owner nothing.",
        },
      ],
      media: [
        {
          kind: "image",
          ratio: "16/9",
          src: "/plate-voice-demo-en.webp",
          alt: "The live demo: call on the left, the request landing on the right",
        },
      ],
    },
    predicted: {
      heading: "What a pilot should show.",
      emphasis: ["a pilot"],
      intro:
        "I put no numbers in the demo because I had no baseline for missed calls. These are the outcomes I expect, and how a pilot would test each one.",
      points: [
        {
          label: "Fewer missed calls at peak check-in",
          body: "Measure: missed calls in the phone log, before vs during the pilot.",
        },
        {
          label: "Booking enquiries captured instead of lost",
          body: "Measure: share of calls that end as a complete request on the board.",
        },
        {
          label: "Faster, better-informed callbacks",
          body: "Measure: share of requests called back the same day.",
        },
        {
          label: "Zero invented answers",
          body: "Measure: review of call transcripts for prices, availability or promises it should have refused.",
        },
      ],
    },
  },
};
