export function Seal({
  size = 11,
  rotate = -7,
  label,
  color = "var(--color-seal)",
  className,
}: {
  size?: number;
  rotate?: number;
  label?: string;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 44"
      /* Unlabelled seals are pure decoration; a labelled one carries the only copy of that text. */
      aria-hidden={label ? undefined : "true"}
      role={label ? "img" : undefined}
      aria-label={label}
      className={className}
      style={{
        display: "block",
        width: size,
        height: size,
        flex: "none",
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <g filter="url(#frayFine)">
        <rect x="4" y="4" width="36" height="36" rx="3" fill={color} />
      </g>
      {label && (
        <text
          x="22"
          y="28"
          textAnchor="middle"
          fill="var(--color-paper)"
          style={{
            fontFamily: "var(--font-newsreader), Georgia, serif",
            fontSize: 17,
          }}
        >
          {label}
        </text>
      )}
    </svg>
  );
}
