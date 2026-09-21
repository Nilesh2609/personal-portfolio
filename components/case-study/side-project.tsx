import { BracketLink } from "@/components/ink/bracket-link";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/case-study/reveal";
import { MediaPlate } from "@/components/case-study/media-plate";
import {
  BODY,
  BlockTitle,
  DetailList,
  MarkedColumns,
  Plate,
  Separated,
  SplitSection,
  TitledBlocks,
} from "@/components/case-study/primitives";
import { SECTION_IDS, type ContentsEntry } from "@/lib/case-study-template";
import type {
  Block,
  CaseStudy,
  Passage,
  SideProjectPage,
} from "@/lib/case-studies";

type Labels = {
  details: string;
  role: string;
  timeline: string;
  skills: string;
  overview: string;
  idea: string;
  why: string;
  steps: string;
  decisions: string;
  outcome: string;
  takeaway: string;
};

/** The optional sections only join the contents once a project carries them. */
export function getSideProjectContents(
  page: SideProjectPage,
  labels: Labels,
): ContentsEntry[] {
  const candidates = [
    { id: SECTION_IDS.overview, label: labels.overview, shown: true },
    { id: SECTION_IDS.idea, label: labels.idea, shown: !!page.idea },
    { id: SECTION_IDS.why, label: labels.why, shown: !!page.why },
    { id: SECTION_IDS.steps, label: labels.steps, shown: !!page.steps },
    {
      id: SECTION_IDS.decisions,
      label: labels.decisions,
      shown: !!page.decisions,
    },
    { id: SECTION_IDS.outcome, label: labels.outcome, shown: !!page.outcome },
    {
      id: SECTION_IDS.takeaway,
      label: labels.takeaway,
      shown: !!page.takeaway,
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

function NumberedSection({
  id,
  label,
  items,
}: {
  id: string;
  label: string;
  items: Block[];
}) {
  return (
    <Reveal id={id}>
      <section className="flex flex-col gap-7">
        <SectionHeading label={label} weight="medium" brush />
        <MarkedColumns
          items={items.map((item, i) => ({
            mark: String(i + 1),
            lead: item.label,
            body: item.body,
          }))}
        />
      </section>
    </Reveal>
  );
}

/**
 * The case study design cut down to what a solo side project actually has:
 * no team, no measured impact, no research phase. Past the overview every
 * section is optional, so each project carries only the ones it needs.
 */
export function SideProjectBody({
  card,
  page,
  labels,
  linkCursorLabel,
}: {
  card: CaseStudy;
  page: SideProjectPage;
  labels: Labels;
  linkCursorLabel: string;
}) {
  const details = [
    { label: labels.role, value: <Separated items={page.role} /> },
    ...(page.timeline
      ? [{ label: labels.timeline, value: page.timeline }]
      : []),
    { label: labels.skills, value: <Separated items={page.skills} /> },
    ...(page.details ?? []),
  ];

  const overview = (
    <Plate>
      <BlockTitle label={card.meta} name={card.title} />
      <p className={BODY}>{page.lead}</p>
    </Plate>
  );
  const detailPlate = (
    <Plate>
      <BlockTitle label={labels.details} />
      <DetailList rows={details} />
    </Plate>
  );

  return (
    <>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-5">
          <h1 className="text-ink font-serif m-0 text-[38px] leading-[1.08] font-light tracking-[-.015em] text-pretty md:text-[46px]">
            {page.headline}
          </h1>
          {page.link && (
            <span className="-ml-1 self-start">
              <BracketLink
                href={page.link.href}
                label={page.link.label}
                labelMark={page.link.mark}
                cursorLabel={linkCursorLabel}
              />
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
        {/* The cluster's own heading: its plates carry the visible titles. */}
        <h2 className="sr-only">{labels.overview}</h2>
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {page.summary ? (
            <>
              <div className="flex flex-col gap-5">
                {overview}
                {detailPlate}
              </div>
              <Plate className="gap-5">
                <TitledBlocks blocks={page.summary} />
              </Plate>
            </>
          ) : (
            <>
              {overview}
              {detailPlate}
            </>
          )}
        </div>
      </Reveal>

      {page.idea && (
        <PassageSection
          id={SECTION_IDS.idea}
          label={labels.idea}
          passage={page.idea}
        />
      )}

      {page.why && (
        <PassageSection
          id={SECTION_IDS.why}
          label={labels.why}
          passage={page.why}
        />
      )}

      {page.steps && (
        <NumberedSection
          id={SECTION_IDS.steps}
          label={labels.steps}
          items={page.steps}
        />
      )}

      {page.decisions && (
        <NumberedSection
          id={SECTION_IDS.decisions}
          label={labels.decisions}
          items={page.decisions}
        />
      )}

      {page.outcome && (
        <PassageSection
          id={SECTION_IDS.outcome}
          label={labels.outcome}
          passage={page.outcome}
        />
      )}

      {page.takeaway && (
        <PassageSection
          id={SECTION_IDS.takeaway}
          label={labels.takeaway}
          passage={page.takeaway}
        />
      )}
    </>
  );
}
