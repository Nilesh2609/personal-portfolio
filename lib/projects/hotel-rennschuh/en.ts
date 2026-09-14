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
      label: "Client",
      name: "Hotel Rennschuh",
      body: "A 4-star business and leisure hotel in Göttingen with 100+ rooms and conference facilities. Its new website and booking journey are designed around how guests actually decide, to turn more visitors into direct bookings.",
    },
    details: {
      label: "Details",
      rows: [
        { label: "surface", value: "Hotel website ∙ booking journey" },
        { label: "role", value: "UX/UI Designer (Werkstudent)" },
        {
          label: "team members",
          value:
            "Hotel product owner ∙ professor advisor ∙ content & photography ∙ developers",
        },
        {
          label: "scope",
          value:
            "Research ∙ information architecture ∙ booking flow ∙ visual design",
        },
      ],
    },
    summary: [
      {
        label: "Problem",
        name: "A Dated Front Door",
        body: "The hotel's website looked visually outdated and was failing to turn visitors into direct bookings. Its booking flow was unclear and didn't follow how guests actually make decisions.",
      },
      {
        label: "Solution",
        name: "A Journey Built on Real Data",
        body: "I turned competitive research, gap analysis and the hotel's own booking data into a new navigation model, then redesigned the booking journey end to end.",
      },
      {
        label: "Result",
        name: "Bookings Up, Guests Happy",
        body: "Online bookings grew by 36% after I coached the owners and staff on UX and conversion, and NPS held consistently above 50. The design was handed off to developers and grew into my master's thesis.",
      },
    ],
    metrics: {
      label: "Impact",
      items: [
        {
          figure: "36%",
          label: "Growth in Online Bookings",
          caption: "After coaching owners and staff on UX and conversion",
        },
        {
          figure: "50+",
          label: "Net Promoter Score",
          caption: "Held consistently above 50",
        },
        {
          figure: "20%",
          label: "Faster Project Delivery",
          caption: "From clear requirements with owners, developers and staff",
        },
      ],
    },
    context: {
      label: "Context",
      heading:
        "Hotel Rennschuh is a 4-star hotel for business and leisure travellers in Göttingen.",
      emphasis: ["4-star hotel", "business and leisure travellers"],
      body: [
        "and it has over 100 rooms and its conference facilities to fill. Its website was meant to turn curious visitors into direct bookings, but it looked dated and was falling short.",
        "I joined as a Werkstudent and spent nine months rebuilding the booking journey with the hotel's product owner, with a professor advising, before handing the design to developers.",
      ],
    },
    problem: {
      label: "Problem",
      heading:
        "Guests were visiting the website but not booking. The site looked dated and the booking flow didn't follow how guests decide.",
      emphasis: ["not booking", "how guests decide"],
      body: "The hotel's front door on the internet was working against it. This is what was getting in the way,",
      painPoints: [
        "A visual style that no longer matched a 4-star hotel",
        "A booking flow that was hard to follow",
        "A path to booking that didn't match how guests actually decide",
      ],
    },
    goals: {
      label: "Goals + north star",
      heading:
        "To rebuild the booking journey around how guests decide, so more visitors book directly.",
      emphasis: ["how guests decide", "book directly"],
      items: [
        {
          lead: "Convert Visitors",
          body: "Turn more website visitors into direct bookings.",
        },
        {
          lead: "Follow the Guest",
          body: "Shape the booking flow around how guests actually make decisions.",
        },
        {
          lead: "Look the Part",
          body: "Bring the visual language up to a 4-star hospitality standard.",
        },
        {
          lead: "Stay Realistic",
          body: "Keep every decision workable for the staff who run the hotel day to day.",
        },
      ],
    },
    process: {
      label: "Process + key insights",
      heading:
        "I ran competitive research, market research and a gap analysis, then read the hotel's own booking data to find where the experience was breaking down.",
      emphasis: ["gap analysis", "booking data"],
      insights: [
        {
          lead: "Key Insight 1: Out of Step",
          body: "the booking flow didn't follow the order guests make decisions in, so the path to booking felt unclear.",
        },
        {
          lead: "Key Insight 2: Looks Matter",
          body: "the dated visual style didn't match the 4-star experience the hotel actually offers.",
        },
        {
          lead: "Key Insight 3: The Data Knows",
          body: "the hotel's booking data, read alongside its business goals, pointed to a clearer way to organise the site.",
        },
      ],
    },
    solution: {
      label: "Solution",
      heading:
        "A redesigned website and booking journey, built on the hotel's own data, that guides guests from first visit to direct booking.",
      emphasis: ["booking journey", "direct booking"],
    },
    deepDives: {
      label: "Design deep-dives",
      items: [
        {
          headline: "The Navigation Model",
          benefit: "built from the hotel's own booking data",
          body: "Instead of guessing how guests look for a room, I translated the hotel's booking data and business goals into a new navigation model. It organises the site around the decisions guests make on their way to booking.",
        },
        {
          headline: "The Booking Journey",
          benefit: "less friction on the path to booking",
          body: "I redesigned the booking flow end to end in Figma, with concept prototypes in Replit, simplifying the navigation to cut friction between arriving on the site and confirming a stay.",
        },
        {
          headline: "The 4-Star Visual Language",
          benefit: "a website that looks the way the hotel feels",
          body: "I rebuilt the visual language to match a 4-star hospitality standard, and checked every screen with the hotel staff so the design stayed realistic for how the hotel runs day to day.",
        },
      ],
    },
    closing: {
      line: "Hotel Rennschuh's guests found their rooms and booked them directly ever after.",
      signOff: "fin.",
    },
  },
};
