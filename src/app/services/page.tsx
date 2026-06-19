import { PageHeader } from "@/components/layout/PageHeader";
import { Services } from "@/components/home/Services";
import { Newsletter } from "@/components/home/Newsletter";

export const metadata = {
  title: "Services | AI Chatbots, DB MCP & Data Migration",
  description:
    "atcAInfo delivers enterprise AI chatbots, all-database MCP integrations, intelligent data migration, and real-time anomaly detection services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <Services showAll />
      <Newsletter />
    </>
  );
}
