"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SignatureMark } from "@/components/ink/signature-mark";
import { NameMark } from "@/components/ink/name-mark";
import { BrushRule } from "@/components/ink/brush-rule";

export function MobileHeader({
  homeHref,
  homeLabel,
  menuLabel,
  languageSwitch,
  children,
}: {
  homeHref: string;
  homeLabel: string;
  menuLabel: string;
  languageSwitch: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  function closeOnLink(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  }

  return (
    <header className="bg-canvas/95 supports-backdrop-filter:backdrop-blur-sm sticky top-0 z-40 md:hidden">
      <div className="flex items-center justify-between gap-4 px-8 py-2">
        <Link href={homeHref} aria-label={homeLabel} className="flex items-center gap-2">
          <SignatureMark id="header" height={22} />
          <NameMark width={112} />
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label={menuLabel}
            className="text-ink -mr-2.5 inline-flex size-11 items-center justify-center"
          >
            <MenuIcon className="size-6" strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent
            side="right"
            aria-describedby={undefined}
            className="bg-canvas w-[88%] max-w-[380px] gap-0 overflow-y-auto p-0"
          >
            <SheetTitle className="sr-only">{menuLabel}</SheetTitle>
            <div onClick={closeOnLink} className="flex flex-col">
              <div className="flex items-center pt-4 pr-14 pl-5">
                {languageSwitch}
              </div>
              <div className="flex flex-col gap-[38px] px-5 pt-9 pb-12">
                {children}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="text-ink px-8 leading-none">
        <BrushRule weight="hairline" />
      </div>
    </header>
  );
}
