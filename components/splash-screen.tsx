"use client";

import { useEffect, useSyncExternalStore } from "react";
import { SPLASH_HOLD_MS, SPLASH_LIFT_MS, SPLASH_SEEN_KEY } from "@/lib/constants";

const MARK = "M58 168 C 130 96, 236 44, 336 62 C 424 78, 452 150, 528 158 C 570 162, 600 148, 620 128";

function SplashFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="pointer-events-none absolute opacity-0">
      <defs>
        <filter id="spInk" x="-8%" y="-40%" width="116%" height="180%">
          <feTurbulence type="turbulence" baseFrequency="0.011 0.075" numOctaves="3" seed="13" result="e" />
          <feDisplacementMap in="SourceGraphic" in2="e" scale="4.2" xChannelSelector="R" yChannelSelector="G" result="s" />
          <feTurbulence type="fractalNoise" baseFrequency="0.8 0.05" numOctaves="3" seed="7" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.96 0 0 0 0 0.94 0 0 0 0 0.91 0 0 0 0.18 0" result="ga" />
          <feComposite in="ga" in2="s" operator="in" result="gc" />
          <feBlend in="gc" in2="s" mode="screen" />
        </filter>
        <filter id="spDry" x="-12%" y="-45%" width="124%" height="190%">
          <feTurbulence type="turbulence" baseFrequency="0.017 0.13" numOctaves="3" seed="29" result="e" />
          <feDisplacementMap in="SourceGraphic" in2="e" scale="6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="spBristle" x="-70%" y="-260%" width="240%" height="620%">
          <feTurbulence type="fractalNoise" baseFrequency="0.28 0.9" numOctaves="3" seed="17" result="e" />
          <feDisplacementMap in="SourceGraphic" in2="e" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id="spReveal">
          <rect
            x="-20"
            y="0"
            width="700"
            height="260"
            style={{
              transformOrigin: "0 0",
              transform: "scaleX(0)",
              animation: "sp-wipe .72s cubic-bezier(.2,.75,.15,1) .12s forwards",
            }}
          />
        </clipPath>
      </defs>
    </svg>
  );
}

let shouldPlay: boolean | null = null;

const emptySubscribe = () => () => {};

function getShouldPlay() {
  if (shouldPlay === null) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    shouldPlay = !reduced && sessionStorage.getItem(SPLASH_SEEN_KEY) !== "1";
    if (shouldPlay) sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
  }
  return shouldPlay;
}

export function SplashScreen() {
  const show = useSyncExternalStore(emptySubscribe, getShouldPlay, () => false);

  useEffect(() => {
    if (!show) return;
    document.documentElement.dataset.splash = "running";
    const timer = setTimeout(() => {
      delete document.documentElement.dataset.splash;
    }, SPLASH_HOLD_MS + SPLASH_LIFT_MS);
    return () => {
      clearTimeout(timer);
      delete document.documentElement.dataset.splash;
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      aria-hidden="true"
      className="bg-canvas fixed inset-0 z-50 grid place-items-center"
      style={{
        animation: `sp-lift ${SPLASH_LIFT_MS}ms cubic-bezier(.4,0,.2,1) ${SPLASH_HOLD_MS}ms forwards`,
      }}
    >
      <SplashFilters />
      <div
        className="flex flex-col items-center gap-[26px]"
        style={{ animation: "sp-paper-out .9s cubic-bezier(.4,0,.2,1) 1s forwards" }}
      >
        <svg
          viewBox="0 0 660 250"
          role="img"
          aria-label="Brushstroke mark"
          style={{
            display: "block",
            width: "min(52vw, 560px)",
            height: "auto",
            overflow: "visible",
            color: "var(--color-ink)",
          }}
        >
          <g
            clipPath="url(#spReveal)"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g strokeWidth="16" opacity=".2" filter="url(#spDry)">
              <path d={MARK} />
            </g>
            <g filter="url(#spInk)" strokeWidth="19" opacity=".97">
              <path d={MARK} />
            </g>
            <g filter="url(#spInk)" strokeWidth="27" opacity=".92">
              <path d="M96 137 C 150 100, 214 68, 282 60" />
            </g>
            <g filter="url(#spDry)" strokeWidth="7" opacity=".4">
              <path d="M330 63 C 400 74, 438 132, 492 152" />
              <path d="M520 158 C 566 164, 596 150, 618 126" />
              <path d="M120 128 C 170 96, 228 68, 290 58" />
            </g>
            <g filter="url(#spDry)" strokeWidth="3.2" opacity=".26">
              <path d="M150 122 C 208 88, 266 62, 330 60" />
              <path d="M360 70 C 416 88, 448 138, 500 154" />
            </g>
            <g filter="url(#spBristle)" strokeWidth="1.6" opacity=".5">
              <path d="M46 178 C 54 174, 60 171, 66 168" />
              <path d="M50 186 C 58 182, 65 178, 71 175" />
              <path d="M612 132 C 622 128, 630 124, 638 119" />
              <path d="M608 140 C 618 136, 626 132, 634 127" />
            </g>
          </g>
        </svg>
        <div style={{ animation: "sp-seal .38s cubic-bezier(.3,1.4,.5,1) .72s both" }}>
          <svg viewBox="0 0 40 40" aria-hidden="true" style={{ display: "block", width: 22, height: 22, overflow: "visible" }}>
            <g filter="url(#spDry)" fill="var(--color-seal)">
              <path d="M6 5 L 34 4 L 35 35 L 5 34 Z" />
            </g>
          </svg>
        </div>
        <div
          className="h-px w-[108px] overflow-hidden"
          style={{ background: "rgba(28,25,23,.14)" }}
        >
          <div
            className="bg-taupe h-full w-full"
            style={{
              transformOrigin: "0 50%",
              animation: "sp-load 1.05s cubic-bezier(.35,.6,.25,1) forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
}
