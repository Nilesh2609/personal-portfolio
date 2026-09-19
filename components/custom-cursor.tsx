"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CUSTOM_CURSOR } from "@/lib/constants";
import { HoverMemory, LABELLED } from "@/lib/cursor-labels";
import { crumpledTransform, cursorTransitions } from "@/lib/cursor-motion";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The site's cursor: a paper ball that opens out into a torn strip over
 * labelled elements (see HoverMemory). One fixed element follows the pointer,
 * and the ball and the strip inside it share its origin. Only on
 * hover-capable pointers; with reduced motion the strip swaps in without
 * animating, and the long-hover and idle notes are skipped.
 */
export function CustomCursor({
  stillHere,
  idle,
  idleAgain,
}: {
  stillHere: string;
  idle: string;
  idleAgain: string;
}) {
  const cursorRef = useRef<HTMLSpanElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const stripRef = useRef<HTMLSpanElement>(null);
  const wordsRef = useRef<HTMLSpanElement>(null);
  const refreshRef = useRef<(() => void) | null>(null);
  const enabled = useMediaQuery(CUSTOM_CURSOR.hoverQuery);
  const reduced = useMediaQuery(CUSTOM_CURSOR.reducedMotionQuery);
  const pathname = usePathname();
  const quiet = CUSTOM_CURSOR.quietPaths.test(pathname);
  const quietRef = useRef(quiet);

  useEffect(() => {
    quietRef.current = quiet;
    refreshRef.current?.();
  }, [pathname, quiet]);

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
      edge,
      lerp,
      easing,
      close,
      ballOpenScale,
      longHoverMs,
      crossfadeMs,
      idleMs,
    } = CUSTOM_CURSOR;
    const root = document.documentElement;
    const pointer = { x: 0, y: 0 };
    const drawn = { x: 0, y: 0 };
    const memory = new HoverMemory();
    let seen = false;
    /** undefined makes the next show() look again, as after a focus change. */
    let hovered: Element | null | undefined = null;
    let text = "";
    let frame = 0;
    let closedAt = -Infinity;
    let lingerTimer = 0;
    let swapTimer = 0;
    let restTimer = 0;
    let lingered = false;
    let resting = false;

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

    const crumpled = () =>
      crumpledTransform(strip!.offsetWidth, strip!.offsetHeight);

    function pose(opened: boolean) {
      const transitions = cursorTransitions(opened);
      strip!.style.transition = reduced ? "none" : transitions.strip;
      ball!.style.transition = reduced ? "none" : transitions.ball;
      words!.style.transition = reduced ? "none" : transitions.words;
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

    /** Sets the words and opens the strip out of the ball, or just swaps the words if it is already open. */
    function unfurl(label: string) {
      const opening = !text;
      text = label;
      words!.textContent = label;
      place();
      if (!opening) return;
      if (performance.now() - closedAt > close.stripMs) {
        strip!.style.transition = "none";
        strip!.style.transform = crumpled();
        void strip!.offsetWidth;
      }
      pose(true);
    }

    function fold() {
      if (!text) return;
      text = "";
      lingered = false;
      closedAt = performance.now();
      pose(false);
    }

    /** Cross-fades the words to a nudge after a long hover on one element. */
    function linger() {
      lingered = true;
      words!.style.transition = `opacity ${crossfadeMs}ms ${easing}`;
      words!.style.opacity = "0";
      swapTimer = window.setTimeout(() => {
        words!.textContent = stillHere;
        words!.style.opacity = "1";
        place();
      }, crossfadeMs);
    }

    /** A cursor left still over nothing labelled turns up a strip of its own. */
    function rest() {
      if (quietRef.current) return;
      const under = document.elementFromPoint(pointer.x, pointer.y);
      if (!seen || hovered || under?.closest(textFieldSelector)) return;
      resting = true;
      unfurl(memory.rest(idle, idleAgain));
    }

    function show(target: Element | null) {
      const field = target?.closest(textFieldSelector);
      const typing =
        !!field &&
        (!field.hasAttribute(labelAttribute) || document.activeElement === field);
      cursor!.style.opacity = seen && !typing ? "1" : "0";
      const host = typing ? null : (target?.closest(LABELLED) ?? null);
      if (host === hovered) return;
      hovered = host;
      resting = false;
      clearTimeout(lingerTimer);
      clearTimeout(swapTimer);
      const next = host ? memory.hover(host) : "";
      if (!next) return fold();
      if (lingered) {
        lingered = false;
        words!.style.opacity = "1";
      }
      unfurl(next);
      if (!reduced && !quietRef.current)
        lingerTimer = window.setTimeout(linger, longHoverMs);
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
      clearTimeout(restTimer);
      if (resting) {
        resting = false;
        fold();
      }
      show(event.target as Element);
      if (!reduced) restTimer = window.setTimeout(rest, idleMs);
      if (!frame) frame = requestAnimationFrame(tick);
    }

    const refresh = () => {
      if (seen) show(document.elementFromPoint(pointer.x, pointer.y));
    };
    const onFocusChange = () => {
      hovered = undefined;
      refresh();
    };
    const onClick = (event: MouseEvent) => {
      const host = (event.target as Element).closest?.(LABELLED);
      if (host) memory.click(host);
    };
    const onLeave = () => {
      seen = false;
      clearTimeout(restTimer);
      hovered = undefined;
      show(null);
    };

    root.setAttribute(rootAttribute, "");
    pose(false);
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick, true);
    document.addEventListener("focusin", onFocusChange);
    document.addEventListener("focusout", onFocusChange);
    window.addEventListener("scroll", refresh, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    refreshRef.current = refresh;
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("focusin", onFocusChange);
      document.removeEventListener("focusout", onFocusChange);
      window.removeEventListener("scroll", refresh);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      clearTimeout(lingerTimer);
      clearTimeout(swapTimer);
      clearTimeout(restTimer);
      refreshRef.current = null;
      root.removeAttribute(rootAttribute);
      cursor.style.opacity = "0";
    };
  }, [enabled, reduced, stillHere, idle, idleAgain]);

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
