import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Features } from "@/components/home/Features";
import { Trust } from "@/components/home/Trust";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

const skills = [
  { label: "Database MCP & Vector DB Integration", value: 95 },
  { label: "AI Chatbot Development", value: 92 },
  { label: "Data Migration & Anomaly Detection", value: 90 },
];

export const metadata = {
  title: "About Us | AI & Database MCP Solutions",
  description:
    "atcAInfo is a specialist IT consultancy delivering enterprise-grade AI solutions, Database MCP integrations, and real-time anomaly detection.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />
      <Features />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection>
              <SectionHeading
                eyebrow="About Us"
                title="Enterprise AI & Database MCP Specialists"
                align="left"
                className="mb-8"
              />
              <p className="mb-8 text-slate-600 leading-relaxed">
                {siteConfig.name} is a specialist IT consultancy delivering enterprise-grade AI
                solutions, Database MCP integrations, intelligent chatbot platforms, seamless
                data migrations, and real-time AI anomaly detection — empowering organisations
                to operate smarter and scale faster.
              </p>
              <div className="space-y-5 mb-8">
                {skills.map((skill) => (
                  <div key={skill.label}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-700">{skill.label}</span>
                      <span className="font-semibold text-cyan-600">{skill.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <Button href="/services">Explore Services</Button>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/about.png"
                  alt="About atcAInfo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      <Trust />
    </>
  );
}
