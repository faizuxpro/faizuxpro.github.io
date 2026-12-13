import { notFound } from "next/navigation";
import { WORK, neighbours, workBySlug } from "@/data/work";
import { GuestnixCaseStudy } from "@/components/GuestnixCaseStudy";
import { XitPlanCaseStudy } from "@/components/XitPlanCaseStudy";
import { LocArtCaseStudy } from "@/components/LocArtCaseStudy";
import { ScheduleUsCaseStudy } from "@/components/ScheduleUsCaseStudy";
import { MusawwirCaseStudy } from "@/components/MusawwirCaseStudy";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";

export function generateStaticParams() {
  return [...WORK.map((w) => ({ slug: w.slug })), { slug: "urducanvas" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workBySlug(slug);
  if (!w) return { title: "Project not found — Faizul Hassan" };
  return {
    title: `${w.title} — Faizul Hassan`,
    description: w.summary,
    openGraph: { title: `${w.title} — Faizul Hassan`, description: w.summary, images: [`/images/covers/${w.cover}.webp`] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workBySlug(slug);
  if (!w) notFound();
  const near = neighbours(w.slug);
  // Only plain text: part of the navigation runs in the browser and cannot receive the icons in the full entry.
  const [prev, next] = [near.prev, near.next].map(({ slug, title, kind }) => ({ slug, title, kind }));

  if (w.slug === "guestnix") return <GuestnixCaseStudy prevProject={prev} nextProject={next} />;
  if (w.slug === "locart-stylist") return <LocArtCaseStudy prevProject={prev} nextProject={next} />;
  if (w.slug === "xitplan") return <XitPlanCaseStudy prevProject={prev} nextProject={next} />;
  if (w.slug === "responsive-webapp") return <ScheduleUsCaseStudy prevProject={prev} nextProject={next} />;
  if (w.slug === "musawwir-ai") return <MusawwirCaseStudy prevProject={prev} nextProject={next} />;
  return <ProjectCaseStudy work={w} prev={prev} next={next} />;
}
