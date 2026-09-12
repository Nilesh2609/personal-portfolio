"use client";

import { useState } from "react";
import Link from "next/link";
import { BrushHeading } from "@/components/ink/brush-heading";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { PAPER_SHADOW } from "@/lib/constants";
import type { BrushText } from "@/lib/i18n";

export function ExploreNav({
  heading,
  items,
  currentIndex = -1,
}: {
  heading: BrushText;
  items: { label: string; href: string; cursorLabel: string }[];
  currentIndex?: number;
}) {
  const [hot, setHot] = useState(-1);

  return (
    <nav
      aria-label={heading.text}
      className="bg-sheet flex flex-col gap-2.5 px-5 pt-5 pb-4"
      style={{ filter: `url(#tornPlate) ${PAPER_SHADOW}` }}
    >
      <span className="px-1.5">
        <BrushHeading
          text={heading.text}
          width={heading.width}
          viewBoxWidth={heading.viewBoxWidth}
        />
      </span>
      <ul className="flex flex-col gap-px">
        {items.map((item, i) => {
          const current = i === currentIndex;
          const active = current || hot === i;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                data-cursor-label={item.cursorLabel}
                aria-current={current ? "page" : undefined}
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot((v) => (v === i ? -1 : v))}
                className="flex items-center gap-3 px-1.5 py-2.5"
              >
                <span
                  className="font-mono text-[11px] tracking-[.06em] transition-colors"
                  style={{
                    color: current
                      ? "var(--color-seal)"
                      : active
                        ? "var(--color-ink-soft)"
                        : "var(--color-taupe-text)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="min-w-0 flex-1 transition-transform"
                  style={{
                    transform: active && !current ? "translateX(3px)" : "none",
                  }}
                >
                  <span className="text-ink relative inline-block pb-1.5 text-[15px]">
                    {item.label}
                    <BrushUnderline
                      active={active}
                      color={current ? "var(--color-seal)" : "var(--color-ink)"}
                    />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[13px] transition-transform"
                  style={{
                    color: active
                      ? "var(--color-ink)"
                      : "var(--color-taupe-text)",
                    transform: active && !current ? "translateX(3px)" : "none",
                  }}
                >
                  ›
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
