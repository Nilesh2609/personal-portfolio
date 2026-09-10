import { serialNo } from "@/lib/postcards";
import { CARD_W } from "@/components/postcard/frame";

/** Rules that bracket the place name, kept clear of the printed frame. */
const RULE_X = 96;
const RULE_RIGHT = CARD_W - RULE_X;

/**
 * A typographic face rather than a picture one: the place, set large, the way
 * a plain letterpress card was printed before anyone put a photo on it.
 */
export function PostcardFront({
  city,
  label,
  serial,
  written,
  name,
  namePlaceholder,
}: {
  city: string;
  label: string;
  /** Printed beside the label, so a card announces its number on the face. */
  serial: number;
  /** False while the city is still only a placeholder, so it prints faint. */
  written: boolean;
  name: string;
  namePlaceholder: string;
}) {
  return (
    <>
      <text
        x={CARD_W / 2}
        y="72"
        textAnchor="middle"
        fontFamily="var(--font-mono), monospace"
        fontSize="8"
        letterSpacing="3.4"
        fill="var(--color-taupe-deep)"
      >
        {label.toUpperCase()} · {serialNo(serial)}
      </text>

      <g stroke="var(--color-taupe)" strokeWidth=".9" opacity=".55">
        <line x1={RULE_X} y1="104" x2={RULE_RIGHT} y2="104" />
        <line x1={RULE_X} y1="108" x2={RULE_RIGHT} y2="108" />
      </g>

      <text
        x={CARD_W / 2}
        y="164"
        textAnchor="middle"
        fontFamily="var(--font-serif), Georgia, serif"
        fontSize="42"
        fontWeight="300"
        fill={written ? "var(--color-ink)" : "var(--color-taupe-deep)"}
      >
        {city}
      </text>

      <g stroke="var(--color-taupe)" strokeWidth=".9" opacity=".55">
        <line x1={RULE_X} y1="188" x2={RULE_RIGHT} y2="188" />
      </g>

      {/* Who sent it, set under the place and subordinate to it. */}
      {(name || namePlaceholder) && (
        <text
          x={CARD_W / 2}
          y="212"
          textAnchor="middle"
          fontFamily="var(--font-serif), Georgia, serif"
          fontSize="16"
          fill={name ? "var(--color-ink-soft)" : "var(--color-taupe-deep)"}
        >
          {name || namePlaceholder}
        </text>
      )}
    </>
  );
}
