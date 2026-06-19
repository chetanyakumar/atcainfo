import Link from "next/link";
import { Clock } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Coming Soon",
  description: "This page is coming soon. Visit atcAInfo for enterprise AI and data solutions.",
};

export default function ComingSoonPage() {
  return (
    <>
      <PageHeader
        title="Coming Soon"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Coming Soon" },
        ]}
      />
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
          <AnimatedSection>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
              <Clock className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">We&apos;re working on this</h2>
            <p className="mt-4 text-slate-600">
              This section is under development. Check back soon or reach out if you need
              assistance right away.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/">Back to Home</Button>
              <Button href="/contact" variant="outline">Contact Us</Button>
            </div>
            <p className="mt-8 text-sm text-slate-500">
              Need help now? Visit our{" "}
              <Link href="/faqs" className="text-cyan-600 hover:underline">
                FAQs
              </Link>
              .
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
