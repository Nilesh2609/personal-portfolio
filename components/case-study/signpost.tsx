"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { BracketMark } from "@/components/ink/bracket-link";
import { TornEdge } from "@/components/ink/torn-edge";
import { PAPER_SHADOW } from "@/lib/constants";

/**
 * A black sheet pointing the reader on to somewhere else in the portfolio.
 * The heading stays outside it, on paper, so the sheet carries only the offer.
 *
 * The whole sheet is the link, the way the work cards are, so the brackets
 * are drawn rather than linked — an anchor inside an anchor is invalid, and
 * it would hand a screen reader two links to the same place.
 */
export function Signpost({
  label,
  href,
  title,
  body,
  cursorLabel,
}: {
  label: string;
  href: string;
  title: string;
  body: string;
  /** Hover label for the whole sheet; the same wherever it points. */
  cursorLabel: string;
}) {
  const [hot, setHot] = useState(false);

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading label={label} weight="medium" brush />
      <Link
        href={href}
        data-cursor-label={cursorLabel}
        onMouseEnter={() => setHot(true)}
        onMouseLeave={() => setHot(false)}
        onFocus={() => setHot(true)}
        onBlur={() => setHot(false)}
        className="focus-visible:outline-paper relative flex flex-col px-6 py-7 md:px-9 md:py-8"
        style={{ filter: PAPER_SHADOW }}
      >
        <TornEdge fill="var(--color-ink)" brush tip />
        <span className="relative flex max-w-[62ch] flex-col gap-2">
          <span className="[--ink-mark:var(--color-on-ink-mark)] -ml-1 inline-flex items-center gap-2 self-start py-1 text-[color:var(--ink-mark)]">
            <BracketMark
              hot={hot}
              label={title}
              labelClassName="font-serif text-[23px] leading-[1.2]"
            />
          </span>
          <span className="text-on-ink-soft text-base leading-[1.7] text-pretty">
            {body}
          </span>
        </span>
      </Link>
    </section>
  );
}
