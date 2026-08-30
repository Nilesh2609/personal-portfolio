import type { CSSProperties } from "react";
import { BRUSH_BODY, BRUSH_TIP } from "./brush-rule";

function Stroke({ style }: { style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 780 36"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        display: "block",
        width: 26,
        height: 7,
        overflow: "visible",
        opacity: 0.9,
        ...style,
      }}
    >
      <g filter="url(#fray)" fill="currentColor">
        <path d={BRUSH_BODY} />
        <path d={BRUSH_TIP} />
      </g>
    </svg>
  );
}

export function MenuMark({ open }: { open: boolean }) {
  if (open) {
    return (
      <span className="relative block size-[26px]">
        <Stroke style={{ position: "absolute", top: 9, left: 0, transform: "rotate(42deg)" }} />
        <Stroke style={{ position: "absolute", top: 9, left: 0, transform: "rotate(-42deg)" }} />
      </span>
    );
  }
  return (
    <span className="flex flex-col gap-[5px]">
      <Stroke />
      <Stroke />
      <Stroke />
    </span>
  );
}
