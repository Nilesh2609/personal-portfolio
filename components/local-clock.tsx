"use client";

import { useEffect, useState } from "react";
import { ZONE_TIME_LABEL_FN } from "@/lib/cursor-labels";

export function LocalClock({
  label,
  timeZone,
  cursorLabel,
  cursorSlots,
  cursorNight,
  className,
}: {
  label: string;
  timeZone: string;
  /** A fixed hover label. When set, cursorSlots is ignored. */
  cursorLabel?: string;
  /** Morning, day, evening and late labels, picked by this zone's hour at hover time. */
  cursorSlots?: readonly string[];
  /** Replaces the time-of-day label between 02:00 and 04:59 in this zone. */
  cursorNight?: string;
  className?: string;
}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const interval = setInterval(tick, 1000 * 30);
    return () => clearInterval(interval);
  }, [timeZone]);

  const byTime = !cursorLabel && cursorSlots;

  return (
    <span
      className={className}
      data-cursor-label={cursorLabel}
      data-cursor-label-fn={byTime ? ZONE_TIME_LABEL_FN : undefined}
      data-cursor-zone={byTime ? timeZone : undefined}
      data-cursor-slots={byTime ? JSON.stringify(cursorSlots) : undefined}
      data-cursor-label-night={byTime ? cursorNight : undefined}
    >
      {label}
      {time && ` · ${time}`}
    </span>
  );
}
