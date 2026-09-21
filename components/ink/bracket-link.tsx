"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { EXTERNAL_HREF } from "@/lib/constants";
import { BrushHeading } from "@/components/ink/brush-heading";
import type { BrushText } from "@/lib/i18n";

const ARM =
  "M25 1 C 11.4 4.6, 1.2 16, 1.2 30 C 1.2 44, 11.4 55.4, 25 59 L 22.6 54.2 C 11.6 50, 8.4 41.4, 8.4 30 C 8.4 18.6, 11.6 10, 22.6 5.8 Z";

function Arm({
  hot,
  flip,
  width,
  height,
  shift,
}: {
  hot: boolean;
  flip: boolean;
  width: number;
  height: number;
  shift: number;
}) {
  const base = flip ? "scaleX(-1)" : "none";
  const moved = flip
    ? `translateX(${shift}px) scaleX(-1)`
    : `translateX(${-shift}px)`;
  return (
    <svg
      viewBox="0 0 26 60"
      aria-hidden="true"
      style={{
        display: "block",
        width: `calc(${width}px * var(--bl-scale, 1))`,
        height: `calc(${height}px * var(--bl-scale, 1))`,
        flex: "none",
        overflow: "visible",
        transform: hot ? moved : base,
        transition: "transform 240ms cubic-bezier(.22,.68,.14,1)",
      }}
    >
      <path
        filter={hot ? "url(#ibEdgeWorn)" : "url(#ibEdge)"}
        fill="var(--ink-mark, var(--color-seal))"
        d={ARM}
      />
    </svg>
  );
}

type MarkProps = {
  hot: boolean;
  label: string;
  labelMark?: BrushText;
  markScale?: number;
  labelClassName?: string;
  armWidth?: number;
  armHeight?: number;
  shift?: number;
};

/**
 * The brackets and their label, without the interaction — for surfaces where
 * a parent already carries the link and a nested anchor would be invalid.
 * `hot` then comes from whatever the reader is actually hovering.
 */
export function BracketMark({
  hot,
  label,
  labelMark,
  markScale = 1,
  labelClassName = "text-[14px] leading-[1.2]",
  armWidth = 17,
  armHeight = 28,
  shift = 5,
}: MarkProps) {
  return (
    <>
      <Arm
        hot={hot}
        flip={false}
        width={armWidth}
        height={armHeight}
        shift={shift}
      />
      {labelMark ? (
        <BrushHeading
          text={label}
          width={
            typeof labelMark.width === "number"
              ? `calc(${labelMark.width * markScale}px * var(--bl-scale, 1) * var(--brush-scale, 1))`
              : labelMark.width
          }
          viewBoxWidth={labelMark.viewBoxWidth}
          viewBoxY={12}
          viewBoxHeight={40}
          strokeWidth={0}
          className="inline-block min-w-0 overflow-visible leading-none"
        />
      ) : (
        <span className={labelClassName}>{label}</span>
      )}
      <Arm
        hot={hot}
        flip={true}
        width={armWidth}
        height={armHeight}
        shift={shift}
      />
    </>
  );
}

export function BracketLink({
  href,
  onClick,
  label,
  labelMark,
  markScale = 1,
  labelClassName = "text-[14px] leading-[1.2]",
  armWidth = 17,
  armHeight = 28,
  shift = 5,
  gap = "gap-2",
  disabled = false,
  cursorLabel,
  cursorEgg,
}: {
  href?: string;
  onClick?: () => void;
  label: string;
  labelMark?: BrushText;
  markScale?: number;
  labelClassName?: string;
  armWidth?: number;
  armHeight?: number;
  shift?: number;
  gap?: string;
  disabled?: boolean;
  /** The label that trails the cursor while it is over this link. */
  cursorLabel?: string;
  /** A hover-count easter egg: which kind, and what it says. */
  cursorEgg?: { kind: string; label: string };
}) {
  const [hot, setHot] = useState(false);
  const shared = {
    onMouseEnter: () => !disabled && setHot(true),
    onMouseLeave: () => setHot(false),
    onFocus: () => !disabled && setHot(true),
    onBlur: () => setHot(false),
    className: cn(
      "inline-flex items-center py-1 text-[color:var(--ink-mark,var(--color-seal))] whitespace-nowrap",
      gap,
      disabled && "pointer-events-none opacity-40",
    ),
  };
  const inner = (
    <BracketMark
      hot={hot}
      label={label}
      labelMark={labelMark}
      markScale={markScale}
      labelClassName={labelClassName}
      armWidth={armWidth}
      armHeight={armHeight}
      shift={shift}
    />
  );
  const external = href !== undefined && EXTERNAL_HREF.test(href);
  // A disabled link has no disabled attribute to lean on, so it stops being a link.
  if (href && disabled) return <span {...shared}>{inner}</span>;
  return href ? (
    <Link
      href={href}
      data-cursor-label={cursorLabel}
      data-cursor-egg={cursorEgg?.kind}
      data-cursor-label-egg={cursorEgg?.label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...shared}
    >
      {inner}
    </Link>
  ) : (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-cursor-label={cursorLabel}
      data-cursor-egg={cursorEgg?.kind}
      data-cursor-label-egg={cursorEgg?.label}
      {...shared}
    >
      {inner}
    </button>
  );
}
