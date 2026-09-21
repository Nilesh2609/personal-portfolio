"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import { CARD_TILTS, PAPER_SHADOW } from "@/lib/constants";
import { BrushHeading } from "@/components/ink/brush-heading";
import { BrushUnderline } from "@/components/ink/brush-underline";
import type { Favourite } from "@/lib/favourites";
import type { BrushText } from "@/lib/i18n";

export function Favourites({
  heading,
  ariaLabel,
  categories,
  groups,
  imageLabel,
  tabCursorLabels,
  itemCursorLabels,
}: {
  heading: BrushText;
  ariaLabel: string;
  categories: string[];
  groups: Favourite[][];
  imageLabel: string;
  tabCursorLabels: string[];
  /** Per tab, for items without a cursorLabel of their own. */
  itemCursorLabels: string[];
}) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  /** Arrow keys move between tabs and select as they go, the usual tab behaviour. */
  function onTabKey(event: React.KeyboardEvent, index: number) {
    const last = categories.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }
  const [hot, setHot] = useState(-1);
  const [plate, setPlate] = useState(-1);

  return (
    <section className="flex flex-col gap-[34px]">
      <div className="flex flex-col items-center gap-[22px]">
        <BrushHeading
          text={heading.text}
          width={heading.width}
          viewBoxWidth={heading.viewBoxWidth}
        />
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="flex w-full flex-wrap justify-center gap-x-7 gap-y-[14px] md:gap-y-7"
        >
          {categories.map((label, i) => {
            const sel = selected === i;
            const warm = hot === i;
            return (
              <Fragment key={label}>
                {i === categories.length - 2 && (
                  <span aria-hidden className="basis-full md:hidden" />
                )}
                <button
                  type="button"
                  role="tab"
                  id={`favourites-tab-${i}`}
                  aria-selected={sel}
                  aria-controls="favourites-panel"
                  tabIndex={sel ? 0 : -1}
                  ref={(node) => {
                    tabs.current[i] = node;
                  }}
                  onKeyDown={(event) => onTabKey(event, i)}
                  data-cursor-label={tabCursorLabels[i]}
                  onClick={() => setSelected(i)}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot((v) => (v === i ? -1 : v))}
                  className="relative -mb-px px-px pb-3 text-sm tracking-[.02em] transition-colors"
                  style={{
                    fontWeight: sel ? 600 : 400,
                    color: sel
                      ? "var(--color-ink)"
                      : warm
                        ? "var(--color-ink-soft)"
                        : "var(--color-taupe-text)",
                  }}
                >
                  {label}
                  <BrushUnderline
                    active={sel || warm}
                    color={sel ? "var(--color-seal)" : "var(--color-ink)"}
                  />
                </button>
              </Fragment>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id="favourites-panel"
        aria-labelledby={`favourites-tab-${selected}`}
        tabIndex={0}
        className="grid grid-cols-2 gap-[26px] md:grid-cols-4"
      >
        {groups[selected].map((fav, i) => (
          <div
            key={fav.title}
            data-cursor-label={fav.cursorLabel ?? itemCursorLabels[selected]}
            onMouseEnter={() => setPlate(i)}
            onMouseLeave={() => setPlate((v) => (v === i ? -1 : v))}
            className="flex flex-col gap-3.5"
          >
            <div
              className="bg-sheet p-2 pb-7 sm:p-2.5 sm:pb-8"
              style={{
                filter: `url(#tornPlate) ${PAPER_SHADOW}`,
                rotate: `${CARD_TILTS[i % CARD_TILTS.length]}deg`,
              }}
            >
              <div
                className="relative flex aspect-square items-center justify-center overflow-hidden transition-colors"
                style={{
                  backgroundColor:
                    fav.mat ??
                    (plate === i ? "var(--color-slot)" : "var(--color-plate)"),
                  backgroundImage: fav.image
                    ? undefined
                    : "repeating-linear-gradient(135deg, rgba(28,25,23,.06) 0 1px, transparent 1px 9px)",
                }}
              >
                {fav.image ? (
                  <Image
                    src={fav.image}
                    alt={fav.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={fav.contain ? "object-contain" : "object-cover"}
                  />
                ) : (
                  <span className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
                    {imageLabel}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-[5px]">
              <span className="text-ink text-[15px] font-semibold tracking-[.01em]">
                {fav.title}
              </span>
              <span className="text-seal font-brush text-[20px] leading-[1.2] text-pretty [filter:url(#brktRoughSmall)]">
                {fav.caption}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
