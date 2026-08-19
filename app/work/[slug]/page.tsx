import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) return {};
  return { title: caseStudy.title, description: caseStudy.oneLiner };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) notFound();

  return (
    <main className="px-6 md:px-12 max-w-3xl mx-auto py-16">
      <Link
        href="/#work"
        className="font-terminal text-sm opacity-70 hover:text-warm-accent"
      >
        {"< back to work"}
      </Link>
      <p className="font-terminal text-xs uppercase tracking-wide opacity-70 mt-8">
        {caseStudy.tags.join(" · ")}
      </p>
      <h1 className="text-3xl md:text-5xl font-medium mt-2 mb-4">
        {caseStudy.title}
      </h1>
      <p className="font-terminal text-warm-accent mb-12">
        {caseStudy.metric}
      </p>

      <section className="mb-8">
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-70 mb-2">
          problem
        </h2>
        <p className="text-lg opacity-90">{caseStudy.problem}</p>
      </section>

      <section className="mb-8">
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-70 mb-2">
          approach
        </h2>
        <p className="text-lg opacity-90">{caseStudy.approach}</p>
      </section>

      <section>
        <h2 className="font-terminal text-sm uppercase tracking-wide opacity-70 mb-2">
          outcome
        </h2>
        <p className="text-lg opacity-90">{caseStudy.outcome}</p>
      </section>
    </main>
  );
}
