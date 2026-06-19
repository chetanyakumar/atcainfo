import { PageHeader } from "@/components/layout/PageHeader";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: "Contact Us | Get in Touch",
  description:
    "Contact atcAInfo for AI chatbot development, Database MCP integration, data migration, and anomaly detection solutions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <ContactSection layout="centered" />
    </>
  );
}
