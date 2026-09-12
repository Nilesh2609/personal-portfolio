"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CUSTOM_CURSOR } from "@/lib/constants";

/**
 * The site's cursor: a paper ball that opens out into a torn strip over
 * elements carrying data-cursor-label. One fixed element follows the pointer,
 * and the ball and the strip inside it share its origin. Only on
 * hover-capable pointers; with reduced motion the strip swaps in without
 * animating.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const stripRef = useRef<HTMLSpanElement>(null);
  const wordsRef = useRef<HTMLSpanElement>(null);
  const refreshRef = useRef<(() => void) | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [reduced, setReduced] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const hover = window.matchMedia(CUSTOM_CURSOR.hoverQuery);
    const motion = window.matchMedia(CUSTOM_CURSOR.reducedMotionQuery);
    const sync = () => {
      setEnabled(hover.matches);
      setReduced(motion.matches);
    };
    sync();
    hover.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    return () => {
      hover.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    refreshRef.current?.();
  }, [pathname]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ball = ballRef.current;
    const slot = slotRef.current;
    const strip = stripRef.current;
    const words = wordsRef.current;
    if (!enabled || !cursor || !ball || !slot || !strip || !words) return;
    const {
      rootAttribute,
      labelAttribute,
      textFieldSelector,
      ballSize,
      edge,
      lerp,
      easing,
      open,
      close,
      crumpleTilt,
      ballOpenScale,
    } = CUSTOM_CURSOR;
    const root = document.documentElement;
    const pointer = { x: 0, y: 0 };
    const drawn = { x: 0, y: 0 };
    let seen = false;
    let text = "";
    let frame = 0;
    let closedAt = -Infinity;

    /**
     * Centres the strip on the ball, pushed back inside the viewport near an
     * edge. It always opens from wherever the ball sits along it.
     */
    function place() {
      const { clientWidth, clientHeight } = root;
      const { offsetWidth: width, offsetHeight: height } = strip!;
      const left = Math.max(
        edge,
        Math.min(drawn.x - width / 2, clientWidth - width - edge),
      );
      const top = Math.max(
        edge,
        Math.min(drawn.y - height / 2, clientHeight - height - edge),
      );
      cursor!.style.transform = `translate3d(${drawn.x}px, ${drawn.y}px, 0)`;
      slot!.style.transform = `translate3d(${left - drawn.x}px, ${top - drawn.y}px, 0)`;
      strip!.style.transformOrigin = `${drawn.x - left}px center`;
    }

    /** The strip squeezed down to the ball's footprint and tipped, as it sits before it opens. */
    function crumpled() {
      const x = Math.min(1, ballSize / strip!.offsetWidth);
      const y = Math.min(1, ballSize / strip!.offsetHeight);
      return `rotate(${crumpleTilt}deg) scale(${x}, ${y})`;
    }

    function pose(opened: boolean) {
      if (reduced) {
        strip!.style.transition = "none";
        ball!.style.transition = "none";
        words!.style.transition = "none";
      } else {
        const timing = opened ? open : close;
        const fadeDelay = opened ? 0 : close.stripMs - close.fadeMs;
        const ballDelay = opened ? 0 : close.ballDelayMs;
        const wordsDelay = opened ? open.wordsDelayMs : 0;
        strip!.style.transition = `transform ${timing.stripMs}ms ${easing}, opacity ${timing.fadeMs}ms ${easing} ${fadeDelay}ms`;
        ball!.style.transition = `transform ${timing.ballMs}ms ${easing} ${ballDelay}ms, opacity ${timing.ballMs}ms ${easing} ${ballDelay}ms`;
        words!.style.transition = `opacity ${timing.wordsMs}ms ${easing} ${wordsDelay}ms`;
      }
      strip!.style.transform = opened ? "rotate(0deg) scale(1, 1)" : crumpled();
      strip!.style.opacity = opened ? "1" : "0";
      ball!.style.transform = `scale(${opened ? ballOpenScale : 1})`;
      ball!.style.opacity = opened ? "0" : "1";
      words!.style.opacity = opened ? "1" : "0";
    }

    function tick() {
      const k = reduced ? 1 : lerp;
      drawn.x += (pointer.x - drawn.x) * k;
      drawn.y += (pointer.y - drawn.y) * k;
      place();
      const settled =
        Math.abs(pointer.x - drawn.x) + Math.abs(pointer.y - drawn.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function show(target: Element | null) {
      const inField = !!target?.closest(textFieldSelector);
      cursor!.style.opacity = seen && !inField ? "1" : "0";
      const next = inField
        ? ""
        : (target?.closest(`[${labelAttribute}]`)?.getAttribute(labelAttribute) ??
          "");
      if (next === text) return;
      const opening = !text;
      text = next;
      if (!next) {
        closedAt = performance.now();
        return pose(false);
      }
      words!.textContent = next;
      if (!opening) return;
      place();
      if (performance.now() - closedAt > close.stripMs) {
        strip!.style.transition = "none";
        strip!.style.transform = crumpled();
        void strip!.offsetWidth;
      }
      pose(true);
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!seen) {
        seen = true;
        drawn.x = pointer.x;
        drawn.y = pointer.y;
        place();
      }
      show(event.target as Element);
      if (!frame) frame = requestAnimationFrame(tick);
    }

    const refresh = () => {
      if (seen) show(document.elementFromPoint(pointer.x, pointer.y));
    };
    const onLeave = () => {
      seen = false;
      show(null);
    };

    root.setAttribute(rootAttribute, "");
    pose(false);
    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", refresh, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    refreshRef.current = refresh;
    return () => {
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", refresh);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      refreshRef.current = null;
      root.removeAttribute(rootAttribute);
      cursor.style.opacity = "0";
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  const { ballSize } = CUSTOM_CURSOR;
  return (
    <span
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60]"
      style={{ opacity: 0, willChange: "transform" }}
    >
      <span
        ref={ballRef}
        className="absolute block"
        style={{
          left: -ballSize / 2,
          top: -ballSize / 2,
          width: ballSize,
          height: ballSize,
          backgroundImage: `url(${CUSTOM_CURSOR.ball})`,
          backgroundSize: "100% 100%",
        }}
      />
      <span ref={slotRef} className="absolute top-0 left-0 block">
        <span
          ref={stripRef}
          className="block px-3.5 py-2"
          style={{
            backgroundImage: `url(${CUSTOM_CURSOR.strip})`,
            backgroundSize: "100% 100%",
            opacity: 0,
          }}
        >
          <span
            ref={wordsRef}
            className="font-brush block text-[18px] leading-none whitespace-nowrap"
            style={{ color: CUSTOM_CURSOR.wordsColor, opacity: 0 }}
          />
        </span>
      </span>
    </span>
  );
}
