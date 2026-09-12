"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { Seal } from "@/components/ink/seal";
import { Statement } from "@/components/ink/statement";
import {
  CARD_HOVER,
  CARD_TILTS,
  CUSTOM_CURSOR,
  PAPER_SHADOW,
  TAG_SEPARATOR,
} from "@/lib/constants";
import type { CaseStudy } from "@/lib/case-studies";
import { VISITED_WORK_LABEL_FN } from "@/lib/cursor-labels";

export function CaseCard({
  caseStudy,
  imageLabel,
  index,
  cursorLabels,
  allSlugs,
}: {
  caseStudy: CaseStudy;
  imageLabel: string;
  index: number;
  /** First visit, already read, all read, from the second hover, and after looking at two cards without picking. */
  cursorLabels: {
    base: string;
    returning: string;
    allSeen: string;
    alt: string;
    pickOne: string;
  };
  /** Every case study slug, so the card can tell when all of them have been read. */
  allSlugs: readonly string[];
}) {
  const [hot, setHot] = useState(false);
  const tilt = CARD_TILTS[index % CARD_TILTS.length];

  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      data-cursor-label={cursorLabels.base}
      data-cursor-label-fn={VISITED_WORK_LABEL_FN}
      data-cursor-label-return={cursorLabels.returning}
      data-cursor-label-alt={cursorLabels.alt}
      data-cursor-slug={caseStudy.slug}
      data-cursor-slugs={JSON.stringify(allSlugs)}
      data-cursor-label-all-seen={cursorLabels.allSeen}
      data-cursor-egg={CUSTOM_CURSOR.eggs.caseStudy}
      data-cursor-label-egg={cursorLabels.pickOne}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      className="bg-paper flex flex-col"
      style={{
        filter: `url(#tornPlate) ${hot ? CARD_HOVER.shadow : PAPER_SHADOW}`,
        rotate: `${hot ? tilt * CARD_HOVER.settle : tilt}deg`,
        translate: hot ? CARD_HOVER.rise : "0 0",
        scale: hot ? CARD_HOVER.scale : "1",
        transition: CARD_HOVER.transition,
      }}
    >
      <div
        className="bg-slot relative flex aspect-3/2 items-center justify-center overflow-hidden"
        style={{
          backgroundImage: caseStudy.cover
            ? undefined
            : "repeating-linear-gradient(135deg, rgba(28,25,23,.07) 0 1px, transparent 1px 9px)",
        }}
      >
        {caseStudy.cover ? (
          <Image
            src={caseStudy.cover}
            alt={caseStudy.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority={index === 0}
          />
        ) : (
          <span className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
            {imageLabel}
          </span>
        )}
        {caseStudy.viewed && (
          <span className="absolute top-3.5 right-3.5">
            <Seal size={11} rotate={-7} />
          </span>
        )}
      </div>
      <div className="flex flex-col gap-[13px] px-7 pt-7 pb-8">
        <span
          className="font-serif relative inline-block pb-2 text-[23px] leading-[1.35] text-pretty transition-transform"
          style={{ transform: hot ? "translateX(4px)" : "none" }}
        >
          <Statement
            text={caseStudy.oneLiner}
            highlight={caseStudy.highlight}
          />
          <BrushUnderline active={hot} color="var(--color-seal)" />
        </span>
        <div
          className="text-seal font-brush -mt-0.5 flex flex-wrap items-baseline gap-1.5 text-[18px] leading-none"
          style={{ filter: "url(#brktRoughSmall)" }}
        >
          {caseStudy.tags.map((tag, i) => (
            <span key={tag} className="inline-flex items-baseline gap-1.5">
              {i > 0 && (
                <span aria-hidden="true" className={TAG_SEPARATOR.className}>
                  {TAG_SEPARATOR.mark}
                </span>
              )}
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
