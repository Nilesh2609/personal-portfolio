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
] as const;

export const SPLASH_SEEN_KEY = "splash_seen";
export const SPLASH_HOLD_MS = 1150;
export const SPLASH_LIFT_MS = 500;
