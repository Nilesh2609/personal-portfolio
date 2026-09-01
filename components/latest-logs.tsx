"use client";

import { useState } from "react";
import { BrushHeading } from "@/components/ink/brush-heading";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { BracketLink } from "@/components/ink/bracket-link";
import { Seal } from "@/components/ink/seal";
import type { BrushText } from "@/lib/i18n";

export function LatestLogs({
  heading,
  logs,
  viewAll,
  viewAllMark,
  viewAllHref,
}: {
  heading: BrushText;
  logs: { kind: string; label: string }[];
  viewAll: string;
  viewAllMark: BrushText;
  viewAllHref: string;
}) {
  const [hot, setHot] = useState(-1);

  return (
    <section aria-label={heading.text} className="flex flex-col gap-2.5 pt-1.5">
      <span className="px-1.5">
        <BrushHeading
          text={heading.text}
          width={heading.width}
          viewBoxWidth={heading.viewBoxWidth}
        />
      </span>
      <ul className="flex flex-col gap-px">
        {logs.map((log, i) => {
          const active = hot === i;
          const fresh = i === 0;
          return (
            <li
              key={log.label}
              onMouseEnter={() => setHot(i)}
              onMouseLeave={() => setHot((v) => (v === i ? -1 : v))}
              className="flex items-center gap-3 px-1.5 py-2.5"
            >
              <Seal
                size={8}
                rotate={-7}
                color={
                  fresh
                    ? "var(--color-seal)"
                    : active
                      ? "var(--color-ink)"
                      : "var(--color-taupe-text)"
                }
                className="[&_rect]:transition-colors"
              />
              <span
                className="flex flex-1 items-baseline gap-2 transition-transform"
                style={{ transform: active ? "translateX(3px)" : "none" }}
              >
                <span className="text-taupe-text font-mono text-[10px] tracking-[.12em] uppercase">
                  {log.kind}
                </span>
                <span className="text-ink relative inline-block pb-1.5 text-sm leading-[1.35]">
                  {log.label}
                  <BrushUnderline
                    active={active || fresh}
                    color={
                      !active && fresh
                        ? "var(--color-olive-text)"
                        : "var(--color-ink)"
                    }
                  />
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="px-1.5 pt-1">
        <BracketLink
          href={viewAllHref}
          label={viewAll}
          labelMark={viewAllMark}
          markScale={0.85}
          armWidth={16}
          armHeight={26}
          shift={6}
        />
      </div>
    </section>
  );
}
