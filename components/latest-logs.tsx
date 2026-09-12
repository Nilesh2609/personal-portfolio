"use client";

import { useState } from "react";
import { BrushHeading } from "@/components/ink/brush-heading";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { BracketLink } from "@/components/ink/bracket-link";
import { TornEdge } from "@/components/ink/torn-edge";
import { PAPER_SHADOW } from "@/lib/constants";
import type { BrushText } from "@/lib/i18n";

export function LatestLogs({
  heading,
  logs,
  empty,
  viewAll,
  viewAllMark,
  viewAllHref,
  viewAllCursorLabel,
  emptyCursorLabel,
}: {
  heading: BrushText;
  logs: { kind: string; label: string }[];
  /** Required, so an empty log can never render as a blank sheet. */
  empty: string;
  viewAll: string;
  viewAllMark: BrushText;
  viewAllHref: string;
  viewAllCursorLabel: string;
  emptyCursorLabel: string;
}) {
  const [hot, setHot] = useState(-1);

  return (
    <section
      aria-label={heading.text}
      className="relative px-5 pt-5 pb-4 [--ink-mark:var(--color-on-ink-mark)]"
      style={{ filter: PAPER_SHADOW }}
    >
      <TornEdge fill="var(--color-ink)" brush tip />
      <div className="relative flex flex-col gap-2.5">
        <BrushHeading
          text={heading.text}
          width={heading.width}
          viewBoxWidth={heading.viewBoxWidth}
        />
        {logs.length === 0 ? (
          <div className="flex flex-col gap-2 py-2.5">
            <span
              aria-hidden="true"
              data-cursor-label={emptyCursorLabel}
              className="text-on-ink-muted font-mono text-[11px] leading-none tracking-[.4em]"
            >
              · · ·
            </span>
            <p className="text-on-ink-soft m-0 text-sm leading-[1.45] text-pretty">
              {empty}
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-px">
            {logs.map((log, i) => {
              const active = hot === i;
              const fresh = i === 0;
              return (
                <li
                  key={log.label}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot((v) => (v === i ? -1 : v))}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="size-[5px] flex-none rounded-full transition-colors"
                    style={{
                      background: fresh
                        ? "var(--color-on-ink-mark)"
                        : active
                          ? "var(--color-on-ink)"
                          : "var(--color-on-ink-muted)",
                    }}
                  />
                  <span
                    className="flex flex-1 items-baseline gap-2 transition-transform"
                    style={{ transform: active ? "translateX(3px)" : "none" }}
                  >
                    <span className="text-on-ink-muted font-mono text-[10px] tracking-[.12em] uppercase">
                      {log.kind}
                    </span>
                    <span className="text-on-ink relative inline-block pb-1.5 text-sm leading-[1.35]">
                      {log.label}
                      <BrushUnderline
                        active={active || fresh}
                        color={
                          !active && fresh
                            ? "var(--color-olive)"
                            : "var(--color-on-ink)"
                        }
                      />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <div className="pt-1">
          <BracketLink
            href={viewAllHref}
            label={viewAll}
            labelMark={viewAllMark}
            markScale={0.85}
            armWidth={16}
            armHeight={26}
            shift={6}
            cursorLabel={viewAllCursorLabel}
          />
        </div>
      </div>
    </section>
  );
}
