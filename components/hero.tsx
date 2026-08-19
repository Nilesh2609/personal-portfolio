import { ScrollReveal } from "@/components/scroll-reveal";
import { StatusLine } from "@/components/status-line";
import { SITE_TAGLINE, LOCATION_LABEL } from "@/lib/constants";

export function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center gap-6 px-6 md:px-12 max-w-4xl mx-auto">
      <ScrollReveal>
        <p className="font-terminal text-sm uppercase tracking-wide opacity-70">
          {LOCATION_LABEL}
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <h1 className="text-4xl md:text-6xl font-medium leading-tight">
          I design products, then I stay to build them.
        </h1>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <p className="text-lg md:text-xl opacity-80 max-w-xl">
          {SITE_TAGLINE} Four-plus years across hospitality tech, e-commerce,
          and B2B SaaS — plus a growing pile of AI-built side projects.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.3}>
        <StatusLine />
      </ScrollReveal>
    </section>
  );
}
