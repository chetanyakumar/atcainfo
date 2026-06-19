import { PageHeader } from "@/components/layout/PageHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for atcAInfo — Advance Technology Consultancy.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="space-y-6 text-slate-600">
              <p className="text-sm text-slate-500">Last updated: June 2026</p>

              <h2 className="text-xl font-semibold text-slate-900">Agreement to Terms</h2>
              <p>
                By accessing atcainfo.com, you agree to be bound by these Terms and Conditions.
                If you disagree with any part of these terms, please do not use our website or
                services.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Services</h2>
              <p>
                {siteConfig.name} provides enterprise IT consulting services including AI chatbot
                development, Database MCP integrations, data migration, and anomaly detection.
                Specific deliverables and timelines are defined in individual client agreements.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and software, is
                the property of {siteConfig.name} or its licensors and is protected by applicable
                intellectual property laws.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Limitation of Liability</h2>
              <p>
                {siteConfig.name} shall not be liable for any indirect, incidental, special, or
                consequential damages arising from the use of our website or services.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
              <p>
                Questions about these Terms should be sent to{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-cyan-600 hover:underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
