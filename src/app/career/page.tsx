import { PageHeader } from "@/components/layout/PageHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

const openings = [
  {
    title: "Senior AI Engineer",
    type: "Full-time",
    location: "Greater Noida / Remote",
    description:
      "Build enterprise RAG pipelines, LLM integrations, and vector search systems for global clients.",
  },
  {
    title: "Database & MCP Specialist",
    type: "Full-time",
    location: "Greater Noida / Remote",
    description:
      "Design and implement Model Context Protocol integrations across relational, NoSQL, and vector databases.",
  },
  {
    title: "Data Migration Consultant",
    type: "Contract",
    location: "Remote",
    description:
      "Lead zero-downtime migrations, schema mapping, and post-migration validation for enterprise data platforms.",
  },
];

export const metadata = {
  title: "Career",
  description: "Join atcAInfo — Advance Technology Consultancy. Explore career opportunities in AI and enterprise data.",
};

export default function CareerPage() {
  return (
    <>
      <PageHeader
        title="Career"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Career" },
        ]}
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="mb-10 text-lg text-slate-600 leading-relaxed">
              Join {siteConfig.name} and help enterprises harness AI, MCP, and modern data
              infrastructure. We value curiosity, craftsmanship, and client impact.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {openings.map((job, i) => (
              <AnimatedSection key={job.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-cyan-200 hover:shadow-lg">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">{job.title}</h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {job.type} · {job.location}
                      </p>
                    </div>
                    <Button href="/contact" size="sm">Apply Now</Button>
                  </div>
                  <p className="mt-4 text-slate-600">{job.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3} className="mt-10 text-center">
            <p className="text-slate-600">
              Don&apos;t see a matching role? Email us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-cyan-600 hover:underline">
                {siteConfig.email}
              </a>
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
