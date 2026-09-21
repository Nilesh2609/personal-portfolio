import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteShell } from "@/components/site-shell";
import { PageTitle } from "@/components/page-title";
import { ExperimentCard } from "@/components/experiment-card";
import { experiments } from "@/lib/experiments";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/experiments",
    title: dict.experiments.title.text,
    description: dict.experiments.intro,
  });
}

export default async function Experiments() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <SiteShell currentIndex={2} contentClassName="gap-16">
      <div className="flex flex-col gap-3">
        <PageTitle title={dict.experiments.title} />
        <p className="text-ink-soft m-0 max-w-[52ch] text-base leading-[1.7] text-pretty">
          {dict.experiments.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {experiments[locale].map((experiment, i) => (
          <ExperimentCard
            key={experiment.title}
            experiment={experiment}
            imageLabel={dict.experiments.imageLabel}
            index={i}
            href={localePath(locale, `/work/${experiment.slug}`)}
            cursorLabel={dict.cursor.experiment}
          />
        ))}
      </div>
    </SiteShell>
  );
}
