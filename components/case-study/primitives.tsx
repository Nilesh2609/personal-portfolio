import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Statement } from "@/components/ink/statement";
import { TornEdge } from "@/components/ink/torn-edge";
import { REVEAL_STAGGER_MS } from "@/lib/constants";
import { Reveal } from "@/components/case-study/reveal";
import type { LeadInBlock } from "@/lib/case-study-template";

export const SUB_HEADING =
  "text-ink font-serif m-0 max-w-[24ch] text-[28px] leading-[1.2] font-light tracking-[-.015em] text-pretty md:text-[34px]";

/**
 * A statement heading drops back to taupe so the marked fragments carry the
 * sentence in ink — the accent here is weight and darkness, not seal red,
 * which display type at this size would spend far too much of.
 */
export function StatementHeading({
  text,
  emphasis,
  as: Tag = "h2",
}: {
  text: string;
  emphasis?: string[];
  as?: "h2" | "h3";
}) {
  return (
    <Tag className={cn(SUB_HEADING, emphasis && "text-taupe-deep")}>
      <Statement
        text={text}
        highlight={emphasis}
        markClassName="text-ink font-normal"
      />
    </Tag>
  );
}

export const BODY = "text-ink-soft m-0 text-base leading-[1.7] text-pretty";

export function SectionShell({
  label,
  heading,
  emphasis,
  className,
  children,
}: {
  label: string;
  heading?: string;
  emphasis?: string[];
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("flex flex-col gap-6", className)}>
      <SectionHeading label={label} weight="medium" />
      {heading && <StatementHeading text={heading} emphasis={emphasis} />}
      {children}
    </section>
  );
}

/** A metadata chip: the same torn paper stock as the plates, cut small. */
export function Chip({ label }: { label: string }) {
  return (
    <span className="relative inline-block px-3 py-1.5 leading-none">
      <TornEdge
        fill="var(--color-plate)"
        stroke="var(--color-taupe)"
        strokeOpacity={0.5}
        filter="sheetEdgeSmall"
      />
      <span className="text-taupe-deep relative font-mono text-[10px] tracking-[.12em] uppercase">
        {label}
      </span>
    </span>
  );
}

export function LeadInBlocks({
  items,
  numbered = false,
}: {
  items: LeadInBlock[];
  numbered?: boolean;
}) {
  return (
    <div className="flex max-w-[62ch] flex-col gap-5">
      {items.map((item, i) => (
        <Reveal
          key={item.lead}
          delay={i * REVEAL_STAGGER_MS}
          className="flex gap-3.5"
        >
          {numbered && (
            <span className="text-seal pt-1 font-mono text-[11px] tracking-[.14em]">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <p className={BODY}>
            <span className="text-ink font-medium">{item.lead}</span>
            {" — "}
            {item.body}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
