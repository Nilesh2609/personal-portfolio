"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { REVEAL_EASING, REVEAL_MARGIN, REVEAL_MS } from "@/lib/constants";

type Phase = "idle" | "armed" | "shown";

/**
 * Sections rise into place the way the page itself enters after the splash.
 * Anything already on screen when this mounts stays as painted — arming it
 * after first paint would flash it out and back in.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  id,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node || node.getBoundingClientRect().top < window.innerHeight) return;

    setPhase("armed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("shown");
        observer.disconnect();
      },
      { rootMargin: REVEAL_MARGIN },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={cn(id && "scroll-mt-10", className)}
      style={
        phase === "armed"
          ? { opacity: 0 }
          : phase === "shown"
            ? {
                animation: `sp-enter ${REVEAL_MS}ms ${REVEAL_EASING} ${delay}ms both`,
              }
            : undefined
      }
    >
      {children}
    </div>
  );
}
