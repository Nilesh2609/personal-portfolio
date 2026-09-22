import { INK_BOIL, SITE_NAME } from "@/lib/constants";

export function NameMark({
  width = 188,
  reveal = true,
}: {
  width?: number | string;
  reveal?: boolean;
}) {
  return (
    <span className="inline-block leading-none">
      <span className="sr-only">{SITE_NAME}</span>
      <svg
        viewBox="0 0 182 82"
        aria-hidden="true"
        style={{
          display: "block",
          width,
          height: "auto",
          overflow: "visible",
          rotate: `var(${INK_BOIL.tiltVar}, 0deg)`,
        }}
      >
        <g clipPath={reveal ? "url(#sgReveal)" : undefined}>
          <text
            x="4"
            y="60"
            fill="var(--color-seal)"
            stroke="var(--color-seal)"
            strokeLinejoin="round"
            paintOrder="stroke"
            filter="url(#sgInkRough)"
            style={{
              fontFamily: "var(--font-brush), cursive",
              fontSize: 62,
              strokeWidth: `var(${INK_BOIL.strokeVar}, ${INK_BOIL.frames[0].stroke}px)`,
            }}
          >
            Nilesh S
          </text>
        </g>
      </svg>
    </span>
  );
}
