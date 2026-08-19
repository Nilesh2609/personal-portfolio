"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { CaseStudy } from "@/lib/case-studies";

const MotionLink = motion.create(Link);

export function ProjectTeaserCard({
  caseStudy,
  delay = 0,
}: {
  caseStudy: CaseStudy;
  delay?: number;
}) {
  return (
    <ScrollReveal delay={delay}>
      <MotionLink
        href={`/work/${caseStudy.slug}`}
        className="group block border border-warm-ink/15 rounded-lg p-6 transition-colors hover:border-warm-accent"
        whileHover={{ y: -4, rotate: -0.5 }}
        transition={{ duration: 0.2 }}
      >
        <p className="font-terminal text-xs uppercase tracking-wide opacity-70 mb-2">
          {caseStudy.tags.join(" · ")}
        </p>
        <h3 className="text-xl font-medium mb-2 group-hover:text-warm-accent">
          {caseStudy.title}
        </h3>
        <p className="opacity-80">{caseStudy.oneLiner}</p>
      </MotionLink>
    </ScrollReveal>
  );
}
