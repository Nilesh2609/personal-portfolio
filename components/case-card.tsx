"use client";

import { useState } from "react";
import Link from "next/link";
import { BrushUnderline } from "@/components/ink/brush-underline";
import { Seal } from "@/components/ink/seal";
import { SealStamp } from "@/components/ink/seal-stamp";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseCard({
  caseStudy,
  imageLabel,
}: {
  caseStudy: CaseStudy;
  imageLabel: string;
}) {
  const [hot, setHot] = useState(false);

  return (
    <Link
      href={`/work/${caseStudy.slug}`}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      className="bg-paper-deep flex flex-col"
    >
      <div
        className="bg-slot relative flex aspect-3/2 items-center justify-center"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(28,25,23,.07) 0 1px, transparent 1px 9px)",
        }}
      >
        <span className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
          {imageLabel}
        </span>
        {caseStudy.viewed && (
          <span className="absolute top-3.5 right-3.5">
            <Seal size={11} rotate={-7} />
          </span>
        )}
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
          <span className="flex flex-none items-center gap-3">
            <SealStamp label={caseStudy.meta} />
            <span
              aria-hidden="true"
              className="text-taupe-text font-mono text-[13px] transition-transform"
              style={{ transform: hot ? "translate(3px, -3px)" : "none" }}
            >
              ↗
            </span>
          </span>
        </div>
        <span className="text-ink-soft text-[15px] leading-[1.6] text-pretty">
          {caseStudy.oneLiner}
        </span>
        <div
          className="text-taupe-text font-brush -mt-0.5 flex flex-wrap items-center gap-2.5 text-[15px] leading-none"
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
