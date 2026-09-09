import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";
import { LanguageSwitch } from "@/components/language-switch";
import { BracketLink } from "@/components/ink/bracket-link";
import { SealStamp } from "@/components/ink/seal-stamp";
import { TornEdge } from "@/components/ink/torn-edge";
import { PAPER_SHADOW, POSTCARDS_PATH } from "@/lib/constants";
import {
  caseStudySlugs,
  getCaseStudy,
  getNextCaseStudy,
} from "@/lib/case-studies";
import type { Block } from "@/lib/case-studies";
import {
  caseStudyTemplateSlugs,
  getCaseStudyTemplate,
} from "@/lib/case-study-template";
import { CaseStudyTemplateBody } from "@/components/case-study/template";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "../../dictionaries";

export function generateStaticParams() {
  const slugs = new Set<string>([...caseStudySlugs, ...caseStudyTemplateSlugs]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const template = getCaseStudyTemplate(locale, slug);
  if (template) return { title: template.hero?.headline };
  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) return {};
  return { title: caseStudy.title, description: caseStudy.oneLiner };
}

function MetaColumn({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
        {label}
      </span>
      <ul className="text-ink-soft m-0 flex list-none flex-col gap-1 p-0 text-[14px] leading-[1.5]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Prose({ label, body }: { label: string; body: string }) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHeading label={label} weight="medium" />
      <p className="text-ink-soft m-0 max-w-[62ch] text-base leading-[1.7] text-pretty">
        {body}
      </p>
    </section>
  );
}

function Blocks({ label, blocks }: { label: string; blocks: Block[] }) {
  return (
    <section className="flex flex-col gap-5">
      <SectionHeading label={label} weight="medium" />
      <div className="flex max-w-[62ch] flex-col gap-5">
        {blocks.map((block) => (
          <div key={block.label} className="flex flex-col gap-1.5">
            <span className="text-ink font-serif text-[19px] leading-[1.3]">
              {block.label}
            </span>
            <p className="text-ink-soft m-0 text-base leading-[1.7] text-pretty">
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * A black sheet pointing the reader on to somewhere else in the portfolio.
 * The heading stays outside it, on paper, so the sheet carries only the offer.
 */
function Signpost({
  label,
  href,
  title,
  body,
}: {
  label: string;
  href: string;
  title: string;
  body: string;
}) {
  return (
    <section className="flex flex-col gap-4">
      <SectionHeading label={label} weight="medium" />
      <div
        className="relative flex flex-col px-6 py-7 md:px-9 md:py-8"
        style={{ filter: PAPER_SHADOW }}
      >
        <TornEdge fill="var(--color-ink)" brush tip />
        <div className="relative flex max-w-[62ch] flex-col gap-2">
          <span className="-ml-1 self-start [--ink-mark:var(--color-terracotta)]">
            <BracketLink
              href={href}
              label={title}
              labelClassName="font-serif text-[23px] leading-[1.2]"
            />
          </span>
          <span className="text-taupe text-base leading-[1.7] text-pretty">
            {body}
          </span>
        </div>
      </div>
    </section>
  );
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
  const w = dict.work;
  const header = (
    <div className="flex items-center justify-between gap-4">
      <Link
        href={localePath(locale, "/#work")}
        className="text-seal font-mono text-[11px] tracking-[.16em] uppercase"
      >
        {w.back}
      </Link>
      <span className="hidden md:block">
        <LanguageSwitch />
      </span>
    </div>
  );

  const next = getNextCaseStudy(locale, slug);
  const signposts = (
    <>
      <Signpost
        label={w.next}
        href={localePath(locale, `/work/${next.slug}`)}
        title={next.title}
        body={`${w.nextLead}${next.oneLiner}`}
      />
      <Signpost
        label={w.exploreLabel}
        href={localePath(locale, POSTCARDS_PATH)}
        title={w.exploreTitle}
        body={w.exploreBody}
      />
    </>
  );

  const template = getCaseStudyTemplate(locale, slug);
  if (template) {
    return (
      <SiteShell currentIndex={0} contentClassName="gap-14">
        {header}
        <CaseStudyTemplateBody page={template} />
        {signposts}
      </SiteShell>
    );
  }

  const caseStudy = getCaseStudy(locale, slug);
  if (!caseStudy) notFound();

  return (
    <SiteShell currentIndex={0} contentClassName="gap-12">
      {header}

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <SealStamp label={caseStudy.meta} />
          <span className="text-taupe-text font-mono text-[10px] tracking-[.12em] uppercase">
            {caseStudy.metric}
          </span>
        </div>
        <h1 className="font-serif m-0 max-w-[22ch] text-[46px] leading-[1.08] font-light tracking-[-.015em] text-pretty">
          {caseStudy.headline}
        </h1>
        <p className="text-ink-soft m-0 max-w-[60ch] text-[19px] leading-[1.6] text-pretty">
          {caseStudy.lead}
        </p>
        {caseStudy.link && (
          <span className="mt-1 self-start">
            <BracketLink
              label={caseStudy.link.label}
              href={caseStudy.link.href}
            />
          </span>
        )}
      </div>

      {caseStudy.cover && (
        <div
          className="bg-slot relative aspect-3/2 w-full overflow-hidden"
          style={{ filter: `url(#tornPlate) ${PAPER_SHADOW}` }}
        >
          <Image
            src={caseStudy.cover}
            alt={caseStudy.title}
            fill
            sizes="(max-width: 768px) 100vw, 70vw"
            className="object-cover"
            priority
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-x-8 gap-y-7 md:grid-cols-4">
        <MetaColumn label={w.role} items={caseStudy.role} />
        <MetaColumn label={w.team} items={caseStudy.team} />
        <MetaColumn label={w.timeline} items={[caseStudy.timeline]} />
        <MetaColumn label={w.skills} items={caseStudy.skills} />
      </div>

      {caseStudy.stats && (
        <section className="flex flex-col gap-5">
          <SectionHeading label={w.impact} weight="medium" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {caseStudy.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-seal font-serif text-[34px] leading-none">
                  {stat.value}
                </span>
                <span className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <Prose label={w.overview} body={caseStudy.overview} />
      <Prose label={w.challenge} body={caseStudy.challenge} />
      {caseStudy.process && (
        <Blocks label={w.process} blocks={caseStudy.process} />
      )}
      <Blocks label={w.decisions} blocks={caseStudy.decisions} />
      {caseStudy.outcomes && (
        <Blocks label={w.outcome} blocks={caseStudy.outcomes} />
      )}
      <Blocks label={w.learnings} blocks={caseStudy.learnings} />

      {caseStudy.closing && (
        <p className="text-taupe-text m-0 max-w-[62ch] font-mono text-[12px] leading-[1.7] tracking-[.04em]">
          {caseStudy.closing}
        </p>
      )}

      {signposts}
    </SiteShell>
  );
}
