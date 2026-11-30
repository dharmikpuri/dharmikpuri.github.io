import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import CaseStudyView from "@/components/CaseStudyView";
import { caseStudies } from "@/data/caseStudies";
import { profile, projects } from "@/data/portfolio";

// Static export: only the case studies listed in the data exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

function find(slug: string) {
  const index = caseStudies.findIndex((s) => s.slug === slug);
  if (index < 0) return null;
  const study = caseStudies[index];
  const project = projects.find((p) => p.title === study.project);
  if (!project) return null;
  return { study, project, index };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  const title = `${found.project.title} case study — ${profile.name}`;
  return {
    title,
    description: found.study.lead,
    alternates: { canonical: `/work/${slug}/` },
    openGraph: { type: "article", url: `/work/${slug}/`, title, description: found.study.lead, images: [found.project.image] },
    twitter: { card: "summary_large_image", title, description: found.study.lead, images: [found.project.image] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const nextStudy = caseStudies.find((s) => s.slug === found.study.next) ?? caseStudies[0];
  const nextProject = projects.find((p) => p.title === nextStudy.project);

  return (
    <>
      <Navbar />
      <CaseStudyView
        study={found.study}
        project={found.project}
        index={found.index}
        next={{ slug: nextStudy.slug, title: nextProject?.title ?? nextStudy.project, kicker: nextStudy.kicker }}
      />
      <Footer />
    </>
  );
}
