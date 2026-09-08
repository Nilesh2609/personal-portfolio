/**
 * A cancellation mark: two rings, the place around the top, a fixed word
 * around the bottom, the date across the middle, and killer bars running off
 * to the right. Drawn slightly off-square, the way a hand stamp lands.
 */
const RING = "var(--color-seal)";

/** Every ring and bar sits on this radius, so the whole mark scales as one. */
const R = 30;

export function Postmark({
  id,
  place,
  date,
  legend,
  x = 0,
  y = 0,
  tilt = -6,
  killer = 0,
  opacity = 0.82,
}: {
  id: string;
  place: string;
  date: string;
  legend: string;
  /** Centre of the mark, in the parent's coordinates. */
  x?: number;
  y?: number;
  tilt?: number;
  /** How far the killer bars run past the ring. Zero draws none. */
  killer?: number;
  opacity?: number;
}) {
  const top = `${id}-pm-top`;
  const bottom = `${id}-pm-bottom`;

  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`} opacity={opacity}>
      <defs>
        <path
          d={`M ${-R + 8} 0 A ${R - 8} ${R - 8} 0 0 1 ${R - 8} 0`}
          id={top}
        />
        <path
          d={`M ${-R + 9} 2 A ${R - 9} ${R - 9} 0 0 0 ${R - 9} 2`}
          id={bottom}
        />
      </defs>

      <g fill="none" stroke={RING} strokeLinecap="round">
        {/* The outer ring lifts in two places, where the stamp rocked. */}
        <circle
          cx="0"
          cy="0"
          r={R}
          strokeWidth="1.3"
          strokeDasharray="52 5 76 4"
          strokeDashoffset="14"
        />
        <circle cx="0" cy="0" r={R - 5.5} strokeWidth="1" opacity=".9" />
        <line x1={-R + 8} y1="-7" x2={R - 8} y2="-7" strokeWidth=".9" />
        <line x1={-R + 8} y1="8" x2={R - 8} y2="8" strokeWidth=".9" />
      </g>

      <text
        fontFamily="var(--font-mono), monospace"
        fontSize="7.5"
        letterSpacing="1.5"
        fill={RING}
      >
        <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
          {place}
        </textPath>
      </text>
      <text
        fontFamily="var(--font-mono), monospace"
        fontSize="6.5"
        letterSpacing="1.8"
        fill={RING}
      >
        <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle">
          {legend}
        </textPath>
      </text>
      <text
        x="0"
        y="3.5"
        textAnchor="middle"
        fontFamily="var(--font-mono), monospace"
        fontSize="8.5"
        letterSpacing="1.1"
        fill={RING}
      >
        {date}
      </text>

      {killer > 0 && (
        <g fill="none" stroke={RING} strokeWidth="1.4" opacity=".55">
          {[-11, 0, 11].map((dy) => (
            <path
              key={dy}
              d={`M ${R - 4} ${dy} q 9 -4 18 0 t 18 0 t 18 0 t 18 0`}
              strokeDasharray={`${killer} 400`}
            />
          ))}
        </g>
      )}
    </g>
  );
}

/**
 * The same mark on its own, for use as a stamped accent outside a postcard.
 * Sized in CSS; the ring keeps its proportions whatever width it is given.
 */
export function PostmarkSticker({
  id,
  place,
  date,
  legend,
  width = 96,
  tilt = -8,
  className,
}: {
  id: string;
  place: string;
  date: string;
  legend: string;
  width?: number;
  tilt?: number;
  className?: string;
}) {
  const box = R * 2 + 6;

  return (
    <svg
      viewBox={`0 0 ${box} ${box}`}
      width={width}
      height={width}
      role="img"
      aria-label={`${place}, ${date}`}
      className={className}
      style={{ display: "block" }}
    >
      <Postmark
        id={id}
        place={place}
        date={date}
        legend={legend}
        x={box / 2}
        y={box / 2}
        tilt={tilt}
      />
    </svg>
  );
}
