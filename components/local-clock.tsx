"use client";

import { useEffect, useState } from "react";
import { TIMEZONE, LOCATION_LABEL } from "@/lib/constants";

export function LocalClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const interval = setInterval(tick, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <span className="font-terminal text-sm opacity-70">
      {LOCATION_LABEL} · {time} local
    </span>
  );
}
