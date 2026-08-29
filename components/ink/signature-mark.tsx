const STROKE =
  "M57 16 C51 44, 47 66, 47 92 C47 126, 48 152, 49 180 C50 214, 55 240, 63 262 C68 280, 71 296, 73.5 306 L75.5 302 C74 282, 72 262, 70 240 C67 210, 65 190, 66 178 C67 150, 62 120, 62 92 C62 66, 62 42, 63 16 Z";

export function SignatureMark({
  id,
  height = 26,
  delay = 0.35,
  duration = 1.2,
  opacity = 0.85,
}: {
  id: string;
  height?: number;
  delay?: number;
  duration?: number;
  opacity?: number;
}) {
  const clipId = `sig-${id}`;
  return (
    <svg
      viewBox="0 0 120 320"
      aria-hidden="true"
      style={{ display: "block", height, width: "auto", flex: "none", overflow: "visible", opacity }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x="0"
            y="0"
            width="120"
            height="320"
            style={{
              transformOrigin: "0 0",
              animation: `draw-down ${duration}s cubic-bezier(.22,.68,.14,1) ${delay}s forwards`,
              transform: "scaleY(0)",
            }}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <path filter="url(#frayFine)" fill="var(--color-ink)" d={STROKE} />
      </g>
    </svg>
  );
}
