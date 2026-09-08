import { perfPath } from "@/components/postcard/frame";
import { STAMP_ISSUER, STAMP_REGION, STAMP_VALUE } from "@/lib/postcards";

export const STAMP_W = 70;
export const STAMP_H = 84;

const STAMP_PERF = perfPath(STAMP_W, STAMP_H, 2.4, 8);

/** Two inks, the way a cheap definitive issue was printed. */
const INK = "#4a4238";
const RED = "var(--color-seal)";

/**
 * One definitive issue: punched edge, a hairline frame inside it, a two-ink
 * vignette, the region, and the face value.
 */
export function Stamp() {
  return (
    <g>
      <path d={STAMP_PERF} fill="var(--color-paper)" />
      <rect
        x="4.5"
        y="4.5"
        width={STAMP_W - 9}
        height={STAMP_H - 9}
        fill="none"
        stroke={INK}
        strokeWidth=".7"
        opacity=".55"
      />
      <rect
        x="7.5"
        y="7.5"
        width={STAMP_W - 15}
        height={STAMP_H - 15}
        fill="none"
        stroke={INK}
        strokeWidth=".5"
        opacity=".3"
      />

      {/* A letter under a sun — what every postage stamp could carry. */}
      <g transform="translate(12 14)">
        <circle cx="37" cy="7" r="6" fill={RED} opacity=".6" />
        <path
          d="M3 11 H 37 V 30 H 3 Z"
          fill="none"
          stroke={INK}
          strokeWidth="1.6"
        />
        <path
          d="M3 11 L 20 23 L 37 11"
          fill="none"
          stroke={INK}
          strokeWidth="1.6"
        />
        <path d="M0 33 H 46" stroke={INK} strokeWidth="1.4" />
      </g>

      <text
        x={STAMP_W / 2}
        y="62"
        textAnchor="middle"
        fontFamily="var(--font-serif), Georgia, serif"
        fontSize="8.5"
        letterSpacing=".4"
        fill={INK}
      >
        {STAMP_REGION}
      </text>
      <text
        x={STAMP_W / 2}
        y="73"
        textAnchor="middle"
        fontFamily="var(--font-mono), monospace"
        fontSize="5"
        letterSpacing=".6"
        fill={INK}
        opacity=".8"
      >
        <tspan fill={RED}>{STAMP_VALUE}</tspan> · {STAMP_ISSUER}
      </text>
    </g>
  );
}
