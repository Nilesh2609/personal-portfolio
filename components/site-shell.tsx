import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ProfilePanel } from "@/components/profile-panel";
import { ExploreNav } from "@/components/explore-nav";
import { LatestLogs } from "@/components/latest-logs";
import { BrushRule } from "@/components/ink/brush-rule";
import { VerticalRule } from "@/components/ink/vertical-rule";
import { MobileHeader } from "@/components/mobile-header";
import { LanguageSwitch } from "@/components/language-switch";
import { LocalClock } from "@/components/local-clock";
import { EXPLORE_PATHS, SITE_NAME, CLOCKS } from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";

export async function SiteShell({
  currentIndex,
  contentClassName,
  sidebar,
  children,
}: {
  currentIndex: number;
  contentClassName?: string;
  /** Replaces the desktop panels. The mobile menu keeps the site nav either way. */
  sidebar?: ReactNode;
  children: ReactNode;
}) {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const items = dict.nav.items.map((label, i) => ({
    label,
    href: localePath(locale, EXPLORE_PATHS[i]),
    cursorLabel: dict.cursor.nav[i],
  }));

  const panels = (
    <>
      <ProfilePanel />
      <ExploreNav
        heading={dict.nav.explore}
        items={items}
        currentIndex={currentIndex}
      />
      <LatestLogs
        heading={dict.nav.latestLogs}
        logs={dict.nav.logs}
        empty={dict.nav.logsEmpty}
        viewAll={dict.nav.viewAll}
        viewAllMark={dict.nav.viewAllMark}
        viewAllHref={localePath(locale, "/journal")}
        viewAllCursorLabel={dict.cursor.viewAll}
        emptyCursorLabel={dict.cursor.logsEmpty}
      />
    </>
  );

  return (
    <>
      <MobileHeader
        homeHref={localePath(locale, "/")}
        homeLabel={`${SITE_NAME} — ${dict.nav.homeLabel}`}
        nameCursorLabel={dict.cursor.name}
        menuLabel={dict.nav.menu}
        closeLabel={dict.nav.close}
        languageSwitch={<LanguageSwitch compact />}
        clock={
          <LocalClock
            label={CLOCKS[0].label}
            timeZone={CLOCKS[0].timeZone}
            cursorLabel={dict.cursor.clocks[CLOCKS[0].timeZone]}
            className="text-taupe-text font-mono text-[10px] tracking-[.14em] whitespace-nowrap uppercase"
          />
        }
      >
        {panels}
      </MobileHeader>

      <main className="mx-auto w-full max-w-(--page-max) px-4 md:px-8">
        <div className="grid grid-cols-1 items-start gap-11 pt-6 pb-26 md:pt-8 lg:grid-cols-[280px_15px_1fr]">
          <div className="hidden flex-col gap-[46px] md:flex lg:sticky lg:top-[calc(var(--wip-h)+2rem)]">
            {sidebar ?? panels}
          </div>

          <VerticalRule className="hidden lg:block" />

          <div className={cn("flex min-w-0 flex-col gap-15", contentClassName)}>
            {children}
          </div>
        </div>
      </main>

      <div className="text-ink mx-auto w-full max-w-(--page-max) px-4 md:px-8">
        <BrushRule weight="heavy" />
      </div>
    </>
  );
}
