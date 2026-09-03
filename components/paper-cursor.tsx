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
      style={{
        opacity: 0,
        transition: "opacity 120ms ease-out",
        filter: "drop-shadow(1px 2px 2px rgba(28,25,23,.28))",
      }}
    >
      <defs>
        <radialGradient id="pcOcclusion" cx="34%" cy="30%" r="78%">
          <stop offset="55%" stopColor="rgba(28,25,23,0)" />
          <stop offset="100%" stopColor="rgba(28,25,23,.30)" />
        </radialGradient>
      </defs>
      <g filter="url(#frayFine)">
        <g>
          <path d="M15 2.4 L23.2 5.6 L19.8 12.6 L13.4 10.2 Z" fill="#fdfbf7" />
          <path d="M15 2.4 L13.4 10.2 L4.8 8.2 Z" fill="#f7f2e9" />
          <path d="M4.8 8.2 L13.4 10.2 L9.6 16.4 L2.6 15.8 Z" fill="#efe8da" />
          <path d="M23.2 5.6 L27.4 12.4 L19.8 12.6 Z" fill="#f2ecdf" />
          <path d="M27.4 12.4 L26.4 20.2 L21.4 21.2 L19.8 12.6 Z" fill="#ddd2be" />
          <path d="M13.4 10.2 L19.8 12.6 L16.2 18.4 L9.6 16.4 Z" fill="#f6f1e8" />
          <path d="M19.8 12.6 L21.4 21.2 L16.2 18.4 Z" fill="#d8ccb6" />
          <path d="M2.6 15.8 L9.6 16.4 L16.2 18.4 L12.4 27.4 L5.2 23.4 Z" fill="#e7ded0" />
          <path d="M16.2 18.4 L21.4 21.2 L20.2 26.6 L12.4 27.4 Z" fill="#cabda6" />
          <path d="M26.4 20.2 L20.2 26.6 L21.4 21.2 Z" fill="#c6b8a0" />
        </g>
        <path
          d="M15 2.4 L23.2 5.6 L27.4 12.4 L26.4 20.2 L20.2 26.6 L12.4 27.4 L5.2 23.4 L2.6 15.8 L4.8 8.2 Z"
          fill="url(#pcOcclusion)"
        />
        <g
          stroke="var(--color-ink-soft)"
          strokeOpacity=".32"
          strokeWidth=".75"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M15 2.4 L13.4 10.2 L19.8 12.6 L23.2 5.6" />
          <path d="M13.4 10.2 L9.6 16.4 L2.6 15.8" />
          <path d="M19.8 12.6 L27.4 12.4" />
          <path d="M9.6 16.4 L16.2 18.4 L19.8 12.6" />
          <path d="M16.2 18.4 L21.4 21.2 L26.4 20.2" />
          <path d="M16.2 18.4 L12.4 27.4" />
          <path d="M21.4 21.2 L20.2 26.6" />
        </g>
        <path
          d="M15 2.4 L23.2 5.6 L27.4 12.4 L26.4 20.2 L20.2 26.6 L12.4 27.4 L5.2 23.4 L2.6 15.8 L4.8 8.2 Z"
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeOpacity=".55"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
