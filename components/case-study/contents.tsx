"use client";

import { useEffect, useRef, useState } from "react";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { PAPER_SHADOW } from "@/lib/constants";
import type { ContentsEntry } from "@/lib/case-study-template";

/** Reads the section that occupies the upper band of the viewport, not the edges. */
const SPY_MARGIN = "-12% 0px -68% 0px";

export function Contents({
  heading,
  items,
}: {
  heading: string;
  items: ContentsEntry[];
}) {
  const [current, setCurrent] = useState(items[0]?.id);
  const [hot, setHot] = useState("");
  const onScreen = useRef(new Set<string>());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) onScreen.current.add(entry.target.id);
          else onScreen.current.delete(entry.target.id);
        });
        // Several sections can be in the band at once — the earliest wins.
        const first = items.find((item) => onScreen.current.has(item.id));
        if (first) setCurrent(first.id);
      },
      { rootMargin: SPY_MARGIN },
    );

    items.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label={heading}
      className="bg-paper flex flex-col gap-2.5 px-5 pt-5 pb-4"
      style={{ filter: `url(#tornPlate) ${PAPER_SHADOW}` }}
    >
      <span className="text-seal font-brush px-1.5 text-[24px] leading-none [filter:url(#brktRoughSmall)]">
        {heading}
      </span>
      <ul className="flex flex-col gap-px">
        {items.map((item, i) => {
          const here = item.id === current;
          const active = here || hot === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={here ? "true" : undefined}
                onMouseEnter={() => setHot(item.id)}
                onMouseLeave={() => setHot((v) => (v === item.id ? "" : v))}
                className="flex items-center gap-3 px-1.5 py-2"
              >
                <span
                  className="font-mono text-[11px] tracking-[.06em] transition-colors"
                  style={{
                    color: here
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
                    transform: active && !here ? "translateX(3px)" : "none",
                  }}
                >
                  <span className="text-ink relative inline-block pb-1.5 text-[14px] leading-[1.3]">
                    {item.label}
                    <BrushUnderline
                      active={active}
                      color={here ? "var(--color-seal)" : "var(--color-ink)"}
                    />
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
