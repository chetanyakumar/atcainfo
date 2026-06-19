import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

const skills = [
  { label: "Database MCP & Vector DB Integration", value: 95 },
  { label: "AI Chatbot Development", value: 92 },
  { label: "Data Migration & Anomaly Detection", value: 90 },
];

export function About() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50">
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
              data migrations, and real-time anomaly detection — empowering organisations to
              operate smarter and scale faster.
            </p>
            <div className="space-y-5 mb-8">
              {skills.map((skill) => (
                <div key={skill.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-700">{skill.label}</span>
                    <span className="text-cyan-600 font-semibold">{skill.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 transition-all"
                      style={{ width: `${skill.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button href="/about">Learn More</Button>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/about.png"
                alt="About atcAInfo team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
