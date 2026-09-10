import { Postmark } from "@/components/ink/postmark";
import { serialNo } from "@/lib/postcards";
import { Stamp } from "@/components/postcard/stamps";

/** Classic postcard anatomy: correspondence left, address right. */
const DIVIDER_X = 236;
const MSG_X = 30;
const MSG_RIGHT = 212;
const ADDR_X = 252;
const ADDR_RIGHT = 392;

/** Sign anywhere on the card, short of the punched edge. */
export const SIGN_AREA = { x: 16, y: 16, w: 388, h: 248 };

/**
 * Four rules at this size hold all MAX_MESSAGE characters, so nothing typed
 * within the counter is silently dropped.
 */
const RULES = [96, 122, 148, 174];
const PER_LINE = 24;
const MAX_LINES = RULES.length;
const ADDRESS_RULES = [158, 180, 202, 224];

/** SVG text does not wrap, so break the message by hand. */
function wrap(text: string, perLine: number, maxLines: number) {
  const lines: string[] = [];
  let line = "";
  // A single unbroken run is the one thing word wrapping cannot contain.
  const words = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) => word.match(new RegExp(`.{1,${perLine}}`, "g")) ?? []);

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > perLine && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) return lines;
    } else {
      line = next;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

/** Long names step down rather than running under the divider. */
function nameSize(name: string) {
  if (name.length > 22) return 13;
  if (name.length > 16) return 15;
  return 17;
}

export function PostcardBack({
  id,
  message,
  signature,
  name,
  namePlaceholder,
  city,
  date,
  serial,
  messageHeader,
  addressLabel,
  postmarkLegend,
  fromLabel,
}: {
  id: string;
  message: string;
  signature: string;
  name: string;
  namePlaceholder: string;
  city: string;
  date: string;
  serial: number;
  messageHeader: string;
  addressLabel: string;
  postmarkLegend: string;
  fromLabel: string;
}) {
  const lines = wrap(message, PER_LINE, MAX_LINES);
  const column = `${id}-column`;

  return (
    <>
      {/* A hard backstop: written text can never cross into the address half. */}
      <clipPath id={column}>
        <rect x={MSG_X - 6} y="30" width={MSG_RIGHT - MSG_X + 8} height="226" />
      </clipPath>

      <line
        x1={DIVIDER_X}
        y1="30"
        x2={DIVIDER_X}
        y2="252"
        stroke="var(--color-taupe)"
        strokeWidth="1"
        opacity=".5"
      />

      <text
        x={MSG_X}
        y="44"
        fontFamily="var(--font-mono), monospace"
        fontSize="7"
        letterSpacing="1.5"
        fill="var(--color-taupe-deep)"
      >
        {messageHeader.toUpperCase()}
      </text>

      <g stroke="var(--color-taupe)" strokeWidth=".8" opacity=".38">
        {RULES.map((y) => (
          <line key={y} x1={MSG_X} y1={y} x2={MSG_RIGHT} y2={y} />
        ))}
      </g>
      <g clipPath={`url(#${column})`}>
        {lines.map((line, i) => (
          <text
            key={i}
            x={MSG_X}
            y={RULES[i] - 5}
            fontFamily="var(--font-serif), Georgia, serif"
            fontStyle="italic"
            fontSize="14"
            fill="var(--color-ink)"
          >
            {line}
          </text>
        ))}
      </g>

      {signature && (
        <path
          d={signature}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Faint while composing, ink once signed, absent if it never was. */}
      {(name || namePlaceholder) && (
        <g clipPath={`url(#${column})`}>
          <text
            x={MSG_X}
            y="228"
            fontFamily="var(--font-mono), monospace"
            fontSize="8"
            letterSpacing="2"
            fill="var(--color-taupe-deep)"
          >
            {fromLabel.toUpperCase()}
          </text>
          <text
            x={MSG_X}
            y="248"
            fontFamily="var(--font-serif), Georgia, serif"
            fontSize={nameSize(name || namePlaceholder)}
            fill={name ? "var(--color-ink)" : "var(--color-taupe-deep)"}
          >
            {name || namePlaceholder}
          </text>
        </g>
      )}

      <text
        x={ADDR_X}
        y="140"
        fontFamily="var(--font-mono), monospace"
        fontSize="7"
        letterSpacing="1.5"
        fill="var(--color-taupe-deep)"
      >
        {addressLabel.toUpperCase()}
      </text>
      <g stroke="var(--color-taupe)" strokeWidth=".8" opacity=".38">
        {ADDRESS_RULES.map((y) => (
          <line key={y} x1={ADDR_X} y1={y} x2={ADDR_RIGHT} y2={y} />
        ))}
      </g>

      <g transform="translate(320 22)">
        <Stamp />
      </g>

      <Postmark
        id={id}
        place={city.slice(0, 14).toUpperCase()}
        date={date}
        legend={postmarkLegend.toUpperCase()}
        x={300}
        y={60}
        killer={74}
      />

      <text
        x={ADDR_RIGHT}
        y="250"
        textAnchor="end"
        fontFamily="var(--font-mono), monospace"
        fontSize="8"
        letterSpacing="1.6"
        fill="var(--color-taupe-deep)"
      >
        {serialNo(serial)}
      </text>
    </>
  );
}
