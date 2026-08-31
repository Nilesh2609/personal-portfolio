export function TornEdge({
  fill = "none",
  stroke,
  strokeOpacity = 1,
  filter = "sheetEdge",
}: {
  fill?: string;
  stroke?: string;
  strokeOpacity?: number;
  filter?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        fill={fill}
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth={stroke ? 1.3 : undefined}
        filter={`url(#${filter})`}
      />
    </svg>
  );
}
