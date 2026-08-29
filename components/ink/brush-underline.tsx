import { BRUSH_BODY, BRUSH_TIP } from "./brush-rule";

export function BrushUnderline({ active, color }: { active: boolean; color?: string }) {
  return (
    <svg
      viewBox="0 0 780 36"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        display: "block",
        width: "100%",
        height: 5,
        overflow: "visible",
        opacity: active ? 1 : 0,
        transform: active ? "scaleX(1)" : "scaleX(.28)",
        transformOrigin: "0 50%",
        transition: "opacity 180ms ease, transform 300ms cubic-bezier(.22,.68,.14,1)",
      }}
    >
      <g filter="url(#fray)" fill={color ?? "var(--color-ink)"} opacity=".85">
        <path d={BRUSH_BODY} />
        <path d={BRUSH_TIP} />
      </g>
    </svg>
  );
}
