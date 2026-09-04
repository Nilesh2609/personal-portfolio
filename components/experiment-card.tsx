"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { CARD_TILTS, PAPER_SHADOW } from "@/lib/constants";
import type { Experiment } from "@/lib/experiments";

export function ExperimentCard({
  experiment,
  imageLabel,
  index,
}: {
  experiment: Experiment;
  imageLabel: string;
  index: number;
}) {
  const [hot, setHot] = useState(false);

  return (
    <div
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      className="bg-paper flex flex-col"
      style={{
        filter: `url(#tornPlate) ${PAPER_SHADOW}`,
        rotate: `${CARD_TILTS[index % CARD_TILTS.length]}deg`,
      }}
    >
      <div
        className={cn(
          "bg-slot relative flex aspect-3/2 items-center justify-center overflow-hidden",
          experiment.contain && "p-4 sm:p-5",
        )}
        style={{
          backgroundImage: experiment.cover
            ? undefined
            : "repeating-linear-gradient(135deg, rgba(28,25,23,.07) 0 1px, transparent 1px 9px)",
        }}
      >
        {experiment.cover ? (
          <div className="relative h-full w-full">
            <Image
              src={experiment.cover}
              alt={experiment.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={experiment.contain ? "object-contain" : "object-cover"}
            />
          </div>
        ) : (
          <span className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
            {imageLabel}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-[11px] px-7 pt-7 pb-8">
        <span
          className="font-serif relative inline-block self-start pb-1.5 text-2xl leading-[1.2] transition-transform"
          style={{ transform: hot ? "translateX(4px)" : "none" }}
        >
          {experiment.title}
          <BrushUnderline active={hot} color="var(--color-seal)" />
        </span>
        <span className="text-ink-soft text-[15px] leading-[1.6] text-pretty">
          {experiment.caption}
        </span>
        <div
          className="text-seal font-brush -mt-0.5 flex flex-wrap items-center gap-2.5 text-[18px] leading-none"
          style={{ filter: "url(#brktRoughSmall)" }}
        >
          {experiment.tags.map((tag, i) => (
            <span key={tag} className="inline-flex items-center gap-2.5">
              {i > 0 && <span aria-hidden="true">∙</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
