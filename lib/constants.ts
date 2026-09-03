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
  "drop-shadow(0 1px 0 rgba(28,25,23,.30)) drop-shadow(1px 2px 2px rgba(28,25,23,.16)) drop-shadow(2px 6px 9px rgba(28,25,23,.08))";
