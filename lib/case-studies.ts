export interface CaseStudy {
  slug: string;
  title: string;
  oneLiner: string;
  tags: string[];
  problem: string;
  approach: string;
  outcome: string;
  metric: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "checkin-flow-redesign",
    title: "How I Cut Front-Desk Check-In Time by 40%",
    oneLiner: "Redesigned a hotel check-in flow used by 200+ properties.",
    tags: ["hospitality tech"],
    problem:
      "[PLACEHOLDER] Front-desk staff needed 6+ taps to check in a walk-in guest, causing lobby queues during peak hours.",
    approach:
      "[PLACEHOLDER] Ran shadowing sessions with front-desk staff, mapped the flow against real shift patterns, and cut the process to a single guided screen with smart defaults.",
    outcome:
      "[PLACEHOLDER] Rolled out to a pilot group of properties with measurable time savings and fewer training tickets.",
    metric: "40% faster check-in (placeholder metric)",
  },
  {
    slug: "checkout-abandonment",
    title: "How I Reduced Checkout Abandonment by 18%",
    oneLiner: "Simplified a cluttered multi-step checkout into one page.",
    tags: ["e-commerce"],
    problem:
      "[PLACEHOLDER] Checkout spanned 4 separate steps with duplicate form fields, and analytics showed steep drop-off at step 2.",
    approach:
      "[PLACEHOLDER] Consolidated the flow into a single-page checkout with inline validation and persistent order summary, validated with a moderated usability round.",
    outcome:
      "[PLACEHOLDER] Shipped as an A/B test against the existing flow before full rollout.",
    metric: "18% fewer abandoned carts (placeholder metric)",
  },
  {
    slug: "onboarding-activation",
    title: "How I Raised Trial-to-Paid Activation by 25%",
    oneLiner: "Rebuilt B2B SaaS onboarding around a single first win.",
    tags: ["B2B SaaS"],
    problem:
      "[PLACEHOLDER] New trial users landed on an empty dashboard with no clear first action, and most churned before finding value.",
    approach:
      "[PLACEHOLDER] Designed a guided setup wizard anchored on one concrete outcome in the first session, backed by a lightweight design system for consistency across the app.",
    outcome:
      "[PLACEHOLDER] Measured activation before and after across two full trial cohorts.",
    metric: "25% activation lift (placeholder metric)",
  },
  {
    slug: "nilesh-ai",
    title: "How I Built and Shipped nilesh.ai in a Weekend",
    oneLiner: "An AI side project designed, vibe-coded, and deployed solo.",
    tags: ["AI", "vibecoding"],
    problem:
      "[PLACEHOLDER] Wanted to test how far design + AI-assisted coding tools (Cursor, Claude Code) could go without a dedicated engineer.",
    approach:
      "[PLACEHOLDER] Designed the product end to end in Figma, then built and shipped it solo using AI pair-programming tools, iterating live based on real user feedback.",
    outcome:
      "[PLACEHOLDER] Live, in use, and iterated on since launch.",
    metric: "Shipped solo in one weekend (placeholder metric)",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
