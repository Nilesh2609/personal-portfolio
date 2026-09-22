"use client";

import { useState, type MouseEvent } from "react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Contents } from "@/components/case-study/contents";
import { CARD_HOVER } from "@/lib/constants";
import type { ContentsEntry } from "@/lib/case-study-template";

/**
 * The contents, kept within reach below the rail breakpoint: a torn tab in the
 * corner that opens the same list the rail carries at wider widths.
 */
export function ContentsFab({
  heading,
  items,
}: {
  heading: string;
  items: ContentsEntry[];
}) {
  const [open, setOpen] = useState(false);

  function closeOnLink(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="bg-seal text-paper font-brush fixed right-5 bottom-6 z-40 px-5 py-2.5 text-[27px] leading-none rail:hidden"
        /* Lifted off the page like a hovered card, and tipped a little, so it reads as a tab rather than a chip. */
        style={{
          filter: `url(#tornPlate) ${CARD_HOVER.shadow}`,
          rotate: "-2deg",
        }}
      >
        {heading}
      </SheetTrigger>

      <SheetContent
        side="bottom"
        showCloseButton={false}
        aria-describedby={undefined}
        className="bg-canvas max-h-[80svh] gap-0 overflow-y-auto border-0 p-4 shadow-none"
      >
        <SheetTitle className="sr-only">{heading}</SheetTitle>
        <div onClick={closeOnLink}>
          <Contents heading={heading} items={items} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
