import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";
import { LanguageSwitch } from "@/components/language-switch";
import { caseStudySlugs, getCaseStudy } from "@/lib/case-studies";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "../../dictionaries";

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) return {};
  return { title: caseStudy.title, description: caseStudy.oneLiner };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, locale, dict] = await Promise.all([
    params,
    getLocale(),
    getDictionary(),
  ]);
  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) notFound();

  const sections = [
    { label: dict.work.problem, body: caseStudy.problem },
    { label: dict.work.approach, body: caseStudy.approach },
    { label: dict.work.outcome, body: caseStudy.outcome },
  ];

  return (
    <SiteShell currentIndex={0} contentClassName="gap-12">
      <div className="flex items-center justify-between gap-4">
        <Link
          href={localePath(locale, "/#work")}
          className="text-seal font-mono text-[11px] tracking-[.16em] uppercase"
        >
          {dict.work.back}
        </Link>
        <span className="hidden md:block">
          <LanguageSwitch />
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="text-taupe-text flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[.12em] uppercase">
          {caseStudy.tags.map((tag, i) => (
            <span key={tag} className="inline-flex items-center gap-2.5">
              {i > 0 && <span aria-hidden="true">∙</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>
        <h1 className="font-serif m-0 max-w-[20ch] text-[46px] leading-[1.08] font-light tracking-[-.015em] text-pretty">
          {caseStudy.title}
        </h1>
        <p className="text-seal m-0 font-mono text-[13px] tracking-[.06em]">
          {caseStudy.metric}
        </p>
      </div>

      {sections.map((section) => (
        <section key={section.label} className="flex flex-col gap-3">
          <SectionHeading label={section.label} weight="medium" />
          <p className="text-ink-soft m-0 max-w-[62ch] text-base leading-[1.7] text-pretty">
            {section.body}
          </p>
        </section>
      ))}
    </SiteShell>
  );
}
