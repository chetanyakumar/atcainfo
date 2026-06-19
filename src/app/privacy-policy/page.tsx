import { PageHeader } from "@/components/layout/PageHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for atcAInfo — Advance Technology Consultancy.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
              <p className="text-sm text-slate-500">Last updated: June 2026</p>

              <h2 className="text-xl font-semibold text-slate-900">Introduction</h2>
              <p>
                {siteConfig.name} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates atcainfo.com.
                This Privacy Policy explains how we collect, use, and protect your personal
                information when you use our website and services.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Information We Collect</h2>
              <p>
                We may collect information you provide directly, including your name, email
                address, phone number, and message content when you contact us or subscribe to
                our newsletter.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">How We Use Your Information</h2>
              <p>
                We use your information to respond to enquiries, provide our consulting services,
                send newsletters (with your consent), and improve our website and offerings.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Data Security</h2>
              <p>
                We implement appropriate technical and organisational measures to protect your
                personal data against unauthorised access, alteration, disclosure, or destruction.
              </p>

              <h2 className="text-xl font-semibold text-slate-900">Contact Us</h2>
              <p>
                For privacy-related questions, contact us at{" "}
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
