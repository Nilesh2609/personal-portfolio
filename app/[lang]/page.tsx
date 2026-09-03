import { SplashScreen } from "@/components/splash-screen";
import { SiteShell } from "@/components/site-shell";
import { CaseCard } from "@/components/case-card";
import { LanguageSwitch } from "@/components/language-switch";
import { LocalClock } from "@/components/local-clock";
import { caseStudies } from "@/lib/case-studies";
import { CLOCKS } from "@/lib/constants";
import { getDictionary, getLocale } from "./dictionaries";

export default async function Home() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <>
      <SplashScreen tagline={dict.profile.role} />
      <SiteShell currentIndex={0}>
        <div className="hidden items-baseline justify-between gap-6 px-0.5 pt-1.5 md:flex">
          <LocalClock
            label={CLOCKS[0].label}
            timeZone={CLOCKS[0].timeZone}
            className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase"
          />
          <LanguageSwitch />
        </div>

        <div
          id="work"
          className="grid scroll-mt-24 grid-cols-1 gap-x-10 gap-y-16 md:scroll-mt-8 md:grid-cols-2"
        >
          {caseStudies[locale].map((caseStudy, i) => (
            <CaseCard
              key={caseStudy.slug}
              caseStudy={caseStudy}
              imageLabel={dict.home.caseImage}
              index={i}
              hint={dict.hints.caseStudy}
            />
          ))}
        </div>
      </SiteShell>
    </>
  );
}
