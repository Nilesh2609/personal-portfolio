import { cn } from "@/lib/utils";

const VERTICAL_BRUSH =
  "M17 6 C 14 90, 9 150, 9 220 C 9 300, 21 350, 21 420 C 21 500, 11 545, 11 620 C 11 695, 17 735, 16 774 L 23 774 C 24 735, 18 695, 18 620 C 18 545, 28 500, 28 420 C 28 350, 16 300, 16 220 C 16 150, 21 90, 24 6 Z";

const VERTICAL_DRY =
  "M18 140 C 13 210, 20 330, 20 430 C 20 520, 13 580, 13 660 L 15 658 C 15 580, 22 520, 22 430 C 22 330, 15 210, 20 140 Z";

export function VerticalRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative min-h-80 w-[15px] self-stretch", className)}
    >
      <svg
        viewBox="0 0 36 780"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <g fill="var(--color-ink)">
          <path filter="url(#frayVert)" d={VERTICAL_BRUSH} opacity=".85" />
          <path filter="url(#frayVertDry)" d={VERTICAL_DRY} opacity=".4" />
        </g>
      </svg>
    </div>
  );
}
