"use client";

import { useEffect, useState } from "react";

export function LocalClock({
  label,
  timeZone,
  className,
}: {
  label: string;
  timeZone: string;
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

  return (
    <span className={className}>
      {label}
      {time && ` · ${time}`}
    </span>
  );
}
