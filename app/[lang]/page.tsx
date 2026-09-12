import { SplashScreen } from "@/components/splash-screen";
import { SiteShell } from "@/components/site-shell";
import { CaseCard } from "@/components/case-card";
import { BrushRule } from "@/components/ink/brush-rule";
import { LanguageSwitch } from "@/components/language-switch";
import { LocalClock } from "@/components/local-clock";
import {
  caseStudies,
  caseStudySlugs,
  featuredSlugs,
} from "@/lib/case-studies";
import { CLOCKS } from "@/lib/constants";
import { getDictionary, getLocale } from "./dictionaries";

export default async function Home() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <>
      <SplashScreen tagline={dict.profile.role} />
      <SiteShell currentIndex={0}>
        <div className="hidden items-center gap-4 px-0.5 pt-1.5 md:flex">
          <LocalClock
            label={CLOCKS[0].label}
            timeZone={CLOCKS[0].timeZone}
            cursorLabel={dict.cursor.clocks[CLOCKS[0].timeZone]}
            className="text-taupe-text font-mono text-[11px] tracking-[.16em] whitespace-nowrap uppercase"
          />
          <span className="text-ink flex-1 leading-none">
            <BrushRule weight="heavy" />
          </span>
          <LanguageSwitch />
        </div>

        <div
          id="work"
          className="grid scroll-mt-24 grid-cols-1 gap-x-10 gap-y-16 md:scroll-mt-8 md:grid-cols-2"
        >
          {caseStudies[locale]
            .filter((caseStudy) =>
              featuredSlugs.includes(
                caseStudy.slug as (typeof featuredSlugs)[number],
              ),
            )
            .map((caseStudy, i) => (
              <CaseCard
                key={caseStudy.slug}
                caseStudy={caseStudy}
                imageLabel={dict.home.caseImage}
                index={i}
                cursorLabels={dict.cursor.caseStudy}
                allSlugs={caseStudySlugs}
              />
            ))}
        </div>
      </SiteShell>
    </>
  );
}
