import { BrushRule } from "@/components/ink/brush-rule";
import { BracketLink } from "@/components/ink/bracket-link";
import { LocalClock } from "@/components/local-clock";
import { SOCIAL_LINKS, CLOCKS } from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";

export async function Footer() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const columns = [
    {
      head: dict.footer.work,
      links: [
        {
          label: dict.contact.resume,
          mark: dict.contactMarks.resume,
          href: SOCIAL_LINKS.resume,
        },
        {
          label: dict.footer.caseStudies,
          mark: dict.footer.caseStudiesMark,
          href: localePath(locale, "/#work"),
        },
        {
          label: dict.nav.items[3],
          mark: dict.footer.playgroundMark,
          href: localePath(locale, "/playground"),
        },
      ],
    },
    {
      head: dict.footer.elsewhere,
      links: [
        {
          label: dict.contact.email,
          mark: dict.contactMarks.email,
          href: `mailto:${SOCIAL_LINKS.email}`,
        },
        {
          label: dict.contact.linkedin,
          mark: dict.contactMarks.linkedin,
          href: SOCIAL_LINKS.linkedin,
        },
      ],
    },
  ];

  return (
    <footer className="mx-auto mt-16 w-full max-w-(--page-max) px-4 pb-10 sm:mt-24 sm:px-8 sm:pb-[72px]">
      <div className="bg-paper-deep flex flex-col gap-10 px-6 pt-12 pb-8 sm:gap-14 sm:px-14 sm:pt-[72px] sm:pb-10">
        <div className="flex flex-wrap items-start justify-between gap-10 sm:gap-14">
          <h2 className="-mx-4 m-0 basis-[calc(100%+2rem)] leading-none sm:mx-0 sm:basis-full sm:max-w-[820px]">
            <span className="sr-only">{dict.footer.quote.join(" ")}</span>
            <svg
              viewBox={`0 18 ${dict.footer.quoteViewBox} 184`}
              aria-hidden="true"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                overflow: "visible",
              }}
            >
              <g
                fill="var(--color-seal)"
                stroke="var(--color-seal)"
                strokeWidth="1.6"
                strokeLinejoin="round"
                paintOrder="stroke"
                filter="url(#quoteInkRough)"
                style={{
                  fontFamily: "var(--font-brush), cursive",
                  fontSize: 78,
                }}
              >
                <text x="4" y="76">
                  {dict.footer.quote[0]}
                </text>
                <text x="14" y="168">
                  {dict.footer.quote[1]}
                </text>
              </g>
            </svg>
          </h2>
          <div className="flex w-full flex-col gap-8 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-14">
            {columns.map((col) => (
              <div
                key={col.head}
                className="flex flex-col gap-3 sm:min-w-[118px]"
              >
                <span className="text-ink font-mono text-[10px] tracking-[.16em] uppercase">
                  {col.head}
                </span>
                {col.links.map((link) => (
                  <span key={link.label} className="self-start">
                    <BracketLink
                      href={link.href}
                      label={link.label}
                      labelMark={link.mark}
                      markScale={0.9}
                      shift={4}
                    />
                  </span>
                ))}
              </div>
            ))}
            <div className="flex flex-col gap-3 sm:min-w-[118px]">
              <span className="text-ink font-mono text-[10px] tracking-[.16em] uppercase">
                {dict.footer.time}
              </span>
              {CLOCKS.map((clock) => (
                <LocalClock
                  key={clock.timeZone}
                  label={clock.label}
                  timeZone={clock.timeZone}
                  className="text-taupe-text self-start py-0.5 font-mono text-[12.5px] tracking-[.1em]"
                />
              ))}
            </div>
          </div>
        </div>
        <div className="text-ink -mb-[36px] leading-none sm:-mb-[52px]">
          <BrushRule weight="heavy" />
        </div>
        <div className="flex items-end justify-center pt-6">
          <span className="text-taupe-text font-mono text-[11px] tracking-[.1em] text-pretty text-center sm:text-[10px]">
            {dict.footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
