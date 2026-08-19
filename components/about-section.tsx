import { ScrollReveal } from "@/components/scroll-reveal";

export function AboutSection() {
  return (
    <section id="about" className="px-6 md:px-12 max-w-3xl mx-auto py-16">
      <ScrollReveal>
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-70 mb-6">
          about
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="text-lg md:text-xl leading-relaxed mb-4">
          I&apos;ve spent the last few years designing across hospitality
          tech, e-commerce, and B2B SaaS — three very different businesses
          that all taught me the same thing: a good design dies in a backlog
          if nobody builds it fast enough to matter.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <p className="text-lg md:text-xl leading-relaxed mb-4">
          So I learned to build. Figma and design systems are still home
          base, but I ship real, working software with AI-assisted tools —
          Claude Code, Cursor, Lovable, Replit — when a prototype needs to
          stop being a prototype.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.3}>
        <p className="text-lg md:text-xl leading-relaxed">
          I&apos;m currently finishing a Master&apos;s in UX Management at
          PFH Göttingen, and looking for what&apos;s next in the European
          market.
        </p>
      </ScrollReveal>
    </section>
  );
}
