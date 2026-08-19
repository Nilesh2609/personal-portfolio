import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { CaseStudy } from "@/lib/case-studies";

export function ProjectTeaserCard({
  caseStudy,
  delay = 0,
}: {
  caseStudy: CaseStudy;
  delay?: number;
}) {
  return (
    <ScrollReveal delay={delay}>
      <Link
        href={`/work/${caseStudy.slug}`}
        className="group block border border-warm-ink/15 rounded-lg p-6 transition-colors hover:border-warm-accent hover:-translate-y-0.5 transition-transform"
      >
        <p className="font-terminal text-xs uppercase tracking-wide opacity-60 mb-2">
          {caseStudy.tags.join(" · ")}
        </p>
        <h3 className="text-xl font-medium mb-2 group-hover:text-warm-accent">
          {caseStudy.title}
        </h3>
        <p className="opacity-80">{caseStudy.oneLiner}</p>
      </Link>
    </ScrollReveal>
  );
}
