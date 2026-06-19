import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { portfolioProjects, getProjectBySlug } from "@/data/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: project.title,
    description: project.overview,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader
        title="Case Study"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-600">
              {project.categoryLabel}
            </p>
            <h1 className="mb-10 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {project.title}
            </h1>
          </AnimatedSection>

          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <AnimatedSection delay={0.1}>
                <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    priority
                  />
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <h2 className="mb-3 text-xl font-semibold text-slate-900">Project Overview</h2>
                <p className="text-slate-600 leading-relaxed">{project.overview}</p>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <h2 className="mb-3 text-xl font-semibold text-slate-900">The Challenge</h2>
                <p className="text-slate-600 leading-relaxed">{project.challenge}</p>
              </AnimatedSection>

              <AnimatedSection delay={0.25}>
                <h2 className="mb-3 text-xl font-semibold text-slate-900">Our Solution</h2>
                <p className="text-slate-600 leading-relaxed">{project.solution}</p>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <h2 className="mb-4 text-xl font-semibold text-slate-900">Results & Key Features</h2>
                <ul className="space-y-3">
                  {project.results.map((result) => (
                    <li key={result} className="flex items-start gap-3 text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-500" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Portfolio
              </Link>
            </div>

            <AnimatedSection delay={0.2} className="lg:col-span-1">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <h3 className="mb-6 border-b border-slate-200 pb-4 text-lg font-semibold text-slate-900">
                  Project Info
                </h3>
                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between border-b border-slate-200 pb-3">
                    <dt className="font-medium text-slate-700">Category</dt>
                    <dd className="text-slate-600">{project.categoryLabel}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-3">
                    <dt className="font-medium text-slate-700">Client</dt>
                    <dd className="text-slate-600 text-right">{project.client}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-3">
                    <dt className="font-medium text-slate-700">Tech Stack</dt>
                    <dd className="text-slate-600 text-right">{project.techStack}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-3">
                    <dt className="font-medium text-slate-700">Duration</dt>
                    <dd className="text-slate-600">{project.duration}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="font-medium text-slate-700">Status</dt>
                    <dd>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {project.status}
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
