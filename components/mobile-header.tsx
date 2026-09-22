"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NameMark } from "@/components/ink/name-mark";
import { MenuMark } from "@/components/ink/menu-mark";
import { BrushRule } from "@/components/ink/brush-rule";

export function MobileHeader({
  homeHref,
  homeLabel,
  nameCursorLabel,
  menuLabel,
  closeLabel,
  languageSwitch,
  clock,
  children,
}: {
  homeHref: string;
  homeLabel: string;
  nameCursorLabel: string;
  menuLabel: string;
  closeLabel: string;
  languageSwitch: ReactNode;
  clock: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  function closeOnLink(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  }

  return (
    <header className="bg-canvas/95 supports-backdrop-filter:backdrop-blur-sm sticky top-(--wip-h) z-40 rail:hidden">
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-1">
        <Link
          href={homeHref}
          aria-label={homeLabel}
          data-cursor-label={nameCursorLabel}
          className="flex items-center"
        >
          <NameMark width={100} />
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <div className="flex items-center gap-3">
            {languageSwitch}
            <SheetTrigger
              aria-label={menuLabel}
              className="text-ink -mr-2.5 inline-flex size-11 items-center justify-center"
            >
              <MenuMark open={false} />
            </SheetTrigger>
          </div>

          <SheetContent
            side="right"
            showCloseButton={false}
            aria-describedby={undefined}
            className="bg-canvas gap-0 p-0 shadow-none data-[side=right]:w-full data-[side=right]:border-0 data-[side=right]:sm:max-w-none"
          >
            <SheetTitle className="sr-only">{menuLabel}</SheetTitle>

            <div className="flex h-full flex-col overflow-y-auto">
              <div className="flex h-14 flex-none items-center justify-between gap-3 px-4">
                {clock}
                <div className="flex items-center gap-3">
                  {languageSwitch}
                  <SheetClose
                    aria-label={closeLabel}
                    className="text-ink -mr-2.5 inline-flex size-11 items-center justify-center"
                  >
                    <MenuMark open />
                  </SheetClose>
                </div>
              </div>

              <div
                onClick={closeOnLink}
                className="flex flex-col gap-[38px] px-4 pt-6 pb-14"
              >
                {children}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="text-ink px-4 leading-none">
        <BrushRule weight="hairline" />
      </div>
    </header>
  );
}
