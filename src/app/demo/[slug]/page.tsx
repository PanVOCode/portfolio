import { notFound } from "next/navigation";
import { DemoLanding } from "@/components/demo-landing";
import { demoCaseBySlug, demoCases } from "@/data/demo-cases";

type DemoCasePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return demoCases.map((demo) => ({ slug: demo.slug }));
}

export default async function DemoCasePage({ params }: DemoCasePageProps) {
  const { slug } = await params;
  const demo = demoCaseBySlug[slug];

  if (!demo) {
    notFound();
  }

  return (
    <DemoLanding
      slug={demo.slug}
      projectName={demo.title}
      niche={demo.niche}
      category={demo.category}
      headline={demo.headline}
      subheadline={demo.subheadline}
      points={demo.points}
      metric={demo.metric}
      asciiWireframe={demo.asciiWireframe}
      backgroundPlan={demo.backgroundPlan}
    />
  );
}
