import { Fragment } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { SectionHeading } from "@/components/section-heading";
import { privacyPolicy } from "@/lib/legal";
import { DATE_TOKEN, LEGAL_UPDATED, PRIVACY_PATH } from "@/lib/constants";
import { formatDate } from "@/lib/i18n";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const page = privacyPolicy[locale];
  return pageMetadata({
    locale,
    path: PRIVACY_PATH,
    title: page.title.text,
    description: page.lead,
  });
}

const PROSE = "text-ink-soft m-0 text-base leading-[1.7] text-pretty";

export default async function Page() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const page = privacyPolicy[locale];
  const updated = dict.legal.updated.replace(
    DATE_TOKEN,
    formatDate(locale, new Date(LEGAL_UPDATED)),
  );

  return (
    // -1 so the sidebar highlights nothing: this page is not part of the walk
    // through the site, it is the one you go to on purpose.
    <SiteShell currentIndex={-1} contentClassName="gap-12">
      <div className="flex flex-col gap-4">
        <PageTitle title={page.title} />
        <p className={`${PROSE} max-w-[62ch]`}>{page.lead}</p>
        <p className="text-taupe-text m-0 font-mono text-[11px] tracking-[.1em]">
          {updated}
        </p>
      </div>

      {page.sections.map((section) => (
        <section key={section.heading} className="flex flex-col gap-4">
          <SectionHeading label={section.heading} weight="medium" />
          <div className="flex max-w-[62ch] flex-col gap-4">
            {section.rows && (
              <dl className="m-0 flex flex-col gap-3">
                {section.rows.map((row) => (
                  <Fragment key={row.term}>
                    <dt className="text-ink m-0 font-mono text-[11px] tracking-[.12em] uppercase">
                      {row.term}
                    </dt>
                    <dd className={`${PROSE} -mt-2 ml-0`}>{row.detail}</dd>
                  </Fragment>
                ))}
              </dl>
            )}
            {section.body?.map((paragraph) => (
              <p key={paragraph} className={PROSE}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}
    </SiteShell>
  );
}
