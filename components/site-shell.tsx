import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ProfilePanel } from "@/components/profile-panel";
import { ExploreNav } from "@/components/explore-nav";
import { LatestLogs } from "@/components/latest-logs";
import { BrushRule } from "@/components/ink/brush-rule";
import { VerticalRule } from "@/components/ink/vertical-rule";
import { EXPLORE_PATHS } from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";

export async function SiteShell({
  currentIndex,
  contentClassName,
  children,
}: {
  currentIndex: number;
  contentClassName?: string;
  children: ReactNode;
}) {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const items = dict.nav.items.map((label, i) => ({
    label,
    href: localePath(locale, EXPLORE_PATHS[i]),
  }));

  return (
    <>
      <main className="mx-auto w-full max-w-(--page-max) px-8">
        <div className="grid grid-cols-1 items-start gap-11 pt-8 pb-26 lg:grid-cols-[340px_15px_1fr]">
          <div className="flex flex-col gap-[46px] lg:sticky lg:top-8">
            <ProfilePanel />
            <ExploreNav
              heading={dict.nav.explore}
              items={items}
              currentIndex={currentIndex}
            />
            <LatestLogs
              heading={dict.nav.latestLogs}
              logs={dict.nav.logs}
              viewAll={dict.nav.viewAll}
              viewAllHref={localePath(locale, "/journal")}
            />
          </div>

          <VerticalRule className="hidden lg:block" />

          <div className={cn("flex min-w-0 flex-col gap-15", contentClassName)}>
            {children}
          </div>
        </div>
      </main>

      <div className="text-ink mx-auto w-full max-w-(--page-max) px-8">
        <BrushRule weight="heavy" />
      </div>
    </>
  );
}
