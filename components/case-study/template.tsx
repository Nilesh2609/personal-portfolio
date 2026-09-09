import { SectionHeading } from "@/components/section-heading";
import { SignatureMark } from "@/components/ink/signature-mark";
import { Reveal } from "@/components/case-study/reveal";
import { MediaPlate } from "@/components/case-study/media-plate";
import { BrandingSection } from "@/components/case-study/branding-section";
import {
  BODY,
  Chip,
  LeadInBlocks,
  SectionShell,
  StatementHeading,
} from "@/components/case-study/primitives";
import { REVEAL_STAGGER_MS } from "@/lib/constants";
import type { CaseStudyTemplate } from "@/lib/case-study-template";

const SIDE_MEDIA_SIZES = "(max-width: 640px) 100vw, 35vw";

export function CaseStudyTemplateBody({ page }: { page: CaseStudyTemplate }) {
  return (
    <>
      {page.hero && (
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-5">
            <h1 className="text-ink font-serif m-0 max-w-[20ch] text-[38px] leading-[1.08] font-light tracking-[-.015em] text-pretty md:text-[46px]">
              {page.hero.headline}
            </h1>
            <div className="flex flex-wrap items-center gap-2.5">
              {page.hero.chips.map((chip) => (
                <Chip key={chip} label={chip} />
              ))}
            </div>
            {page.hero.lead && (
              <p className="text-ink-soft m-0 max-w-[60ch] text-[19px] leading-[1.6] text-pretty">
                {page.hero.lead}
              </p>
            )}
          </div>
          {page.hero.media && (
            <MediaPlate media={page.hero.media} sizes="100vw" priority />
          )}
        </div>
      )}

      {page.details && (
        <Reveal>
          <SectionShell label={page.details.label}>
            <dl className="m-0 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {page.details.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col-reverse justify-end gap-2"
                >
                  <dt className="text-taupe-text font-mono text-[10px] tracking-[.14em] uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-ink font-serif m-0 text-[19px] leading-[1.35] font-light text-pretty">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionShell>
        </Reveal>
      )}

      {page.summary && (
        <div className="flex flex-col gap-9">
          {page.summary.map((block, i) => (
            <Reveal
              key={block.label}
              delay={i * REVEAL_STAGGER_MS}
              className="flex max-w-[62ch] flex-col gap-2"
            >
              <span className="text-taupe-text font-mono text-[11px] tracking-[.16em] uppercase">
                {block.label}
              </span>
              <span className="text-ink font-serif text-[21px] leading-[1.3] font-medium">
                {block.heading}
              </span>
              <p className={BODY}>{block.body}</p>
            </Reveal>
          ))}
        </div>
      )}

      {page.metrics && (
        <Reveal>
          <section className="flex flex-col gap-6">
            {page.metrics.label && (
              <SectionHeading label={page.metrics.label} weight="medium" />
            )}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {page.metrics.items.map((metric, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <span className="text-seal font-serif text-[46px] leading-none font-light tracking-[-.02em] md:text-[56px]">
                    {metric.figure}
                  </span>
                  <span className="text-ink text-[15px] leading-[1.4] font-medium text-pretty">
                    {metric.label}
                  </span>
                  <span className="text-taupe-text font-mono text-[11px] leading-[1.6] tracking-[.04em] text-pretty">
                    {metric.caption}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {page.context && (
        <Reveal>
          <SectionShell
            label={page.context.label}
            heading={page.context.heading}
            emphasis={page.context.emphasis}
          >
            <div className="flex max-w-[62ch] flex-col gap-4">
              {page.context.body.map((paragraph) => (
                <p key={paragraph} className={BODY}>
                  {paragraph}
                </p>
              ))}
            </div>
          </SectionShell>
        </Reveal>
      )}

      {page.problem && (
        <Reveal>
          <SectionShell
            label={page.problem.label}
            heading={page.problem.heading}
            emphasis={page.problem.emphasis}
          >
            <div className="flex max-w-[62ch] flex-col gap-4">
              <p className={BODY}>{page.problem.body}</p>
              <ul className="text-ink-soft m-0 flex list-none flex-col gap-2 p-0 text-base leading-[1.7]">
                {page.problem.painPoints.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="text-seal pt-0.5">
                      ∙
                    </span>
                    <span className="text-pretty">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionShell>
        </Reveal>
      )}

      {page.goals && (
        <Reveal>
          <SectionShell
            label={page.goals.label}
            heading={page.goals.heading}
            emphasis={page.goals.emphasis}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              {page.goals.pillars.map((pillar) => (
                <Chip key={pillar} label={pillar} />
              ))}
            </div>
          </SectionShell>
        </Reveal>
      )}

      {page.process && (
        <Reveal>
          <SectionShell
            label={page.process.label}
            heading={page.process.heading}
            emphasis={page.process.emphasis}
          >
            {page.process.media && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {page.process.media.map((media, i) => (
                  <MediaPlate key={i} media={media} sizes={SIDE_MEDIA_SIZES} />
                ))}
              </div>
            )}
            <LeadInBlocks items={page.process.insights} numbered />
          </SectionShell>
        </Reveal>
      )}

      {page.solution && (
        <Reveal>
          <SectionShell
            label={page.solution.label}
            heading={page.solution.heading}
            emphasis={page.solution.emphasis}
          >
            {page.solution.media && <MediaPlate media={page.solution.media} />}
          </SectionShell>
        </Reveal>
      )}

      {page.branding && (
        <Reveal>
          <BrandingSection branding={page.branding} />
        </Reveal>
      )}

      {page.deepDives && (
        <section className="flex flex-col gap-12">
          <SectionHeading label={page.deepDives.label} weight="medium" />
          {page.deepDives.items.map((dive) => (
            <Reveal key={dive.label} className="flex flex-col gap-4">
              <span className="text-taupe-text font-mono text-[10px] tracking-[.16em] uppercase">
                {dive.label}
              </span>
              <div className="flex flex-col gap-1">
                <StatementHeading as="h3" text={dive.headline} />
                <span className="text-taupe-deep font-serif text-[21px] leading-[1.35] font-light italic text-pretty">
                  {dive.benefit}
                </span>
              </div>
              <p className={`${BODY} max-w-[62ch]`}>{dive.body}</p>
              {dive.media && <MediaPlate media={dive.media} />}
            </Reveal>
          ))}
        </section>
      )}

      {page.reflections && (
        <Reveal>
          <SectionShell label={page.reflections.label}>
            <LeadInBlocks items={page.reflections.items} />
          </SectionShell>
        </Reveal>
      )}

      {page.nextSteps && (
        <Reveal>
          <SectionShell label={page.nextSteps.label} className="gap-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {page.nextSteps.items.map((step) => (
                <div key={step.heading} className="flex flex-col gap-3">
                  <span className="text-ink font-serif text-[21px] leading-[1.3]">
                    {step.heading}
                  </span>
                  <p className={BODY}>{step.body}</p>
                  {step.media && (
                    <MediaPlate media={step.media} sizes={SIDE_MEDIA_SIZES} />
                  )}
                </div>
              ))}
            </div>
          </SectionShell>
        </Reveal>
      )}

      {page.closing && (
        <Reveal className="flex max-w-[62ch] flex-col gap-4">
          <p className="text-ink font-serif m-0 text-[21px] leading-[1.5] font-light text-pretty">
            {page.closing.line}
          </p>
          <div className="flex items-center gap-3">
            <SignatureMark id="case-study-closing" height={24} />
            <span className="text-taupe-text font-mono text-[11px] tracking-[.14em] uppercase">
              {page.closing.signOff}
            </span>
          </div>
        </Reveal>
      )}
    </>
  );
}
