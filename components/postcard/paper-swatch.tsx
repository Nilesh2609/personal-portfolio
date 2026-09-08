import { AIRMAIL_BLUE, AIRMAIL_RED, PAPER_BASE } from "@/lib/postcards";
import type { PaperId } from "@/lib/postcards";

/** A scrap of each stock, showing the treatment rather than a flat colour. */
export function PaperSwatch({ paper }: { paper: PaperId }) {
  const chev = `swatch-${paper}-chev`;

  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" className="size-full">
      {paper === "airmail" && (
        <defs>
          <pattern
            id={chev}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="8" height="8" fill={PAPER_BASE.airmail} />
            <rect width="3" height="8" fill={AIRMAIL_RED} />
            <rect x="4" width="3" height="8" fill={AIRMAIL_BLUE} />
          </pattern>
        </defs>
      )}

      <rect
        x="1"
        y="1"
        width="28"
        height="28"
        fill={PAPER_BASE[paper]}
        stroke="var(--color-taupe)"
        strokeWidth=".8"
      />

      {paper === "airmail" && (
        <path
          d="M1 1 H 29 V 29 H 1 Z M 6 6 V 24 H 24 V 6 Z"
          fill={`url(#${chev})`}
          fillRule="evenodd"
        />
      )}

      {paper === "aged" && (
        <g fill="#9a7f57">
          <ellipse cx="10" cy="20" rx="4" ry="3" opacity=".3" />
          <ellipse cx="21" cy="9" rx="3" ry="4" opacity=".26" />
          <ellipse cx="19" cy="23" rx="2" ry="1.6" opacity=".22" />
        </g>
      )}

      {paper === "paravion" && (
        <rect
          x="4"
          y="4"
          width="22"
          height="22"
          fill="none"
          stroke={AIRMAIL_BLUE}
          strokeWidth=".8"
          opacity=".55"
        />
      )}
    </svg>
  );
}
