/** Paper treatments, not tints — each one prints the card differently. */
export type PaperId = "aged" | "airmail" | "paravion";

export const PAPER_IDS: PaperId[] = ["aged", "airmail", "paravion"];

/** Base stock each treatment prints on. The rest of the look is drawn. */
export const PAPER_BASE: Record<PaperId, string> = {
  aged: "var(--color-splash)",
  airmail: "var(--color-paper)",
  paravion: "var(--color-paper-deep)",
};

/** How hard the grain bites. Par avion stock is the cleanest of the three. */
export const PAPER_GRAIN: Record<PaperId, number> = {
  aged: 0.2,
  airmail: 0.1,
  paravion: 0.06,
};

/** Airmail chevrons — the only place a card leaves the warm neutrals. */
export const AIRMAIL_RED = "#a8402f";
export const AIRMAIL_BLUE = "#33507a";

/** Who issued the stamp. Decorative, so it reads the same in every language. */
export const STAMP_ISSUER = "N·SUVARNA";

/** One definitive issue now that there is no theme to vary it by. */
export const STAMP_REGION = "POSTES";
export const STAMP_VALUE = "20";

/** A card is only public once it has been looked at. */
export type PostcardStatus = "pending" | "approved";

export const MAX_MESSAGE = 90;
/** A drawn signature is path data, so it needs a far larger cap than text. */
export const MAX_SIGNATURE = 4000;

/**
 * The path is rendered straight into a d attribute for every visitor, so only
 * moves, lines and numbers are ever accepted.
 */
const SIGNATURE_POINT = String.raw`[ML] -?\d+(?:\.\d+)? -?\d+(?:\.\d+)?`;
const SIGNATURE_PATH = new RegExp(
  `^(?:${SIGNATURE_POINT})(?: ${SIGNATURE_POINT})*$`,
);

export function isSignaturePath(value: string) {
  return value === "" || SIGNATURE_PATH.test(value);
}

export const MAX_CITY = 40;
export const MAX_NAME = 28;

const ADJECTIVES = [
  "Amber",
  "Quiet",
  "Paper",
  "Morning",
  "Inked",
  "Copper",
  "Linen",
  "Dusty",
  "Folded",
  "Sable",
  "Rust",
  "Sunlit",
  "Marbled",
  "Weathered",
  "Salt",
  "Slate",
  "Hollow",
  "Gilded",
  "Drifting",
  "Patient",
];

const NOUNS = [
  "Petal",
  "Draft",
  "Margin",
  "Lantern",
  "Compass",
  "Harbour",
  "Sketch",
  "Almanac",
  "Ledger",
  "Wanderer",
  "Postmark",
  "Meridian",
  "Kestrel",
  "Thimble",
  "Ferry",
  "Archive",
  "Signal",
  "Lithograph",
  "Errand",
  "Tide",
];

export function generateName() {
  const a = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const n = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  return `${a} ${n}`;
}

/** DD·MM·YY, the way a rubber stamp would set it. */
export function stampDate(date = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(date.getDate())}·${p(date.getMonth() + 1)}·${p(date.getFullYear() % 100)}`;
}

/** The card's number, printed the way a serial is stamped: NO. 0007. */
export function serialNo(serial: number) {
  return `NO. ${String(serial).padStart(4, "0")}`;
}
