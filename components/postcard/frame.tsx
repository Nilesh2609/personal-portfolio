import {
  AIRMAIL_BLUE,
  AIRMAIL_RED,
  PAPER_BASE,
  PAPER_GRAIN,
} from "@/lib/postcards";
import type { PaperId } from "@/lib/postcards";

export const CARD_W = 420;
export const CARD_H = 280;

/** Radius of each punched hole, and roughly how far apart their centres sit. */
const PERF_R = 5;
const PERF_STEP = 16;

/** Margin between the punched edge and the printed rule inside it. */
export const FRAME_INSET = 13;

/** Width of the airmail band, which sits in that margin. */
const BAND = 10;

/**
 * A stamp perforation: round bites taken out of a straight edge, leaving flat
 * tabs between them. Not a scallop — the notches cut inward.
 */
export function perfPath(w = CARD_W, h = CARD_H, r = PERF_R, step = PERF_STEP) {
  const nx = Math.round(w / step);
  const ny = Math.round(h / step);
  const px = w / nx;
  const py = h / ny;
  /** Two decimals is finer than a device pixel here, and keeps the path short. */
  const n = (value: number) => +value.toFixed(2);
  const fx = n((px - r * 2) / 2);
  const fy = n((py - r * 2) / 2);
  const bite = (dx: number, dy: number) => ` a ${r} ${r} 0 0 0 ${dx} ${dy}`;
  let d = "M 0 0";
  for (let i = 0; i < nx; i++)
    d += ` l ${fx} 0` + bite(r * 2, 0) + ` l ${fx} 0`;
  for (let i = 0; i < ny; i++)
    d += ` l 0 ${fy}` + bite(0, r * 2) + ` l 0 ${fy}`;
  for (let i = 0; i < nx; i++)
    d += ` l ${-fx} 0` + bite(r * -2, 0) + ` l ${-fx} 0`;
  for (let i = 0; i < ny; i++)
    d += ` l 0 ${-fy}` + bite(0, r * -2) + ` l 0 ${-fy}`;
  return `${d} Z`;
}

export const PERF = perfPath();

/** Every card is punched the same, so the page carries one copy and each card points at it. */
const PERF_ID = "pc-perf";

export function CardGeometryDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="pointer-events-none absolute"
    >
      <defs>
        <path id={PERF_ID} d={PERF} />
      </defs>
    </svg>
  );
}

/** Ring between the punched edge and the frame rule, as one even-odd path. */
const BAND_RING =
  `M 0 0 H ${CARD_W} V ${CARD_H} H 0 Z ` +
  `M ${BAND} ${BAND} V ${CARD_H - BAND} H ${CARD_W - BAND} V ${BAND} Z`;

/**
 * Grain, the aged wash, and the chevrons airmail borders are cut from. All of
 * it lives inside the card's own <svg> so the ids stay unique on a wall.
 */
export function CardDefs({
  id,
  paper,
  clip,
}: {
  id: string;
  paper: PaperId;
  clip: string;
}) {
  return (
    <defs>
      <clipPath id={clip}>
        <use href={`#${PERF_ID}`} />
      </clipPath>

      <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="4"
          seed="17"
          stitchTiles="stitch"
          result="n"
        />
        <feColorMatrix
          in="n"
          type="matrix"
          values="0 0 0 0 .42  0 0 0 0 .36  0 0 0 0 .28  .34 .34 .34 0 0"
        />
      </filter>

      {paper === "aged" && (
        <>
          <radialGradient id={`${id}-age`} cx="48%" cy="42%" r="72%">
            <stop offset="55%" stopColor="#8a7350" stopOpacity="0" />
            <stop offset="100%" stopColor="#8a7350" stopOpacity=".26" />
          </radialGradient>
          <filter id={`${id}-fox`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </>
      )}

      {paper === "airmail" && (
        <pattern
          id={`${id}-chev`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="24" height="24" fill="var(--color-paper)" />
          <rect width="8" height="24" fill={AIRMAIL_RED} />
          <rect x="12" width="8" height="24" fill={AIRMAIL_BLUE} />
        </pattern>
      )}
    </defs>
  );
}

/** The stock itself, laid down before anything is printed on it. */
export function PaperBase({ paper }: { paper: PaperId }) {
  return (
    <rect x="0" y="0" width={CARD_W} height={CARD_H} fill={PAPER_BASE[paper]} />
  );
}

/**
 * Everything that prints over the writing: the aged wash, grain, the airmail
 * band, and the thin rule that runs parallel to the punched edge.
 */
export function CardFrame({
  id,
  paper,
  rule = "var(--color-taupe)",
}: {
  id: string;
  paper: PaperId;
  rule?: string;
}) {
  return (
    <>
      {paper === "aged" && (
        <>
          <rect
            x="0"
            y="0"
            width={CARD_W}
            height={CARD_H}
            fill={`url(#${id}-age)`}
          />
          <g fill="#9a7f57" opacity=".14" filter={`url(#${id}-fox)`}>
            <ellipse cx="40" cy="242" rx="14" ry="9" />
            <ellipse cx="392" cy="42" rx="10" ry="13" />
            <ellipse cx="366" cy="252" rx="16" ry="7" />
          </g>
        </>
      )}

      <rect
        x="0"
        y="0"
        width={CARD_W}
        height={CARD_H}
        filter={`url(#${id}-grain)`}
        opacity={PAPER_GRAIN[paper]}
        style={{ mixBlendMode: "multiply" }}
      />

      {paper === "airmail" && (
        <path d={BAND_RING} fill={`url(#${id}-chev)`} fillRule="evenodd" />
      )}

      {paper === "paravion" && (
        <rect
          x={BAND / 2}
          y={BAND / 2}
          width={CARD_W - BAND}
          height={CARD_H - BAND}
          fill="none"
          stroke={AIRMAIL_BLUE}
          strokeWidth=".8"
          opacity=".5"
        />
      )}

      <rect
        x={FRAME_INSET}
        y={FRAME_INSET}
        width={CARD_W - FRAME_INSET * 2}
        height={CARD_H - FRAME_INSET * 2}
        fill="none"
        stroke={rule}
        strokeWidth="1"
        opacity=".9"
      />
    </>
  );
}
