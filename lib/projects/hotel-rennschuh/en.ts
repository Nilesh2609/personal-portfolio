import type { CaseStudyEntry } from "@/lib/case-studies";

export const entry: CaseStudyEntry = {
  card: {
    slug: "hotel-rennschuh",
    kind: "case",
    meta: "Working student",
    title: "Hotel Rennschuh",
    oneLiner:
      "I redesigned a local hotel's website and booking journey that consistently delivered NPS >50.",
    highlight: "NPS >50",
    tags: ["Modernization", "Founding Designer", "Live"],
    cover: "/cover-hotel-rennschuh.webp",
    viewed: true,
  },
  page: {
    slug: "hotel-rennschuh",
    hero: {
      headline:
        "Strengthening local businesses through better digital experiences",
      tags: [
        "9 months",
        "Modernization",
        "Founding Designer",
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
        name: "Design Gap",
        body: "The hotel's website looked digitally outdated, and the owner felt its digital presence was falling behind local competitors. The gap between the hotel's actual offering and its digital presence was becoming increasingly difficult to ignore.",
      },
      {
        label: "Solution",
        name: "A Streamlined Redesign",
        body: "I led the redesign of the hotel's website, starting with market and gap analysis, including the hotel's own data. These insights informed a new navigation model and a visually modern website designed to better reflect the hotel's offering and guide guests towards booking.",
      },
      {
        label: "Result",
        name: "Better Experience",
        body: "The new website was designed to stand out from local competitors, making it easier for guests to find relevant information and book a room in fewer clicks. By bringing the hotel's digital presence closer to its actual offering, the redesign created a clearer, more intuitive path to booking.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "50+",
          label: "Net Promoter Score",
          caption:
            "Guests expressed a strong willingness to recommend the hotel to others.",
        },
        {
          figure: "5 → 3",
          label: "Booking Clicks",
          caption:
            "Guests described the new booking journey as easier, with fewer clicks needed to book a room.",
        },
        {
          figure: "9/10",
          label: "Testers reported greater confidence",
          caption:
            "Based on user testing sessions with 20+ guests and internal staff over one month.",
        },
      ],
    },
    context: {
      label: "Context",
      heading:
        "Hotel Rennschuh is a 4-star hotel for business and leisure travellers in Göttingen (DE).",
      emphasis: ["4-star hotel", "business and leisure travellers"],
      body: [
        "and it has over 100 rooms and its conference facilities to fill. Its website was meant to turn curious visitors into direct bookings, but it looked dated and was falling short.",
        "I joined as their first designer (Werkstudent) and spent nine months rebuilding their digital booking journey with the hotel's owner, with my University professor advising, before handing the design to developers.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "Guests were slow to book. The site looked outdated, and the booking flow made it harder for guests to decide.",
      emphasis: ["slow to book", "harder for guests to decide"],
      body: "The hotel's digital presence was working against the experience it offered. Three things stood in the way:",
      painPoints: [
        "A visual style that no longer matched a 4-star hotel.",
        "A booking flow that created unnecessary cognitive load.",
        "A path to booking that didn't reflect how guests actually make decisions.",
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The hotel's website before the redesign",
      },
    },
    goals: {
      label: "Goals + north star",
      heading: "To redesign the booking journey around how guests decide.",
      emphasis: ["how guests decide"],
      items: [
        {
          lead: "Scale Growth",
          body: "Turn more website visitors into direct bookings.",
        },
        {
          lead: "Follow the Guest",
          body: "Shape the booking flow around how guests actually make decisions.",
        },
        {
          lead: "Earn Trust",
          body: "Bring the visual language up to a 4-star hospitality standard.",
        },
        {
          lead: "Stay Realistic",
          body: "Keep every decision workable for the staff who run the hotel day to day.",
        },
      ],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The goals and north star mapped out",
      },
    },
    process: {
      label: "Process + Key Insights",
      heading:
        "I ran local market research and gap analysis, then conducted contextual inquiry sessions with hotel managers to understand different guest personas and how their needs could shape the booking experience.",
      emphasis: ["contextual inquiry sessions", "guest personas"],
      insights: [
        {
          lead: "Key Insight 1: A Digital Mismatch",
          body: "The hotel's physical experience offered more than its website communicated. The redesign needed to bridge that gap and bring the digital experience closer to the quality of the hotel itself.",
        },
        {
          lead: "Key Insight 2: Persona Needs First",
          body: "Guests arrive with different priorities, so the design needed to center around their needs. Understanding what each persona looks for helped shape a clearer, more relevant booking journey.",
        },
      ],
    },
    solution: {
      label: "Solution",
      heading:
        "A redesigned website and booking journey, built on the hotel's own data, that guides guests from first visit to direct booking.",
      emphasis: ["booking journey", "direct booking"],
      media: {
        kind: "image",
        ratio: "16/9",
        alt: "The redesigned website and booking journey",
      },
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "Navigation",
          benefit: "A Clearer Way In",
          body: [
            "The existing website made it difficult for guests to find their way around. I used the market research, gap analysis, and guest persona needs to rethink how the information should be organised.",
            "The new navigation model puts the most relevant information closer to the people looking for it, creating a clearer path from exploring the hotel to choosing a stay.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "The new navigation model",
          },
        },
        {
          headline: "Visual Language",
          benefit: "A More Relevant Identity",
          body: [
            "The hotel's physical experience offered more than its website communicated. I wanted the visual redesign to close that gap and bring the digital experience closer to the quality of the hotel itself.",
            "The new visual language introduces a more modern, cohesive interface that reflects the hotel's offering while keeping the experience clear and approachable.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
            alt: "The new visual language",
          },
        },
        {
          headline: "Booking Journey",
          benefit: "A Smoother Path to Booking",
          body: [
            "The booking journey needed to support how guests make decisions, not simply move them from one screen to the next.",
            "I redesigned the flow to make room selection and booking easier to understand, reducing unnecessary friction and helping guests move towards confirmation with greater confidence.",
          ],
          media: {
            kind: "image",
            ratio: "16/9",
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
          lead: "Designing to Reduce Cognitive Load",
          body: "Fewer clicks wasn't just about speed, it was about how guests think. Showing fewer choices at each step took the guesswork out of booking, and the journey went from five clicks to three.",
        },
        {
          mark: "2",
          lead: "Personas Shape the Path",
          body: "A business traveller and a family on holiday don't look for the same things. Designing around each persona showed me where information belongs, so every guest finds what matters to them sooner.",
        },
        {
          mark: "3",
          lead: "Test With the People Who Run It",
          body: "A redesign only works if the people behind the front desk can keep it running. Testing with hotel staff as well as guests showed me that a good booking journey has to be easy for both sides.",
        },
      ],
    },
  },
};
