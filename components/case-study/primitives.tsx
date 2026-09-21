import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Statement } from "@/components/ink/statement";
import { Seal } from "@/components/ink/seal";
import { BrushRule } from "@/components/ink/brush-rule";
import {
  PAPER_SHADOW,
  TAG_SEPARATOR,
} from "@/lib/constants";
import { Reveal } from "@/components/case-study/reveal";
import type { Insight, LeadInBlock } from "@/lib/case-study-template";

/** The soft rule that parts one row from the next inside a plate. */
export function Hairline() {
  return (
    <span aria-hidden="true" className="text-taupe block leading-none">
      <BrushRule weight="hairline" />
    </span>
  );
}

/** A torn sheet laid on the canvas — the same stock and lift as a work card. */
export function Plate({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-sheet flex flex-col gap-4 px-6 py-7 md:px-8",
        className,
      )}
      style={{ filter: `url(#tornPlate) ${PAPER_SHADOW}` }}
    >
      {children}
    </div>
  );
}

/**
 * A card heading: the plain noun in ink, the thing it names written beside it
 * in red brush, the way the form labels and the tag rows are marked.
 */
export function BlockTitle({
  label,
  name,
  /** h2 when the plate is itself a section in the contents rail, h3 when it sits inside one. */
  as: Tag = "h3",
}: {
  label: string;
  name?: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
      <span className="text-ink font-serif text-[23px] leading-[1.25] font-normal">
        {label}
      </span>
      {name && (
        <span className="text-seal font-brush text-[26px] leading-none [filter:url(#brktRoughSmall)]">
          {name}
        </span>
      )}
    </Tag>
  );
}

export const SUB_HEADING =
  "text-ink font-serif m-0 max-w-[24ch] text-[28px] leading-[1.2] font-light tracking-[-.015em] text-pretty md:text-[34px]";

/** For a statement that carries its section alone, with no prose beside it. */
export const STATEMENT_HEADING =
  "text-ink font-serif m-0 text-[32px] leading-[1.18] font-light tracking-[-.015em] text-pretty md:text-[40px]";

/** A note that runs the whole measure: quieter than a statement, and wider. */
export const NOTE_HEADING =
  "text-ink font-serif m-0 text-[24px] leading-[1.35] font-light tracking-[-.01em] text-pretty md:text-[28px]";

const HEADING_SIZES = {
  section: SUB_HEADING,
  statement: STATEMENT_HEADING,
  note: NOTE_HEADING,
} as const;

/**
 * A statement heading drops back to taupe so the marked fragments carry the
 * sentence, written over it in red brush. The mark is sized in em so it keeps
 * its weight against the line whichever size the heading is set at.
 */
export function StatementHeading({
  text,
  emphasis,
  as: Tag = "h2",
  size = "section",
}: {
  text: string;
  emphasis?: string[];
  as?: "h2" | "h3";
  size?: keyof typeof HEADING_SIZES;
}) {
  return (
    <Tag className={cn(HEADING_SIZES[size], emphasis && "text-taupe-deep")}>
      <Statement
        text={text}
        highlight={emphasis}
        markClassName="text-seal font-brush text-[1.2em] [font-size-adjust:none] [filter:url(#brktRoughText)]"
      />
    </Tag>
  );
}

export const BODY = "text-ink m-0 text-base leading-[1.7] text-pretty";

/**
 * Sets a statement against the reading that backs it — claim on the left,
 * prose on the right. The two fold into one column before the measure gets
 * tight. Used on its own where a section carries several of these.
 */
export function SplitRow({
  heading,
  emphasis,
  as,
  children,
}: {
  heading: string;
  emphasis?: string[];
  as?: "h2" | "h3";
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-x-14 gap-y-7 lg:grid-cols-2">
      <StatementHeading text={heading} emphasis={emphasis} as={as} />
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

/** One split row under its own label, with anything full width beneath it. */
export function SplitSection({
  label,
  heading,
  emphasis,
  children,
  below,
}: {
  label: string;
  heading: string;
  emphasis?: string[];
  children: ReactNode;
  below?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-7">
      <SectionHeading label={label} weight="medium" brush />
      <SplitRow heading={heading} emphasis={emphasis}>
        {children}
      </SplitRow>
      {below}
    </section>
  );
}

export function LeadInBlocks({ items }: { items: LeadInBlock[] }) {
  return (
    <div className="flex max-w-[62ch] flex-col gap-5">
      {items.map((item) => (
        <Reveal key={item.lead}>
          <p className={BODY}>
            <span className="text-ink font-bold">{item.lead}</span>
            {" — "}
            {item.body}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

/** Label-and-value rows, each value set above its label, parted by hairlines. */
export function DetailList({
  rows,
}: {
  rows: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="m-0 flex flex-col gap-4">
      {rows.map((row, i) => (
        <Fragment key={row.label}>
          {i > 0 && <Hairline />}
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-seal font-brush text-[18px] leading-none [filter:url(#brktRoughSmall)]">
              {row.label}
            </dt>
            <dd className="text-ink font-serif m-0 text-[19px] leading-[1.35] font-light text-pretty">
              {row.value}
            </dd>
          </div>
        </Fragment>
      ))}
    </dl>
  );
}

/** A run of short items parted by the same star the card tags use. */
export function Separated({ items }: { items: string[] }) {
  return items.map((item, i) => (
    <Fragment key={item}>
      {i > 0 && (
        <>
          {" "}
          <span aria-hidden="true" className={TAG_SEPARATOR.className}>
            {TAG_SEPARATOR.mark}
          </span>{" "}
        </>
      )}
      {item}
    </Fragment>
  ));
}

/** Named passages stacked inside one plate, parted by hairlines. */
export function TitledBlocks({
  blocks,
}: {
  blocks: { label: string; name?: string; body: string }[];
}) {
  return (
    <>
      {blocks.map((block, i) => (
        <Fragment key={block.label}>
          {i > 0 && <Hairline />}
          <div className="flex flex-col gap-2.5">
            <BlockTitle label={block.label} name={block.name} />
            <p className={BODY}>{block.body}</p>
          </div>
        </Fragment>
      ))}
    </>
  );
}

const COLUMNS = ["sm:grid-cols-1", "sm:grid-cols-2", "sm:grid-cols-3"];

/**
 * Short points laid side by side, each under a wax seal. The run takes as
 * many columns as it has points, up to three, so two never leave a gap.
 */
export function MarkedColumns({
  items,
}: {
  items: { mark?: string; lead: string; body: string }[];
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-9 sm:gap-8",
        COLUMNS[Math.min(items.length, COLUMNS.length) - 1],
      )}
    >
      {items.map((item) => (
        <Reveal
          key={item.lead}
          className="flex flex-col gap-4"
        >
          {item.mark && <Seal size={26} rotate={-5} label={item.mark} />}
          <p className={BODY}>
            <span className="text-ink font-bold">{item.lead}</span>
            {": "}
            {item.body}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

/** Lead-ins laid side by side beneath a statement, each name set above its reading. */
export function LeadInColumns({ items }: { items: Insight[] }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-8 sm:gap-10",
        COLUMNS[Math.min(items.length, COLUMNS.length) - 1],
      )}
    >
      {items.map((item) => (
        <Reveal
          key={item.lead}
          className="flex flex-col gap-1.5"
        >
          <p className="text-ink m-0 text-base leading-[1.5] font-bold text-pretty">
            {item.lead}
          </p>
          {[item.body].flat().map((paragraph) => (
            <p key={paragraph} className={BODY}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      ))}
    </div>
  );
}
