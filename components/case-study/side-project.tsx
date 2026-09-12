import { BracketLink } from "@/components/ink/bracket-link";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/case-study/reveal";
import { MediaPlate } from "@/components/case-study/media-plate";
import {
  BODY,
  BlockTitle,
  DetailList,
  LeadInBlocks,
  MarkedColumns,
  Plate,
  Separated,
  SplitSection,
  TitledBlocks,
} from "@/components/case-study/primitives";
import { SECTION_IDS, type ContentsEntry } from "@/lib/case-study-template";
import type { CaseStudy, Passage, SideProjectPage } from "@/lib/case-studies";

type Labels = {
  details: string;
  role: string;
  timeline: string;
  skills: string;
  overview: string;
  why: string;
  decisions: string;
  outcome: string;
  learnings: string;
};

/** The optional sections only join the contents once a project carries them. */
export function getSideProjectContents(
  page: SideProjectPage,
  labels: Labels,
): ContentsEntry[] {
  const candidates = [
    { id: SECTION_IDS.overview, label: labels.overview, shown: true },
    { id: SECTION_IDS.why, label: labels.why, shown: !!page.why },
    { id: SECTION_IDS.decisions, label: labels.decisions, shown: true },
    { id: SECTION_IDS.outcome, label: labels.outcome, shown: !!page.outcome },
    {
      id: SECTION_IDS.learnings,
      label: labels.learnings,
      shown: !!page.learnings,
    },
  ];
  return candidates.flatMap(({ id, label, shown }) =>
    shown ? [{ id, label }] : [],
  );
}

function PassageSection({
  id,
  label,
  passage,
}: {
  id: string;
  label: string;
  passage: Passage;
}) {
  return (
    <Reveal id={id}>
      <SplitSection
        label={label}
        heading={passage.heading}
        emphasis={passage.emphasis}
      >
        {passage.body.map((paragraph) => (
          <p key={paragraph} className={BODY}>
            {paragraph}
          </p>
        ))}
      </SplitSection>
    </Reveal>
  );
}

/**
 * The case study design cut down to what a solo side project actually has:
 * no team, no measured impact, no research phase — only what it is, why it
 * was made, the calls behind it, and what building it taught.
 */
export function SideProjectBody({
  card,
  page,
  labels,
}: {
  card: CaseStudy;
  page: SideProjectPage;
  labels: Labels;
}) {
  const details = [
    { label: labels.role, value: <Separated items={page.role} /> },
    ...(page.timeline
      ? [{ label: labels.timeline, value: page.timeline }]
      : []),
    { label: labels.skills, value: <Separated items={page.skills} /> },
    ...(page.details ?? []),
  ];

  return (
    <>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-5">
          <h1 className="text-ink font-serif m-0 text-[38px] leading-[1.08] font-light tracking-[-.015em] text-pretty md:text-[46px]">
            {page.headline}
          </h1>
          {page.link && (
            <span className="-ml-1 self-start">
              <BracketLink href={page.link.href} label={page.link.label} />
            </span>
          )}
        </div>
        {card.cover && (
          <MediaPlate
            media={{
              kind: "image",
              ratio: "3/2",
              src: card.cover,
              alt: card.title,
            }}
            sizes="100vw"
            priority
          />
        )}
      </div>

      <Reveal id={SECTION_IDS.overview}>
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Plate>
              <BlockTitle label={card.meta} name={card.title} />
              <p className={BODY}>{page.lead}</p>
            </Plate>
            <Plate>
              <BlockTitle label={labels.details} />
              <DetailList rows={details} />
            </Plate>
          </div>
          <Plate className="gap-5">
            <TitledBlocks blocks={page.summary} />
          </Plate>
        </div>
      </Reveal>

      {page.why && (
        <PassageSection
          id={SECTION_IDS.why}
          label={labels.why}
          passage={page.why}
        />
      )}

      <Reveal id={SECTION_IDS.decisions}>
        <section className="flex flex-col gap-7">
          <SectionHeading label={labels.decisions} weight="medium" brush />
          <MarkedColumns
            items={page.decisions.map((decision, i) => ({
              mark: String(i + 1),
              lead: decision.label,
              body: decision.body,
            }))}
          />
        </section>
      </Reveal>

      {page.outcome && (
        <PassageSection
          id={SECTION_IDS.outcome}
          label={labels.outcome}
          passage={page.outcome}
        />
      )}

      {page.learnings && (
        <Reveal id={SECTION_IDS.learnings}>
          <section className="flex flex-col gap-7">
            <SectionHeading label={labels.learnings} weight="medium" brush />
            <LeadInBlocks
              items={page.learnings.map((learning) => ({
                lead: learning.label,
                body: learning.body,
              }))}
            />
          </section>
        </Reveal>
      )}
    </>
  );
}
