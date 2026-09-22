"use client";

import { useEffect } from "react";
import { CUSTOM_CURSOR, INK_BOIL } from "@/lib/constants";

/**
 * The hand-drawn boil: every frame reseeds the signature's noise and shifts how
 * far it pushes the strokes, how heavy the nib is and how the word sits, so the
 * name looks redrawn rather than printed. One shared filter and two custom
 * properties, so every mark on the page boils in step.
 */
export function InkBoil() {
  useEffect(() => {
    if (window.matchMedia(CUSTOM_CURSOR.reducedMotionQuery).matches) return;
    const noise = document.getElementById(INK_BOIL.noiseId);
    const displace = document.getElementById(INK_BOIL.displaceId);
    if (!noise || !displace) return;

    const root = document.documentElement;
    let i = 0;
    let timer = 0;
    const tick = () => {
      // Paused out of view: a filter nobody is looking at still costs a repaint.
      if (!document.hidden) {
        i = (i + 1) % INK_BOIL.frames.length;
        const frame = INK_BOIL.frames[i];
        noise.setAttribute("seed", String(frame.seed));
        noise.setAttribute("baseFrequency", frame.freq);
        displace.setAttribute("scale", String(frame.scale));
        root.style.setProperty(INK_BOIL.tiltVar, `${frame.tilt}deg`);
        root.style.setProperty(INK_BOIL.strokeVar, `${frame.stroke}px`);
      }
      timer = window.setTimeout(tick, INK_BOIL.ms);
    };
    timer = window.setTimeout(tick, INK_BOIL.ms);

    return () => {
      clearTimeout(timer);
      root.style.removeProperty(INK_BOIL.tiltVar);
      root.style.removeProperty(INK_BOIL.strokeVar);
    };
  }, []);

  return null;
}
