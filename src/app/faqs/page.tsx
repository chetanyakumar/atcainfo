import { PageHeader } from "@/components/layout/PageHeader";
import { FaqAccordion } from "@/components/faqs/FaqAccordion";

export const metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about atcAInfo AI chatbots, Database MCP integrations, data migration, and enterprise IT consulting.",
};

export default function FAQsPage() {
  return (
    <>
      <PageHeader
        title="FAQs"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
