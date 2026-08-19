import { Hero } from "@/components/hero";
import { ProjectTeaserCard } from "@/components/project-teaser-card";
import { AboutSection } from "@/components/about-section";
import { caseStudies } from "@/lib/case-studies";

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="work" className="px-6 md:px-12 max-w-4xl mx-auto py-16">
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-60 mb-8">
          selected work
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((cs, i) => (
            <ProjectTeaserCard key={cs.slug} caseStudy={cs} delay={i * 0.05} />
          ))}
        </div>
      </section>
      <AboutSection />
    </main>
  );
}
