import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A section wrapper. Case study pages stay still on purpose — the reading is
 * the point — so this only carries the anchor and its scroll offset.
 */
export function Reveal({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div id={id} className={cn(id && "scroll-mt-10", className)}>
      {children}
    </div>
  );
}
