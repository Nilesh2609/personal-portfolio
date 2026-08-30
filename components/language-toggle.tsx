"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ARM =
  "M25 1 C 11.4 4.6, 1.2 16, 1.2 30 C 1.2 44, 11.4 55.4, 25 59 L 22.6 54.2 C 11.6 50, 8.4 41.4, 8.4 30 C 8.4 18.6, 11.6 10, 22.6 5.8 Z";

function Arm({ shift, flip }: { shift: boolean; flip: boolean }) {
  const base = flip ? "scaleX(-1)" : "none";
  const moved = flip ? "translateX(4px) scaleX(-1)" : "translateX(-4px)";
  return (
    <svg
      viewBox="0 0 26 60"
      aria-hidden="true"
      style={{
        display: "block",
        width: 16,
        height: 26,
        flex: "none",
        overflow: "visible",
        transform: shift ? moved : base,
        transition: "transform 260ms cubic-bezier(.22,.68,.14,1)",
      }}
    >
      <path filter="url(#brktRough)" fill="var(--color-seal)" d={ARM} />
    </svg>
  );
}

function stripLocale(pathname: string): string {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname;
}

export function LanguageToggle({
  locale,
  labels,
  ariaLabel,
  compact = false,
}: {
  locale: Locale;
  labels: Record<Locale, string>;
  ariaLabel: string;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const [hot, setHot] = useState<Locale | null>(null);
  const bare = stripLocale(pathname);

  return (
    <div
      className={cn("flex items-center", compact ? "gap-2.5" : "gap-4")}
      role="group"
      aria-label={ariaLabel}
    >
      {LOCALES.map((code, i) => {
        const href = code === DEFAULT_LOCALE ? bare : `/${code}${bare === "/" ? "" : bare}`;
        const selected = code === locale;
        return (
          <span
            key={code}
            className={cn("inline-flex items-center", compact ? "gap-2.5" : "gap-4")}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="inline-block h-[13px] w-px flex-none"
                style={{ background: "rgba(156,142,126,.75)" }}
              />
            )}
            <Link
              href={href}
              hrefLang={code}
              aria-current={selected ? "true" : undefined}
              onMouseEnter={() => setHot(code)}
              onMouseLeave={() => setHot((v) => (v === code ? null : v))}
              className="text-seal inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[.14em] uppercase transition-opacity"
              style={{ opacity: selected ? 1 : 0.6 }}
            >
              {!compact && <Arm shift={hot === code} flip={false} />}
              <span>{labels[code]}</span>
              {!compact && <Arm shift={hot === code} flip={true} />}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
