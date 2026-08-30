import { SITE_NAME } from "@/lib/constants";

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
        style={{ display: "block", width, height: "auto", overflow: "visible" }}
      >
        <g clipPath={reveal ? "url(#sgReveal)" : undefined}>
          <text
            x="4"
            y="60"
            fill="var(--color-seal)"
            stroke="var(--color-seal)"
            strokeWidth="2.2"
            strokeLinejoin="round"
            paintOrder="stroke"
            filter="url(#sgInkRough)"
            style={{ fontFamily: "var(--font-brush), cursive", fontSize: 62 }}
          >
            Nilesh S
          </text>
        </g>
      </svg>
    </span>
  );
}
