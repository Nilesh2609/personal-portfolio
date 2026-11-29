export const SITE_NAME = "Nilesh Suvarna";

/**
 * Every canonical, hreflang, sitemap entry and social preview URL is built from
 * this. Set NEXT_PUBLIC_SITE_URL in Vercel when the custom domain is live —
 * that one change repoints the whole site, so no URL is hard-coded anywhere.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://personal-portfolio-delta-eight-74.vercel.app"
).replace(/\/$/, "");

export const SOCIAL_LINKS = {
  email: "work.with.nileshsuvarna@gmail.com",
  linkedin: "https://www.linkedin.com/in/nilesh-suvarna/",
  /** Served from public/; the date in the name is the version, so an update is never a stale cache. */
  resume: "/nilesh-suvarna-resume-2026-11-09.pdf",
} as const;

/**
 * Opened in a new tab, so the portfolio stays open behind them: other sites,
 * and the résumé, which otherwise hands the page over to a PDF viewer.
 */
export const NEW_TAB_HREF = /^https?:\/\/|\.pdf$/;

export const POSTCARDS_PATH = "/postcards";

export const PRIVACY_PATH = "/privacy";

export const CREDITS_PATH = "/credits";

export const IMPRESSUM_PATH = "/impressum";

/**
 * The ladungsfähige Anschrift § 5 DDG requires on the Impressum: somewhere post
 * can actually be served, so a PO box will not do. Printed line by line.
 */
export const POSTAL_ADDRESS = [
  "Kasseler Landstraße 95",
  "37081 Göttingen",
  "Deutschland",
] as const;

/** Shown on the privacy page. Bump it whenever that page's wording changes. */
export const LEGAL_UPDATED = "2026-09-20";

export const EXPERIMENTS_PATH = "/experiments";

export const EXPLORE_PATHS = [
  "/#work",
  "/about",
  EXPERIMENTS_PATH,
  POSTCARDS_PATH,
  "/journal",
  "/chat",
] as const;

export const CLOCKS = [
  { label: "Berlin", timeZone: "Europe/Berlin" },
  { label: "Mumbai", timeZone: "Asia/Kolkata" },
  { label: "New York", timeZone: "America/New_York" },
  { label: "Houston", timeZone: "America/Chicago" },
] as const;

export const SPLASH_SEEN_KEY = "splash_seen";
export const SPLASH_ART_MS = 500;
export const SPLASH_MARK_DELAY_MS = 280;
export const SPLASH_MARK_MS = 450;
export const SPLASH_HOLD_MS = 1150;
export const SPLASH_LIFT_MS = 500;

export const COPY_FEEDBACK_MS = 1600;

/** Dark at the touch line, faint beyond — paper resting on a page, not floating above it. */
export const PAPER_SHADOW =
  "drop-shadow(0 1px 1px rgba(28,25,23,.26)) drop-shadow(1px 2px 3px rgba(28,25,23,.10)) drop-shadow(1px 3px 5px rgba(28,25,23,.04))";

/** Five values so the pattern never lines up with a two- or four-column grid. */
export const CARD_TILTS = [-1.3, 0.9, -0.5, 1.2, -0.9];

/** Parts the tags on a card. The brush face has no ✦, so the fallback font sets it high — drop it onto the lettering. */
export const TAG_SEPARATOR = {
  mark: "✦",
  className: "relative top-[.16em]",
} as const;

/** Hovering lifts the print off the page: it straightens, rises, and throws a longer shadow. */
export const CARD_HOVER = {
  /** Fraction of the resting tilt kept while hovered — not zero, so it never looks machine-set. */
  settle: 0.15,
  rise: "0 -6px",
  scale: "1.015",
  /** Same contact line as PAPER_SHADOW, thrown further because the sheet is off the page. */
  shadow:
    "drop-shadow(0 2px 2px rgba(28,25,23,.24)) drop-shadow(1px 5px 7px rgba(28,25,23,.12)) drop-shadow(2px 9px 15px rgba(28,25,23,.05))",
  transition:
    "rotate 320ms cubic-bezier(.22,.68,.14,1), translate 320ms cubic-bezier(.22,.68,.14,1), scale 320ms cubic-bezier(.22,.68,.14,1), filter 320ms cubic-bezier(.22,.68,.14,1)",
} as const;

/** Sections rise the same distance and on the same curve as the post-splash entrance. */
export const REVEAL_MS = 500;
export const REVEAL_EASING = "cubic-bezier(.2,.7,.2,1)";
/** Held back a little so a section starts moving once it is properly in view. */
export const REVEAL_MARGIN = "0px 0px -12% 0px";
/** Staggers stacked items within a section without the sequence feeling slow. */
export const REVEAL_STAGGER_MS = 70;

/** Torn-edge outlines on black paper: readable at rest, brighter under the cursor. */
export const INK_EDGE_OPACITY = { rest: 0.42, hot: 0.75 } as const;

/** The bot reads before it writes, and the log is one request long, so one state carries the whole wait. */
export const CHAT_ORB = { state: "searching", size: 20 } as const;

/** localStorage key holding the case study slugs this browser has opened. */
export const VISITED_WORK_KEY = "visited-work";

/**
 * The signature is redrawn on a loop, the way a hand-drawn line boils between
 * frames: each frame reseeds the ink noise and changes its grain, how far it
 * pushes the strokes, how heavy the nib is and how the whole word sits.
 */
