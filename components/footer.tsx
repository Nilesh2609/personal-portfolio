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
        { label: dict.contact.resume, href: SOCIAL_LINKS.resume },
        { label: dict.footer.caseStudies, href: localePath(locale, "/#work") },
        { label: dict.nav.items[3], href: localePath(locale, "/playground") },
      ],
    },
    {
      head: dict.footer.elsewhere,
      links: [
        { label: dict.contact.email, href: `mailto:${SOCIAL_LINKS.email}` },
        { label: dict.contact.linkedin, href: SOCIAL_LINKS.linkedin },
      ],
    },
  ];

  return (
    <footer className="mx-auto mt-24 w-full max-w-(--page-max) px-8 pb-[72px]">
      <div className="bg-paper-deep flex flex-col gap-14 px-14 pt-[72px] pb-10">
        <div className="flex flex-wrap items-start justify-between gap-14">
          <h2 className="m-0 max-w-[560px] flex-1 basis-[380px] leading-none">
            <span className="sr-only">{dict.footer.quote.join(" ")}</span>
            <svg
              viewBox="0 0 800 196"
              aria-hidden="true"
              style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
            >
              <g
                fill="var(--color-seal)"
                stroke="var(--color-seal)"
                strokeWidth="1.6"
                strokeLinejoin="round"
                paintOrder="stroke"
                filter="url(#quoteInkRough)"
                style={{ fontFamily: "var(--font-brush), cursive", fontSize: 78 }}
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
          <div className="flex flex-wrap gap-14">
            {columns.map((col) => (
              <div key={col.head} className="flex min-w-[118px] flex-col gap-3">
                <span className="text-ink font-mono text-[10px] tracking-[.16em] uppercase">
                  {col.head}
                </span>
                {col.links.map((link) => (
                  <span key={link.label} className="self-start">
                    <BracketLink
                      href={link.href}
                      label={link.label}
                      labelClassName="font-mono text-[12.5px] tracking-[.1em]"
                      shift={4}
                    />
                  </span>
                ))}
              </div>
            ))}
            <div className="flex min-w-[118px] flex-col gap-3">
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
        <div className="text-ink -mb-[52px] leading-none">
          <BrushRule weight="heavy" />
        </div>
        <div className="flex items-end justify-center pt-6">
          <span className="text-taupe-text font-mono text-[10px] tracking-[.1em] text-pretty">
            {dict.footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
