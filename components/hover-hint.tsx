"use client";

import { useEffect, useRef, useState } from "react";
import { TornEdge } from "@/components/ink/torn-edge";
import { PAPER_SHADOW } from "@/lib/constants";

const OFFSET_X = 18;
const OFFSET_Y = 20;
const STRIP_W = 220;
const STRIP_H = 46;

/** A torn paper strip that trails the pointer over anything carrying data-hint. */
export function HoverHint() {
  const [label, setLabel] = useState<string | null>(null);
  const strip = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    function move(event: PointerEvent) {
      const target = (event.target as Element | null)?.closest?.("[data-hint]");
      const next = target?.getAttribute("data-hint") ?? null;
      setLabel((prev) => (prev === next ? prev : next));

      const node = strip.current;
      if (!node || !next) return;
      const flipX = event.clientX + STRIP_W > window.innerWidth;
      const flipY = event.clientY + STRIP_H > window.innerHeight;
      node.style.transform =
        `translate3d(${event.clientX + (flipX ? -OFFSET_X : OFFSET_X)}px, ` +
        `${event.clientY + (flipY ? -OFFSET_Y : OFFSET_Y)}px, 0) ` +
        `translate(${flipX ? "-100%" : "0"}, ${flipY ? "-100%" : "0"}) ` +
        `rotate(-1.4deg)`;
    }

    const clear = () => setLabel(null);

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerdown", clear);
    document.addEventListener("scroll", clear, true);
    window.addEventListener("blur", clear);

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", clear);
      document.removeEventListener("scroll", clear, true);
      window.removeEventListener("blur", clear);
    };
  }, []);

  return (
    <span
      ref={strip}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 block whitespace-nowrap"
      style={{
        filter: PAPER_SHADOW,
        opacity: label ? 1 : 0,
        visibility: label ? "visible" : "hidden",
        transition: "opacity 130ms ease-out",
      }}
    >
      <span className="bg-paper relative block px-3 py-1.5">
        <TornEdge
          fill="var(--color-paper)"
          filter="sheetEdgeSmall"
          brush
          brushWidth={2}
        />
        <span className="text-ink-soft relative block font-mono text-[11px] tracking-[.08em]">
          {label}
        </span>
      </span>
    </span>
  );
}
