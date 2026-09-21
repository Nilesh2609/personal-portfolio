export function BrushHeading({
  text,
  width,
  viewBoxWidth,
  viewBoxHeight = 48,
  viewBoxY = 0,
  fontSize = 36,
  baseline = 36,
  centered = false,
  strokeWidth = 0.25,
  className = "block leading-none",
}: {
  text: string;
  width: number | string;
  viewBoxWidth: number;
  viewBoxHeight?: number;
  viewBoxY?: number;
  fontSize?: number;
  baseline?: number;
  centered?: boolean;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <svg
        viewBox={`0 ${viewBoxY} ${viewBoxWidth} ${viewBoxHeight}`}
        aria-hidden="true"
        style={{
          display: "block",
          width:
            typeof width === "number"
              ? `calc(${width}px * var(--brush-scale, 1))`
              : width,
          /** The viewBox scales the drawing down rather than let it push the page wide. */
          maxWidth: "100%",
          height: "auto",
          overflow: "visible",
        }}
      >
        <text
          x={centered ? viewBoxWidth / 2 : 2}
          y={baseline}
          textAnchor={centered ? "middle" : undefined}
          filter="url(#brktRoughText)"
          fill="var(--ink-mark, var(--color-seal))"
          stroke="var(--ink-mark, var(--color-seal))"
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          paintOrder="stroke"
          style={{ fontFamily: "var(--font-brush), cursive", fontSize }}
        >
          {text}
        </text>
      </svg>
    </span>
  );
}
