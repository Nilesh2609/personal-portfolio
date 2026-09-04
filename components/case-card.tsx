"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { Seal } from "@/components/ink/seal";
import { SealStamp } from "@/components/ink/seal-stamp";
import { CARD_TILTS, PAPER_SHADOW } from "@/lib/constants";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseCard({
  caseStudy,
  imageLabel,
  index,
}: {
  caseStudy: CaseStudy;
  imageLabel: string;
  index: number;
}) {
  const [hot, setHot] = useState(false);

  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      className="bg-paper flex flex-col"
      style={{
        filter: `url(#tornPlate) ${PAPER_SHADOW}`,
        rotate: `${CARD_TILTS[index % CARD_TILTS.length]}deg`,
      }}
    >
      <div className="px-7 pt-7">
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
      </div>
      <div className="flex flex-col gap-[11px] px-7 pt-7 pb-8">
        <div className="flex items-center justify-between gap-4">
          <span
            className="font-serif relative inline-block pb-1.5 text-2xl leading-[1.2] transition-transform"
            style={{ transform: hot ? "translateX(4px)" : "none" }}
          >
            {caseStudy.title}
            <BrushUnderline active={hot} color="var(--color-seal)" />
          </span>
          <span className="mb-1.5 flex-none">
            <SealStamp label={caseStudy.meta} />
          </span>
        </div>
        <span className="text-ink-soft text-[15px] leading-[1.6] text-pretty">
          {caseStudy.oneLiner}
        </span>
        <div
          className="text-seal font-brush -mt-0.5 flex flex-wrap items-center gap-2.5 text-[18px] leading-none"
          style={{ filter: "url(#brktRoughSmall)" }}
        >
          {caseStudy.tags.map((tag, i) => (
            <span key={tag} className="inline-flex items-center gap-2.5">
              {i > 0 && <span aria-hidden="true">∙</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
