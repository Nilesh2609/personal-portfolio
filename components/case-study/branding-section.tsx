"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { BracketLink } from "@/components/ink/bracket-link";
import { MediaPlate } from "@/components/case-study/media-plate";
import { SUB_HEADING } from "@/components/case-study/primitives";
import type { CaseStudyTemplate } from "@/lib/case-study-template";

type Branding = NonNullable<CaseStudyTemplate["branding"]>;

export function BrandingSection({ branding }: { branding: Branding }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="flex flex-col gap-5">
      <SectionHeading label={branding.label} weight="medium" />
      <div className="-ml-1 self-start">
        <BracketLink label={branding.toggle} onClick={() => setOpen(!open)} />
      </div>
      {open && (
        <div className="flex flex-col gap-5">
          <h2 className={SUB_HEADING}>{branding.heading}</h2>
          {branding.media && <MediaPlate media={branding.media} />}
        </div>
      )}
    </section>
  );
}
