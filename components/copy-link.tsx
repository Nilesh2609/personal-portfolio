"use client";

import { useState } from "react";
import { BracketLink } from "@/components/ink/bracket-link";
import { COPY_FEEDBACK_MS } from "@/lib/constants";
import type { BrushText } from "@/lib/i18n";

export function CopyLink({
  label,
  mark,
  doneLabel,
  doneMark,
  cursorLabel,
}: {
  label: string;
  mark: BrushText;
  doneLabel: string;
  doneMark: BrushText;
  cursorLabel: string;
}) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.origin);
    } catch {
      return;
    }
    setDone(true);
    setTimeout(() => setDone(false), COPY_FEEDBACK_MS);
  }

  return (
    <BracketLink
      onClick={copy}
      label={done ? doneLabel : label}
      labelMark={done ? doneMark : mark}
      markScale={0.9}
      shift={4}
      cursorLabel={cursorLabel}
    />
  );
}
