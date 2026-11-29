import { Fragment } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { ComingSoon } from "@/components/coming-soon";
import { Hairline } from "@/components/case-study/primitives";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/journal",
    title: dict.journal.title.text,
    description: dict.journal.intro,
  });
}

export default async function Page() {
  const dict = await getDictionary();
  /** The same entries the sidebar shows, which is where “view all” points. */
  const logs = dict.nav.logs;

  return (
    <SiteShell currentIndex={4} contentClassName="gap-16">
      <div className="flex flex-col gap-3">
        <PageTitle title={dict.journal.title} />
        <p className="text-ink-soft m-0 max-w-[52ch] text-base leading-[1.7] text-pretty">
          {dict.journal.intro}
        </p>
      </div>

      {logs.length === 0 ? (
        <ComingSoon heading={dict.comingSoon} status={dict.journal.status} />
      ) : (
        <div className="flex flex-col gap-7">
          <ul className="m-0 flex list-none flex-col gap-5 p-0">
            {logs.map((log, i) => (
              <Fragment key={log.label}>
                {i > 0 && <Hairline />}
                <li className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-7">
                  <span className="text-taupe-text font-mono text-[11px] leading-[1.6] tracking-[.14em] uppercase sm:w-[118px] sm:flex-none">
                    {log.kind}
                  </span>
                  <span className="text-ink font-serif text-[19px] leading-[1.4] font-light text-pretty">
                    {log.label}
                  </span>
                </li>
              </Fragment>
            ))}
          </ul>
          <p className="text-taupe-text m-0 font-mono text-[11px] tracking-[.14em] uppercase">
            {dict.journal.more}
          </p>
        </div>
      )}
    </SiteShell>
  );
}
