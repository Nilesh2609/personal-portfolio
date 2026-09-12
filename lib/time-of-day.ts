import type { Locale } from "@/lib/i18n";

/** Morning, day, evening and late, as indexes into any four-part label list. */
export type TimeSlot = 0 | 1 | 2 | 3;

/** The part of the day an hour (0–23) falls in: 05–10 morning, 11–17 day, 18–21 evening, 22–04 late. */
export function timeSlot(hour: number): TimeSlot {
  if (hour >= 5 && hour < 11) return 0;
  if (hour >= 11 && hour < 18) return 1;
  if (hour >= 18 && hour < 22) return 2;
  return 3;
}

/** 02:00–04:59: late enough that a whole city is asleep. */
export function isSmallHours(hour: number): boolean {
  return hour >= 2 && hour < 5;
}

/** Saturday or Sunday in the visitor's own time zone. */
export function isWeekend(date = new Date()): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

/** The current hour (0–23) in an IANA time zone, read from the calendar so daylight saving is always right. */
export function hourIn(timeZone: string, date = new Date()): number {
  const hour = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    hourCycle: "h23",
  }).format(date);
  return Number(hour);
}

const GREETINGS: Record<Locale, readonly [string, string, string, string]> = {
  en: ["Morning", "Afternoon", "Evening", "You're up late"],
  de: ["Guten Morgen", "Guten Tag", "Guten Abend", "Noch wach?"],
};

export function greeting(locale: Locale, hour: number): string {
  return GREETINGS[locale][timeSlot(hour)];
}
