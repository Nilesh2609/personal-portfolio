import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ProfilePanel } from "@/components/profile-panel";
import { ExploreNav } from "@/components/explore-nav";
import { LatestLogs } from "@/components/latest-logs";
import { BrushRule } from "@/components/ink/brush-rule";
import { VerticalRule } from "@/components/ink/vertical-rule";
import { BracketLink } from "@/components/ink/bracket-link";
import { MobileHeader } from "@/components/mobile-header";
import { LanguageSwitch } from "@/components/language-switch";
import { LocalClock } from "@/components/local-clock";
import { EXPLORE_PATHS, SITE_NAME, SOCIAL_LINKS, CLOCKS } from "@/lib/constants";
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

  const contacts = [
    { label: dict.contact.email, href: `mailto:${SOCIAL_LINKS.email}` },
    { label: dict.contact.resume, href: SOCIAL_LINKS.resume },
    { label: dict.contact.linkedin, href: SOCIAL_LINKS.linkedin },
  ];

  return (
    <>
      <MobileHeader
        homeHref={localePath(locale, "/")}
        homeLabel={`${SITE_NAME} — ${dict.nav.homeLabel}`}
        menuLabel={dict.nav.menu}
        closeLabel={dict.nav.close}
        items={items}
        currentIndex={currentIndex}
        languageSwitch={<LanguageSwitch />}
      >
        <LocalClock
          label={CLOCKS[0].label}
          timeZone={CLOCKS[0].timeZone}
          className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase"
        />
        <div className="flex flex-col items-start gap-0.5">
          {contacts.map((link) => (
            <BracketLink key={link.label} href={link.href} label={link.label} />
          ))}
        </div>
      </MobileHeader>

      <main className="mx-auto w-full max-w-(--page-max) px-8">
        <div className="grid grid-cols-1 items-start gap-11 pt-6 pb-26 md:pt-8 lg:grid-cols-[340px_15px_1fr]">
          <div className="hidden flex-col gap-[46px] md:flex lg:sticky lg:top-8">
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
