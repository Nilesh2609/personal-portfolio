import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { SiteShell } from "@/components/site-shell";
import { PersonSchema } from "@/components/person-schema";
import { Favourites } from "@/components/favourites";
import { BrushHeading } from "@/components/ink/brush-heading";
import { Seal } from "@/components/ink/seal";
import { BrushRule } from "@/components/ink/brush-rule";
import { LanguageSwitch } from "@/components/language-switch";
import { favourites } from "@/lib/favourites";
import { PAPER_SHADOW } from "@/lib/constants";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/about",
    title: dict.nav.items[1],
    description: dict.about.lead,
  });
}

export default async function About() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const a = dict.about;

  return (
    <>
      <PersonSchema
        jobTitle={dict.profile.role}
        description={dict.about.lead}
      />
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
            <div
              data-cursor-label={dict.cursor.about.portrait}
              className="flex flex-col gap-3"
            >
              <div
                className="bg-sheet -rotate-[1.6deg] p-2.5 pb-9 sm:p-3.5 sm:pb-12"
                style={{
                  filter: `url(#tornPlate) ${PAPER_SHADOW}`,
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
              <p className="text-seal font-brush m-0 px-1 text-[21px] leading-[1.15] text-pretty [filter:url(#brktRoughSmall)]">
                {a.portraitCaption}
              </p>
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
          tabCursorLabels={dict.cursor.about.tabs}
          itemCursorLabels={dict.cursor.about.items}
        />
      </SiteShell>
    </>
  );
}