export const INK_BOIL = {
  noiseId: "sgInkNoise",
  displaceId: "sgInkDisplace",
  /** Set on the root; NameMark reads them so every mark boils in step. */
  tiltVar: "--sg-tilt",
  strokeVar: "--sg-stroke",
  /** Twelve frames at two a second — slow enough to read each drawing. */
  ms: 500,
  frames: [
    { seed: 7, scale: 5, freq: "0.02 0.15", tilt: -1.4, stroke: 2.2 },
    { seed: 21, scale: 8.5, freq: "0.03 0.19", tilt: 0.9, stroke: 3 },
    { seed: 13, scale: 3.5, freq: "0.015 0.11", tilt: 1.6, stroke: 1.7 },
    { seed: 4, scale: 7, freq: "0.025 0.17", tilt: -0.6, stroke: 2.7 },
    { seed: 31, scale: 9.5, freq: "0.035 0.22", tilt: 1.2, stroke: 2 },
    { seed: 17, scale: 4.2, freq: "0.018 0.13", tilt: -1.7, stroke: 3.2 },
    { seed: 42, scale: 6.5, freq: "0.022 0.16", tilt: 0.3, stroke: 2.4 },
    { seed: 9, scale: 9, freq: "0.032 0.2", tilt: -1.1, stroke: 1.8 },
    { seed: 26, scale: 3.8, freq: "0.016 0.12", tilt: 1.5, stroke: 2.9 },
    { seed: 11, scale: 7.5, freq: "0.028 0.18", tilt: -0.4, stroke: 2.1 },
    { seed: 38, scale: 5.5, freq: "0.02 0.14", tilt: 1, stroke: 3.1 },
    { seed: 2, scale: 8, freq: "0.03 0.21", tilt: -1.5, stroke: 1.9 },
  ],
} as const;

/** The paper-ball cursor that unfolds into a torn strip. Drawn by CustomCursor; globals.css hides the native pointer. */
export const CUSTOM_CURSOR = {
  hoverQuery: "(hover: hover)",
  reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  /** Set on <html> while the drawn cursor is mounted, so the native one is only hidden when there is a replacement. */
  rootAttribute: "data-custom-cursor",
  labelAttribute: "data-cursor-label",
  /** Names a function in cursorLabelFns, for labels worked out when the pointer arrives. */
  labelFnAttribute: "data-cursor-label-fn",
  /** Replaces the label from the second hover on the same element in one page session. */
  labelAltAttribute: "data-cursor-label-alt",
  /** Inputs read by the label functions in cursorLabelFns. */
  returnLabelAttribute: "data-cursor-label-return",
  slugAttribute: "data-cursor-slug",
  zoneAttribute: "data-cursor-zone",
  slotsAttribute: "data-cursor-slots",
  allSeenLabelAttribute: "data-cursor-label-all-seen",
  nightLabelAttribute: "data-cursor-label-night",
  weekendLabelAttribute: "data-cursor-label-weekend",
  slugsAttribute: "data-cursor-slugs",
  /** A JSON map from locale to label, for buttons that switch language. */
  localeLabelsAttribute: "data-cursor-label-locales",
  /** Marks an element for a hover-count easter egg; what it says goes in data-cursor-label-egg. */
  eggAttribute: "data-cursor-egg",
  eggLabelAttribute: "data-cursor-label-egg",
  eggs: { email: "email", resume: "resume", caseStudy: "case-study" },
  /** A hover this long on one element swaps its label for a nudge. */
  longHoverMs: 4000,
  crossfadeMs: 180,
  /** A pointer left this still over nothing labelled turns up the strip on its own. */
  idleMs: 6000,
  /** Pages given over to reading: hover labels stay, the idle and long-hover notes keep quiet. */
  quietPaths: /^\/(?:[a-z]{2}\/)?work\//,
  /** Fields that keep the native caret; the drawn cursor hides over them. */
  textFieldSelector:
    'input:not([type="checkbox"], [type="radio"], [type="button"], [type="submit"], [type="range"], [type="color"], [type="file"]), textarea, [contenteditable="true"]',
  ball: "/cursor/paper-ball.png",
  ballSize: 28,
  strip: "/cursor/torn-strip.png",
  wordsColor: "#efe7da",
  /** Keeps the strip this far inside the viewport edges. */
  edge: 8,
  /** Share of the remaining distance covered each frame: a slight lag, not a drag. */
  lerp: 0.15,
  easing: "cubic-bezier(0.2, 0.9, 0.25, 1)",
  /** One quick motion: the strip shows at once and opens out of the ball as it swells away; the words land as it flattens. */
  open: {
    stripMs: 640,
    fadeMs: 320,
    ballMs: 390,
    wordsMs: 280,
    wordsDelayMs: 320,
  },
  /** Folds back quicker still, fading only at the end, as the ball returns. */
  close: { stripMs: 130, fadeMs: 60, ballMs: 80, ballDelayMs: 50, wordsMs: 40 },
  /** How far the strip is tipped while still crumpled into the ball. */
  crumpleTilt: -6,
  /** The ball loosens and swells a little as it opens. */
  ballOpenScale: 1.35,
} as const;

/** Replaced with the current year wherever it appears in footer copy. */
export const YEAR_TOKEN = "{year}";

/** Replaced with the date the chatbot's knowledge base last changed. */
export const DATE_TOKEN = "{date}";
