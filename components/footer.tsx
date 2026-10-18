import { Fragment } from "react";
import Link from "next/link";
import { BrushRule } from "@/components/ink/brush-rule";
import { BracketLink } from "@/components/ink/bracket-link";
import { LocalClock } from "@/components/local-clock";
import { CopyLink } from "@/components/copy-link";
import {
  SOCIAL_LINKS,
  CLOCKS,
  CUSTOM_CURSOR,
  EXPLORE_PATHS,
  YEAR_TOKEN,
  PRIVACY_PATH,
  IMPRESSUM_PATH,
  CREDITS_PATH,
} from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";

export async function Footer() {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const pages = dict.nav.items.map((label, i) => ({
    label,
    mark: dict.footer.pages[i],
    href: localePath(locale, EXPLORE_PATHS[i]),
    cursorLabel: dict.cursor.nav[i],
  }));
  const elsewhere = [
    {
      label: dict.contact.email,
      mark: dict.contactMarks.email,
      href: `mailto:${SOCIAL_LINKS.email}`,
      cursorLabel: dict.cursor.contact.email,
      cursorEgg: {
        kind: CUSTOM_CURSOR.eggs.email,
        label: dict.cursor.eggs.email,
      },
    },
    {
      label: dict.contact.linkedin,
      mark: dict.contactMarks.linkedin,
      href: SOCIAL_LINKS.linkedin,
      cursorLabel: dict.cursor.contact.linkedin,
    },
    {
      label: dict.contact.resume,
      mark: dict.contactMarks.resume,
      href: SOCIAL_LINKS.resume,
      cursorLabel: dict.cursor.contact.resume,
      cursorEgg: {
        kind: CUSTOM_CURSOR.eggs.resume,
        label: dict.cursor.eggs.resume,
      },
    },
  ];

  return (
    <footer className="mx-auto mt-10 w-full max-w-(--page-max) px-4 pb-10 sm:mt-12 sm:px-8 sm:pb-[72px]">
      <div className="bg-paper-deep flex flex-col gap-10 px-6 pt-9 pb-8 sm:gap-14 sm:px-14 sm:pt-12 sm:pb-10">
        <div className="flex flex-wrap items-start justify-between gap-10 sm:gap-14">
          <h2 className="-mx-4 m-0 basis-[calc(100%+2rem)] leading-none sm:mx-0 sm:basis-full sm:max-w-[380px]">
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
            <div className="flex flex-col gap-3">
              <span className="text-ink font-mono text-[10px] tracking-[.16em] uppercase">
                {dict.nav.explore.text}
              </span>
              <div className="grid gap-3 sm:grid-flow-col sm:grid-rows-3 sm:gap-x-12">
                {pages.map((page) => (
                  <span key={page.label} className="self-start">
                    <BracketLink
                      href={page.href}
                      label={page.label}
                      labelMark={page.mark}
                      markScale={0.9}
                      shift={4}
                      cursorLabel={page.cursorLabel}
                    />
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:min-w-[118px]">
              <span className="text-ink font-mono text-[10px] tracking-[.16em] uppercase">
                {dict.footer.elsewhere}
              </span>
              {elsewhere.map((link) => (
                <span key={link.label} className="self-start">
                  <BracketLink
                    href={link.href}
                    label={link.label}
                    labelMark={link.mark}
                    markScale={0.9}
                    shift={4}
                    cursorLabel={link.cursorLabel}
                    cursorEgg={link.cursorEgg}
                  />
                </span>
              ))}
              <span className="self-start">
                <CopyLink
                  label={dict.footer.copyLink}
                  mark={dict.footer.copyLinkMark}
                  doneLabel={dict.footer.copied}
                  doneMark={dict.footer.copiedMark}
                  cursorLabel={dict.cursor.copyLink}
                />
              </span>
            </div>
            <div className="flex flex-col gap-3 sm:min-w-[118px]">
              <span className="text-ink font-mono text-[10px] tracking-[.16em] uppercase">
                {dict.footer.time}
              </span>
              {CLOCKS.map((clock) => (
                <LocalClock
                  key={clock.timeZone}
                  label={clock.label}
                  timeZone={clock.timeZone}
                  cursorLabel={dict.cursor.clocks[clock.timeZone]}
                  cursorSlots={dict.cursor.timeThere}
                  cursorNight={dict.cursor.everyoneAsleep}
                  className="text-seal font-brush self-start py-0.5 text-[22px] leading-none [filter:url(#brktRoughSmall)]"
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
            {dict.footer.copyright.map((part, i) => (
              <Fragment key={part}>
                {i > 0 && " · "}
                <span data-cursor-label={dict.cursor.copyright[i]}>
                  {/* The year comes from the clock, so it never goes stale in January. */}
                  {part.replace(YEAR_TOKEN, String(new Date().getFullYear()))}
                </span>
              </Fragment>
            ))}
            {" · "}
            {/* Set apart as a link, because this is the one part of the strip
                somebody may actually be looking for. */}
            <Link
              href={localePath(locale, PRIVACY_PATH)}
              data-cursor-label={dict.cursor.privacy}
              className="hover:text-seal underline decoration-dotted underline-offset-4 transition-colors"
            >
              {dict.legal.privacy}
            </Link>
            {" · "}
            <Link
              href={localePath(locale, IMPRESSUM_PATH)}
              data-cursor-label={dict.cursor.impressum}
              className="hover:text-seal underline decoration-dotted underline-offset-4 transition-colors"
            >
              {dict.legal.impressum}
            </Link>
            {" · "}
            <Link
              href={localePath(locale, CREDITS_PATH)}
              data-cursor-label={dict.cursor.credits}
              className="hover:text-seal underline decoration-dotted underline-offset-4 transition-colors"
            >
              {dict.legal.credits}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
