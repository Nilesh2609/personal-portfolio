"use client";

import { useEffect, useSyncExternalStore } from "react";
import { NameMark } from "@/components/ink/name-mark";
import {
  SPLASH_ART_MS,
  SPLASH_HOLD_MS,
  SPLASH_LIFT_MS,
  SPLASH_MARK_DELAY_MS,
  SPLASH_MARK_MS,
  SPLASH_SEEN_KEY,
} from "@/lib/constants";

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

export function SplashScreen({ tagline }: { tagline: string }) {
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
      className="bg-splash fixed inset-0 z-50 overflow-hidden"
      style={{
        animation: `sp-lift ${SPLASH_LIFT_MS}ms cubic-bezier(.4,0,.2,1) ${SPLASH_HOLD_MS}ms forwards`,
      }}
    >
      <div className="grid h-full grid-rows-[1fr_auto] md:grid-cols-[1fr_1fr] md:grid-rows-1">
        <div
          className="relative"
          style={{
            animation: `sp-fade ${SPLASH_ART_MS}ms cubic-bezier(.2,.7,.2,1) both`,
          }}
        >
          <div
            className="absolute inset-x-0 inset-y-[3vh] bg-contain bg-center bg-no-repeat md:inset-y-[4vh] md:right-0 md:left-[4vw] md:bg-left"
            style={{ backgroundImage: "url('/bamboo-ink.webp')" }}
          />
        </div>

        <div
          className="flex flex-col items-center justify-center gap-4 px-6 pb-[9vh] text-center md:items-end md:px-0 md:pr-[7vw] md:pl-4 md:pb-0 md:text-right"
          style={{
            animation: `sp-fade ${SPLASH_MARK_MS}ms cubic-bezier(.2,.7,.2,1) ${SPLASH_MARK_DELAY_MS}ms both`,
          }}
        >
          <NameMark width="min(58vw, 260px)" reveal={false} />
          <span className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase">
            {tagline}
          </span>
        </div>
      </div>
    </div>
  );
}
