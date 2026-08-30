"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { MenuIcon, XIcon } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SignatureMark } from "@/components/ink/signature-mark";
import { NameMark } from "@/components/ink/name-mark";
import { BrushUnderline } from "@/components/ink/brush-underline";

export function MobileHeader({
  homeHref,
  homeLabel,
  menuLabel,
  closeLabel,
  items,
  currentIndex,
  languageSwitch,
  children,
}: {
  homeHref: string;
  homeLabel: string;
  menuLabel: string;
  closeLabel: string;
  items: { label: string; href: string }[];
  currentIndex: number;
  languageSwitch: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  function closeOnLink(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  }

  return (
    <header className="bg-canvas/95 supports-backdrop-filter:backdrop-blur-sm sticky top-0 z-40 md:hidden">
      <div className="flex h-14 items-center justify-between gap-4 px-8">
        <Link href={homeHref} aria-label={homeLabel} className="flex items-center gap-2">
          <SignatureMark id="header" height={20} />
          <NameMark width={104} />
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label={menuLabel}
            className="text-ink -mr-2.5 inline-flex size-11 items-center justify-center"
          >
            <MenuIcon className="size-6" strokeWidth={1.5} />
          </SheetTrigger>

          <SheetContent
            side="top"
            showCloseButton={false}
            aria-describedby={undefined}
            className="bg-canvas gap-0 border-0 p-0 shadow-none data-[side=top]:h-dvh data-[side=top]:border-0"
          >
            <SheetTitle className="sr-only">{menuLabel}</SheetTitle>

            <div
              onClick={closeOnLink}
              className="relative flex h-full flex-col overflow-y-auto px-8 pb-14"
            >
              <div className="absolute top-0 right-8 flex h-14 items-center gap-3">
                {languageSwitch}
                <SheetClose
                  aria-label={closeLabel}
                  className="text-ink -mr-2.5 inline-flex size-11 items-center justify-center"
                >
                  <XIcon className="size-6" strokeWidth={1.5} />
                </SheetClose>
              </div>

              <nav aria-label={menuLabel} className="pt-[5px]">
                <ul className="flex flex-col gap-0.5">
                  {items.map((item, i) => {
                    const current = i === currentIndex;
                    return (
                      <li key={item.href} className={i === 0 ? "pr-[150px]" : undefined}>
                        <Link
                          href={item.href}
                          aria-current={current ? "page" : undefined}
                          className="inline-block py-1.5"
                        >
                          <span
                            className={`font-serif relative inline-block pb-1.5 text-[30px] leading-[1.15] font-light tracking-[-.015em] ${
                              current ? "text-seal" : "text-ink"
                            }`}
                          >
                            {item.label}
                            <BrushUnderline active={current} color="var(--color-seal)" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto flex flex-col gap-4 pt-16">{children}</div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
