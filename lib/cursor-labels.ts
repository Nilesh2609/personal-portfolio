import { CUSTOM_CURSOR } from "@/lib/constants";
import { LOCALES, type Locale } from "@/lib/i18n";
import {
  greeting,
  hourIn,
  isSmallHours,
  isWeekend,
  timeSlot,
} from "@/lib/time-of-day";
import { visitedWork } from "@/lib/visited-work";

/** Works a label out from the hovered element when the pointer arrives. An empty result falls back to its data-cursor-label. */
type LabelFn = (host: Element) => string;

const {
  labelAttribute,
  labelFnAttribute,
  labelAltAttribute,
  returnLabelAttribute,
  allSeenLabelAttribute,
  nightLabelAttribute,
  weekendLabelAttribute,
  slugAttribute,
  slugsAttribute,
  zoneAttribute,
  slotsAttribute,
  eggAttribute,
  eggLabelAttribute,
  eggs,
} = CUSTOM_CURSOR;

const read = (host: Element, name: string) => host.getAttribute(name) ?? "";

/** Every element the cursor can label. */
export const LABELLED = `[${labelAttribute}], [${labelFnAttribute}]`;

/** A language button's greeting, in that button's language. */
export const greetingLabelFn = (locale: Locale) => `greeting-${locale}`;
/** The part of the day in data-cursor-zone, as one of the four labels in data-cursor-slots, or data-cursor-label-night in the small hours. */
export const ZONE_TIME_LABEL_FN = "zone-time";
/** data-cursor-label-all-seen once every data-cursor-slugs page is read, else data-cursor-label-return once this one is. */
export const VISITED_WORK_LABEL_FN = "visited-work";
/** data-cursor-label-weekend on a Saturday or Sunday. */
export const WEEKEND_LABEL_FN = "weekend";
/** The data-cursor-label-locales entry for the language the page is not in, read from <html lang>. */
export const LANGUAGE_SWITCH_LABEL_FN = "language-switch";

export const cursorLabelFns: Record<string, LabelFn> = {
  [LANGUAGE_SWITCH_LABEL_FN]: (host) => {
    const to = LOCALES.find(
      (locale) => locale !== document.documentElement.lang,
    );
    const labels = JSON.parse(
      read(host, CUSTOM_CURSOR.localeLabelsAttribute) || "{}",
    ) as Partial<Record<Locale, string>>;
    return (to && labels[to]) || "";
  },
  ...Object.fromEntries(
    LOCALES.map((locale) => [
      greetingLabelFn(locale),
      () => greeting(locale, new Date().getHours()),
    ]),
  ),
  [ZONE_TIME_LABEL_FN]: (host) => {
    const zone = host.getAttribute(zoneAttribute);
    const slots = host.getAttribute(slotsAttribute);
    if (!zone || !slots) return "";
    const hour = hourIn(zone);
    return (
      (isSmallHours(hour) && read(host, nightLabelAttribute)) ||
      (JSON.parse(slots) as string[])[timeSlot(hour)]
    );
  },
  [VISITED_WORK_LABEL_FN]: (host) => {
    const visited = visitedWork();
    const all = JSON.parse(read(host, slugsAttribute) || "[]") as string[];
    if (all.length > 0 && all.every((slug) => visited.includes(slug))) {
      return read(host, allSeenLabelAttribute);
    }
    return visited.includes(read(host, slugAttribute))
      ? read(host, returnLabelAttribute)
      : "";
  },
  [WEEKEND_LABEL_FN]: (host) =>
    isWeekend() ? read(host, weekendLabelAttribute) : "",
};

/** Below the hover-count eggs: the second-look alt, then the label function, then the plain label. */
function baseLabelFor(host: Element, hovers: number): string {
  const alt = hovers > 1 ? host.getAttribute(labelAltAttribute) : null;
  const fn = host.getAttribute(labelFnAttribute);
  return (
    alt ||
    (fn && cursorLabelFns[fn]?.(host)) ||
    host.getAttribute(labelAttribute) ||
    ""
  );
}

/**
 * What the cursor remembers for one page session, all in one place: hovers
 * per element (and since its last click), the case study cards looked at, and
 * how often the strip turned up on its own. It decides every label below the
 * long-hover nudge, which the cursor applies on top.
 */
export class HoverMemory {
  private hovers = new WeakMap<Element, number>();
  private hoversSinceClick = new WeakMap<Element, number>();
  private cardsLookedAt = new Set<Element>();
  private toldToPick = false;
  private rests = 0;

  /** Counts a hover on an element and returns its label. */
  hover(host: Element): string {
    const hovers = (this.hovers.get(host) ?? 0) + 1;
    const sinceClick = (this.hoversSinceClick.get(host) ?? 0) + 1;
    this.hovers.set(host, hovers);
    this.hoversSinceClick.set(host, sinceClick);
    return this.egg(host, hovers, sinceClick) || baseLabelFor(host, hovers);
  }

  click(host: Element) {
    this.hoversSinceClick.delete(host);
    if (host.getAttribute(eggAttribute) !== eggs.caseStudy) return;
    this.cardsLookedAt.clear();
    this.toldToPick = false;
  }

  /** The label for the strip turning up on its own; its second appearance has had enough. */
  rest(first: string, second: string): string {
    this.rests += 1;
    return this.rests === 2 ? second : first;
  }

  private egg(host: Element, hovers: number, sinceClick: number): string {
    const label = read(host, eggLabelAttribute);
    switch (host.getAttribute(eggAttribute)) {
      case eggs.email:
        return sinceClick === 3 ? label : "";
      case eggs.resume:
        return hovers >= 3 ? label : "";
      case eggs.caseStudy: {
        for (const card of this.cardsLookedAt) {
          if (!card.isConnected) this.cardsLookedAt.delete(card);
        }
        const pick = !this.toldToPick && this.cardsLookedAt.size >= 2;
        this.cardsLookedAt.add(host);
        if (pick) this.toldToPick = true;
        return pick ? label : "";
      }
      default:
        return "";
    }
  }
}
