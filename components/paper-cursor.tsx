"use client";

import { useEffect, useRef } from "react";

const SIZE = 30;
/** Degrees of roll per pixel travelled, so it tumbles rather than slides. */
const ROLL = 0.7;

/** Keeps the caret where people expect it. */
const TEXT_FIELDS = "input, textarea, select, [contenteditable]";

export function PaperCursor() {
  const ball = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || still.matches) return;

    const root = document.documentElement;
    root.dataset.paperCursor = "on";

    let last: number | null = null;
    let spin = 0;
    let pressed = false;

    function draw(x: number, y: number) {
      const node = ball.current;
      if (!node) return;
      node.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) ` +
        `rotate(${spin}deg) scale(${pressed ? 0.82 : 1})`;
    }

    function move(event: PointerEvent) {
      const node = ball.current;
      if (!node) return;
      const overText = (event.target as Element | null)?.closest?.(TEXT_FIELDS);
      node.style.opacity = overText ? "0" : "1";
      root.dataset.paperCursor = overText ? "text" : "on";

      if (last !== null) spin += (event.clientX - last) * ROLL;
      last = event.clientX;
      draw(event.clientX, event.clientY);
    }

    const press = (down: boolean) => (event: PointerEvent) => {
      pressed = down;
      draw(event.clientX, event.clientY);
    };
    const onDown = press(true);
    const onUp = press(false);
    const hide = () => {
      if (ball.current) ball.current.style.opacity = "0";
    };

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      delete root.dataset.paperCursor;
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <svg
      ref={ball}
      aria-hidden="true"
      width={SIZE}
      height={SIZE}
      viewBox="0 0 30 30"
      className="pointer-events-none fixed top-0 left-0 z-[60] block"
      style={{ opacity: 0, transition: "opacity 120ms ease-out" }}
    >
      <g filter="url(#frayFine)">
        <path
          d="M15 2.4 L22.6 5 L27.2 11.4 L26.2 19.8 L20.4 26.4 L12.6 27.6 L5.4 23.6 L2.6 16.2 L4.6 8.4 Z"
          fill="var(--color-paper)"
          stroke="var(--color-ink-soft)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <g fill="rgba(28,25,23,.10)">
          <path d="M15 2.4 L18.4 12.8 L9.2 14.6 L4.6 8.4 Z" />
          <path d="M26.2 19.8 L20.4 26.4 L17.8 18.6 Z" />
          <path d="M2.6 16.2 L9.2 14.6 L11.4 22.8 L5.4 23.6 Z" />
        </g>
        <g
          stroke="var(--color-ink-soft)"
          strokeOpacity=".45"
          strokeWidth=".9"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M15 2.4 L18.4 12.8 L27.2 11.4" />
          <path d="M18.4 12.8 L17.8 18.6 L20.4 26.4" />
          <path d="M18.4 12.8 L9.2 14.6 L11.4 22.8 L17.8 18.6" />
          <path d="M9.2 14.6 L2.6 16.2" />
          <path d="M11.4 22.8 L12.6 27.6" />
        </g>
      </g>
    </svg>
  );
}
