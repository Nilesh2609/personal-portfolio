"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  DEFAULT_LOCALE,
  LOCALES,
  stripLocale,
  type BrushText,
  type Locale,
} from "@/lib/i18n";
import { BrushHeading } from "@/components/ink/brush-heading";
import { greetingLabelFn } from "@/lib/cursor-labels";
import { cn } from "@/lib/utils";

const ARM =
  "M25 1 C 11.4 4.6, 1.2 16, 1.2 30 C 1.2 44, 11.4 55.4, 25 59 L 22.6 54.2 C 11.6 50, 8.4 41.4, 8.4 30 C 8.4 18.6, 11.6 10, 22.6 5.8 Z";

function Arm({
  shift,
  flip,
  compact,
}: {
  shift: boolean;
  flip: boolean;
  compact: boolean;
}) {
  const base = flip ? "scaleX(-1)" : "none";
  const moved = flip ? "translateX(4px) scaleX(-1)" : "translateX(-4px)";
  return (
    <svg
      viewBox="0 0 26 60"
      aria-hidden="true"
      style={{
        display: "block",
        width: compact ? 13 : 16,
        height: compact ? 21 : 26,
        flex: "none",
        overflow: "visible",
        transform: shift ? moved : base,
        transition: "transform 260ms cubic-bezier(.22,.68,.14,1)",
      }}
    >
      <path
        filter="url(#brktRough)"
        fill="var(--ink-mark, var(--color-seal))"
        d={ARM}
      />
    </svg>
  );
}

export function LanguageToggle({
  locale,
  labels,
  marks,
  ariaLabel,
  compact = false,
  hereLabel,
}: {
  locale: Locale;
  labels: Record<Locale, string>;
  marks: Record<Locale, BrushText>;
  ariaLabel: string;
  compact?: boolean;
  /** Shown on the button for the language already in use, instead of its greeting. */
  hereLabel: string;
}) {
  const pathname = usePathname();
  const [hot, setHot] = useState<Locale | null>(null);
  const bare = stripLocale(pathname);

  return (
    <div
      className={cn("flex items-center", compact ? "gap-2" : "gap-4")}
      role="group"
      aria-label={ariaLabel}
    >
      {LOCALES.map((code, i) => {
        const href =
          code === DEFAULT_LOCALE
            ? bare
            : `/${code}${bare === "/" ? "" : bare}`;
        const selected = code === locale;
        return (
          <span
            key={code}
            className={cn(
              "inline-flex items-center",
              compact ? "gap-2" : "gap-4",
            )}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block w-px flex-none",
                  compact ? "h-[11px]" : "h-[13px]",
                )}
                style={{ background: "var(--color-taupe)" }}
              />
            )}
            <Link
              href={href}
              hrefLang={code}
              data-cursor-label={selected ? hereLabel : undefined}
              data-cursor-label-fn={selected ? undefined : greetingLabelFn(code)}
              aria-current={selected ? "true" : undefined}
              onMouseEnter={() => setHot(code)}
              onMouseLeave={() => setHot((v) => (v === code ? null : v))}
              className={cn(
                "text-seal inline-flex items-center py-0.5 font-mono tracking-[.14em] uppercase",
                compact ? "gap-1 text-[10px]" : "gap-1.5 text-[11px]",
              )}
              /* Fading the unselected locale dropped it to 2.6:1, so it steps back in colour instead. */
              style={
                selected
                  ? undefined
                  : ({
                      "--ink-mark": "var(--color-taupe-text)",
                    } as React.CSSProperties)
              }
            >
              <Arm shift={hot === code} flip={false} compact={compact} />
              <BrushHeading
                text={labels[code]}
                width={
                  typeof marks[code].width === "number"
                    ? marks[code].width * (compact ? 0.85 : 1)
                    : marks[code].width
                }
                viewBoxWidth={marks[code].viewBoxWidth}
                viewBoxY={12}
                viewBoxHeight={40}
                strokeWidth={0}
                className="inline-block overflow-visible leading-none"
              />
              <Arm shift={hot === code} flip={true} compact={compact} />
            </Link>
          </span>
        );
      })}
    </div>
  );
}
