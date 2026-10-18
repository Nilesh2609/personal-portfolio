import { Fragment } from "react";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { SectionHeading } from "@/components/section-heading";
import type { LegalPage } from "@/lib/legal";

const PROSE = "text-ink-soft m-0 text-base leading-[1.7] text-pretty";

/** The shared setting for the pages the law asks for: lead, then plain sections. */
export function LegalPageView({
  page,
  updated,
}: {
  page: LegalPage;
  /** Only the pages that go stale carry a date. */
  updated?: string;
}) {
  return (
    // -1 so the sidebar highlights nothing: these pages are not part of the walk
    // through the site, they are the ones you go to on purpose.
    <SiteShell currentIndex={-1} contentClassName="gap-12">
      <div className="flex flex-col gap-4">
        <PageTitle title={page.title} />
        <p className={`${PROSE} max-w-[62ch]`}>{page.lead}</p>
        {updated && (
          <p className="text-taupe-text m-0 font-mono text-[11px] tracking-[.1em]">
            {updated}
          </p>
        )}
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
