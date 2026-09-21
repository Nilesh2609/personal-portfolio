import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { SectionHeading } from "@/components/section-heading";
import { favourites } from "@/lib/favourites";
import { CREDITS_PATH } from "@/lib/constants";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: CREDITS_PATH,
    title: dict.legal.creditsPage.title.text,
    description: dict.legal.creditsPage.intro,
  });
}

const PROSE = "text-ink-soft m-0 text-base leading-[1.7] text-pretty";

export default async function Page() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const page = dict.legal.creditsPage;

  /**
   * Read from the favourites data rather than written out here, so a photograph
   * added with a `credit` appears on this page automatically. A credit that
   * only lived in a hand-maintained list would drift the first time someone
   * swapped an image.
   */
  const credited = favourites[locale]
    .flat()
    .filter((fav) => fav.credit)
    .map((fav) => ({ title: fav.title, credit: fav.credit! }));

  return (
    <SiteShell currentIndex={-1} contentClassName="gap-12">
      <div className="flex flex-col gap-4">
        <PageTitle title={page.title} />
        <p className={`${PROSE} max-w-[62ch]`}>{page.intro}</p>
      </div>

      <section className="flex flex-col gap-4">
        <SectionHeading label={page.heading} weight="medium" />
        <dl className="m-0 flex max-w-[62ch] flex-col gap-3">
          {credited.map((item) => (
            <div key={item.title} className="flex flex-col gap-0.5">
              <dt className="text-ink m-0 font-mono text-[11px] tracking-[.12em] uppercase">
                {item.title}
              </dt>
              <dd className={`${PROSE} ml-0`}>{item.credit}</dd>
            </div>
          ))}
        </dl>
        <p className={`${PROSE} max-w-[62ch]`}>{page.note}</p>
      </section>
    </SiteShell>
  );
}
