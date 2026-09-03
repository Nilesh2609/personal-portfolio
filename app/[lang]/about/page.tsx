import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/site-shell";
import { Favourites } from "@/components/favourites";
import { BrushHeading } from "@/components/ink/brush-heading";
import { Seal } from "@/components/ink/seal";
import { BrushRule } from "@/components/ink/brush-rule";
import { LanguageSwitch } from "@/components/language-switch";
import { favourites } from "@/lib/favourites";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: `${dict.nav.items[1]} — Nilesh Suvarna`,
    description: dict.about.lead,
  };
}

export default async function About() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const a = dict.about;

  return (
    <SiteShell currentIndex={1} contentClassName="gap-28">
      <section className="flex flex-col gap-10">
        <div className="flex items-center gap-4 pl-0.5">
          <div className="flex items-center gap-2.5">
            <Seal size={8} rotate={-8} />
            <BrushHeading
              text={a.hello.text}
              width={a.hello.width}
              viewBoxWidth={a.hello.viewBoxWidth}
            />
          </div>
          <span className="text-ink flex-1 leading-none">
            <BrushRule weight="heavy" />
          </span>
          <span className="hidden md:block">
            <LanguageSwitch />
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-11 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <div
              className="bg-paper -rotate-[1.6deg] p-2.5 pb-9 sm:p-3.5 sm:pb-12"
              style={{
                filter: [
                  "url(#tornPlate)",
                  "drop-shadow(0 1px 0 rgba(28,25,23,.30))",
                  "drop-shadow(1px 2px 2px rgba(28,25,23,.16))",
                  "drop-shadow(2px 6px 9px rgba(28,25,23,.08))",
                ].join(" "),
              }}
            >
              <div className="bg-slot relative aspect-4/5 overflow-hidden">
                <Image
                  src="/portrait.jpeg"
                  alt={a.portraitLabel}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
            <BrushHeading
              text={a.portraitCaption.text}
              width={a.portraitCaption.width}
              viewBoxWidth={a.portraitCaption.viewBoxWidth}
            />
          </div>

          <div className="flex flex-col gap-[22px] md:text-right">
            <p className="text-ink-soft m-0 text-base leading-[1.7] text-pretty">
              {a.lead}
            </p>
            <h1 className="font-serif m-0 text-[46px] leading-[1.08] font-light tracking-[-.015em]">
              {a.headline}
            </h1>
            <p className="text-ink-soft m-0 text-base leading-[1.7] text-pretty">
              {a.close}
            </p>
          </div>
        </div>
      </section>

      <Favourites
        heading={a.favourites}
        ariaLabel={a.favouritesLabel}
        categories={a.categories}
        groups={favourites[locale]}
        imageLabel={a.imageLabel}
      />
    </SiteShell>
  );
}
