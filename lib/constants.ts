export const SITE_NAME = "Nilesh Suvarna";

export const SOCIAL_LINKS = {
  email: "nileshsuvarna4@gmail.com",
  linkedin: "https://www.linkedin.com/in/nilesh-suvarna/",
  resume: "/resume.pdf",
} as const;

export const EXPLORE_PATHS = [
  "/#work",
  "/about",
  "/experiments",
  "/playground",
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
  "drop-shadow(0 1px 1px rgba(28,25,23,.42)) drop-shadow(1px 4px 5px rgba(28,25,23,.24)) drop-shadow(3px 10px 16px rgba(28,25,23,.13))";

/** Five values so the pattern never lines up with a two- or four-column grid. */
export const CARD_TILTS = [-1.3, 0.9, -0.5, 1.2, -0.9];
