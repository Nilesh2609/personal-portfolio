const BRUSH_DASHES = "190 34 96 18 262 46 128 24 210 30";

export function TornEdge({
  fill = "none",
  stroke,
  strokeOpacity = 1,
  filter = "sheetEdge",
  brush = false,
  brushWidth = 4,
  tip = false,
}: {
  fill?: string;
  stroke?: string;
  strokeOpacity?: number;
  filter?: string;
  brush?: boolean;
  brushWidth?: number;
  tip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <g filter={`url(#${filter})`}>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill={fill}
          stroke={stroke}
          strokeOpacity={strokeOpacity}
          strokeWidth={stroke ? 1.3 : undefined}
        />
        {brush && (
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="none"
            stroke={fill}
            strokeWidth={brushWidth}
            strokeDasharray={BRUSH_DASHES}
            strokeDashoffset="-44"
            strokeLinecap="round"
          />
        )}
        {tip && (
          <g transform="translate(5 0)">
            <rect
              x="100%"
              y="78%"
              width="6"
              height="4"
              fill={fill}
              transform="rotate(-8)"
              transform-origin="center"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
