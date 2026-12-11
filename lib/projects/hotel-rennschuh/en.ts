import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "hotel-rennschuh",
    kind: "case",
    meta: "Working student",
    title: "Hotel Rennschuh",
    oneLiner:
      "I redesigned a local hotel's website and booking journey, cutting the path to a booking from five clicks to three.",
    highlight: "from five clicks to three",
    tags: ["Modernization", "Digital Representation", "Live"],
    cover: "/cover-hotel-rennschuh.webp",
    viewed: true,
  },
  page: {
    slug: "hotel-rennschuh",
    overviewLabel: "Overview",
    hero: {
      headline:
        "Strengthening local businesses through better digital experiences",
      tags: [
        "9 months",
        "Modernization",
        "Digital Representation",
        "Booking Journey",
        "Visual Design",
      ],
      media: {
        kind: "image",
        ratio: "3/2",
        src: "/cover-hotel-rennschuh.webp",
        alt: "Hotel Rennschuh's redesigned website",
      },
      link: {
        label: "See it live",
        href: "https://www.rennschuh.de/",
        mark: { text: "See it live", width: 89, viewBoxWidth: 127 },
      },
    },
    product: {
      label: "Product",
      name: "Hotel Website",
      body: "A 4-star business and leisure hotel in Göttingen, with 100+ rooms and conference facilities. I redesigned its website and booking journey around how guests make decisions, helping turn more visitors into direct bookings.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "Surface", value: "Website (Mobile first)" },
        { label: "Role", value: "UX Designer (Werkstudent)" },
        {
          label: "Team",
          value: "Owner ∙ Professor (Advisor) ∙ Photography ∙ Developers",
        },
        {
          label: "Scope",
          value:
            "Local market research ∙ Information architecture & Booking journey rework ∙ Visual redesign",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "A digital gap.",
        body: "The hotel's dated website was falling behind local competitors and no longer reflected the experience offered in person.",
      },
      {
        label: "Solution",
        name: "Designed around guests.",
        body: "I used market research, gap analysis, and the hotel's own data to rethink its navigation, visual language, and booking journey.",
      },
      {
        label: "Result",
        name: "Fewer steps. Clearer choices.",
        body: "The redesign brought the digital experience closer to the hotel itself, helping guests find what matters and book more easily.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "5 → 3",
          label: "Booking Clicks",
          caption:
            "The redesigned journey takes a guest from choosing a room to confirmation in three clicks instead of five.",
        },
        {
          figure: "1st",
          label: "Designer at the hotel",
          caption:
            "I was the hotel's first designer, working directly with the owner and advised by my university professor.",
        },
        {
          figure: "9 months",
          label: "Research to handoff",
          caption:
            "From local market research and gap analysis to a full redesign handed over to developers.",
        },
      ],
    },
    context: {
      label: "Context",
      heading: "Hotel Rennschuh had more to offer than its website showed.",
      emphasis: ["more to offer"],
      body: [
        "Located in Göttingen, the hotel serves both business and leisure travellers. Alongside its 100+ rooms, it also has conference facilities to fill.",
        "But the website was making it harder for the hotel to communicate what it offered and turn interest into direct bookings.",
        "I joined as the hotel's first designer and spent nine months working with the owner, with guidance from my university professor, before handing the design over to developers.",
      ],
    },
    problem: {
      label: "Problem",
      heading: "Guests were taking longer to decide.",
      emphasis: ["taking longer to decide"],
      body: [
        "The website looked dated, but the problem went beyond appearance. The booking experience didn't reflect how guests actually choose a stay.",
        "Three things stood in the way:",
      ],
      painPoints: [
        "The visual experience no longer matched a 4-star hotel.",
        "The booking flow created unnecessary cognitive load.",
        "The path to booking didn't reflect the different priorities guests bring with them.",
      ],
      after: "The hotel offered a stronger experience in person than it was communicating online.",
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/hotel-rennschuh-old-site.webp",
        alt: "The hotel's website before the redesign",
      },
    },
    goals: {
      label: "Goals + North Star",
      heading: "Redesign the booking journey around how guests decide.",
      emphasis: ["how guests decide"],
      body: [
        "The goal wasn't simply to make the website look newer. It was to make the experience easier to understand, more relevant to different guests, and more useful to the hotel.",
      ],
      items: [
        {
          lead: "Scale growth",
          body: "Turn more website visitors into direct bookings.",
        },
        {
          lead: "Follow the guest",
          body: "Shape the booking flow around how guests actually make decisions.",
        },
        {
          lead: "Earn trust",
          body: "Bring the visual language up to a 4-star hospitality standard.",
        },
        {
          lead: "Stay realistic",
          body: "Keep every decision workable for the staff who run the hotel day to day.",
        },
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/hotel-rennschuh-guest-segments.webp",
        alt: "Guest segments from an early design review",
      },
    },
    process: {
      label: "Process + Key Insights",
      heading: "Start with the market. Then look closer at the people.",
      emphasis: ["the market","the people"],
      body: [
        "I began with local market research and gap analysis, using the hotel's own data to understand where its digital experience was falling behind.",
        "I then conducted contextual inquiry sessions with hotel managers to understand the different guests they serve and what each persona needs before deciding to book.",
      ],
      insights: [
        {
          lead: "Key Insight 1: The hotel was better than its website.",
          body: "The physical experience offered more than the website communicated. The redesign needed to close that gap and make the digital experience feel more consistent with the hotel itself.",
        },
        {
          lead: "Key Insight 2: Different guests, different reasons to book.",
          body: "A business traveller and a family on holiday don't look for the same things. Their priorities needed to shape how information was organised and how the booking journey helped them make a decision.",
        },
      ],
    },
    solution: {
      label: "Solution",
      heading: "A website that helps guests find what matters and book with confidence.",
      emphasis: ["find what matters","book with confidence"],
      body: [
        "I redesigned the website and booking journey around the hotel's own data, local market research, and guest needs.",
        "The result is a clearer navigation model, a more relevant visual language, and a booking experience that guides guests from exploring the hotel to choosing a stay.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        src: "/hotel-rennschuh-new-site.webp",
        alt: "The redesigned website and booking journey",
      },
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "Navigation",
          benefit: "A clearer way in.",
          body: [
            "The existing website made it difficult for guests to find their way around. The challenge wasn't simply to organise more information, but to organise it around what different guests actually need.",
            "I used the market research, gap analysis, and persona needs to rethink the information architecture.",
            "The new navigation brings the most relevant information closer to the people looking for it, making it easier to move from exploring the hotel to choosing a stay.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/hotel-rennschuh-navigation.webp",
            alt: "The new navigation model",
          },
        },
        {
          headline: "Visual Language",
          benefit: "The hotel, online.",
          body: [
            "The hotel offered a stronger experience in person than its website communicated.",
            "I wanted the visual redesign to close that gap — not by making the interface feel overly polished, but by creating a digital experience that feels more consistent with the hotel's 4-star offering.",
            "The new visual language introduces a more modern, cohesive interface while keeping the experience clear, approachable, and easy to use.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/hotel-rennschuh-visual-language.webp",
            alt: "The new visual language",
          },
        },
        {
          headline: "Booking Journey",
          benefit: "A smoother path to booking.",
          body: [
            "Guests don't book in a straight line. They compare, check details, and look for reassurance before committing.",
            "The booking journey needed to support that process, not simply move guests from one screen to the next.",
            "I redesigned the flow to make room selection and booking easier to understand, reducing unnecessary friction and helping guests move towards confirmation with greater confidence.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            src: "/hotel-rennschuh-booking-journey.webp",
            alt: "The redesigned booking journey",
          },
        },
      ],
    },
    reflections: {
      label: "Reflections",
      items: [
        {
          mark: "1",
          lead: "Fewer clicks are about more than speed.",
          body: [
            "The goal wasn't simply to reduce the number of steps. It was to reduce the amount of thinking required at each step.",
            "Showing fewer choices at a time made the journey easier to understand, taking the booking process from five clicks to three.",
          ],
        },
        {
          mark: "2",
          lead: "Personas shape the path.",
          body: [
            "A business traveller and a family on holiday don't look for the same things.",
            "Designing around their different priorities showed me that personas are most useful when they influence where information appears, not just who the website is designed for.",
          ],
        },
        {
          mark: "3",
          lead: "The people behind the desk matter too.",
          body: [
            "A redesign only works if the people running the hotel can keep it running.",
            "Testing with hotel staff as well as guests showed me that a good booking journey needs to work for both sides — the people making the booking and the people making the experience happen.",
          ],
        },
      ],
    },
  },
};
