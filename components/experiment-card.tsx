"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { Statement } from "@/components/ink/statement";
import {
  CARD_HOVER,
  CARD_TILTS,
  PAPER_SHADOW,
  TAG_SEPARATOR,
} from "@/lib/constants";
import type { Experiment } from "@/lib/experiments";

export function ExperimentCard({
  experiment,
  imageLabel,
  index,
  href,
  cursorLabel,
}: {
  experiment: Experiment;
  imageLabel: string;
  index: number;
  href: string;
  cursorLabel: string;
}) {
  const [hot, setHot] = useState(false);
  const tilt = CARD_TILTS[index % CARD_TILTS.length];

  return (
    <Link
      href={href}
      data-cursor-label={cursorLabel}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      className="bg-sheet flex flex-col"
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
          backgroundImage: experiment.cover
            ? undefined
            : "repeating-linear-gradient(135deg, rgba(28,25,23,.07) 0 1px, transparent 1px 9px)",
        }}
      >
        {experiment.cover ? (
          <Image
            src={experiment.cover}
            alt={experiment.title}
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
      </div>
      <div className="flex flex-col gap-[13px] px-7 pt-7 pb-8">
        <span
          className="font-serif relative inline-block pb-2 text-[23px] leading-[1.35] text-pretty transition-transform"
          style={{ transform: hot ? "translateX(4px)" : "none" }}
        >
          <Statement
            text={experiment.caption}
            highlight={experiment.highlight}
          />
          <BrushUnderline active={hot} color="var(--color-seal)" />
        </span>
        <div
          className="text-seal font-brush -mt-0.5 flex flex-wrap items-baseline gap-1.5 text-[18px] leading-none"
          style={{ filter: "url(#brktRoughSmall)" }}
        >
          {experiment.tags.map((tag, i) => (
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
