export const BRUSH_BODY =
  "M6 16 C 120 9, 260 8, 372 12 C 500 17, 640 13, 764 18 L 762 26 C 640 22, 500 26, 372 21 C 260 17, 120 18, 6 25 Z";
export const BRUSH_TIP =
  "M770 19 C 774 19, 777 20, 778 21 L 776 25 C 773 24, 771 23, 769 23 Z";

const WEIGHTS = {
  heavy: { height: 15, opacity: 0.85, tip: true },
  medium: { height: 9, opacity: 0.72, tip: false },
  hairline: { height: 6, opacity: 0.5, tip: false },
} as const;

export function BrushRule({
  weight = "heavy",
  className,
}: {
  weight?: keyof typeof WEIGHTS;
  className?: string;
}) {
  const { height, opacity, tip } = WEIGHTS[weight];
  return (
    <svg
      viewBox="0 0 780 36"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={{ display: "block", width: "100%", height, overflow: "visible", opacity }}
    >
      <g filter="url(#fray)" fill="currentColor">
        <path d={BRUSH_BODY} />
        {tip && <path d={BRUSH_TIP} />}
      </g>
    </svg>
  );
}
