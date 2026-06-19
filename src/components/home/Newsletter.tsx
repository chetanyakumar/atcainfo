import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Newsletter() {
  return (
    <section className="bg-slate-900 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Newsletter"
            title="Stay Ahead in AI & Data"
            description="Subscribe for expert insights on Database MCPs, AI chatbot development, vector search, data migration best practices, and real-time anomaly detection."
            light
          />
          <NewsletterForm className="mx-auto max-w-md" />
        </AnimatedSection>
      </div>
    </section>
  );
}
