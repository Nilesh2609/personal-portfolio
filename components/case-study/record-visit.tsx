"use client";

import { useEffect } from "react";
import { rememberVisit } from "@/lib/visited-work";

/** Notes that this case study has been read, so its card can greet a return visit. */
export function RecordVisit({ slug }: { slug: string }) {
  useEffect(() => rememberVisit(slug), [slug]);
  return null;
}
