"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { BracketLink } from "@/components/ink/bracket-link";
import { MediaPlate } from "@/components/case-study/media-plate";
import { StatementHeading } from "@/components/case-study/primitives";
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
          <StatementHeading
            text={branding.heading}
            emphasis={branding.emphasis}
          />
          {branding.media && <MediaPlate media={branding.media} />}
        </div>
      )}
    </section>
  );
}
