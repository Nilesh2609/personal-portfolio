"use client";

import { useState } from "react";
import { LocalClock } from "@/components/local-clock";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  const [revealed, setRevealed] = useState(false);

  return (
    <footer className="px-6 md:px-12 max-w-4xl mx-auto py-16 border-t border-warm-ink/10 flex flex-col gap-6">
      <div className="flex flex-wrap gap-6 font-terminal text-sm">
        <a
          href={`mailto:${SOCIAL_LINKS.email}`}
          className="hover:text-warm-accent"
        >
          email
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-warm-accent"
        >
          linkedin
        </a>
        <a href={SOCIAL_LINKS.resume} className="hover:text-warm-accent">
          resume
        </a>
      </div>
      <LocalClock />
      <Button
        type="button"
        variant="ghost"
        onClick={() => setRevealed((r) => !r)}
        className="font-terminal text-sm justify-start px-0 h-auto opacity-50 hover:opacity-100 hover:bg-transparent w-fit"
        aria-expanded={revealed}
      >
        {revealed
          ? "> thanks for scrolling all the way down. go build something."
          : "> "}
        <span className="inline-block w-2 h-4 bg-current animate-pulse align-middle ml-1" />
      </Button>
    </footer>
  );
}
