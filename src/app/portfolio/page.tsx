import { PageHeader } from "@/components/layout/PageHeader";
import { Portfolio } from "@/components/home/Portfolio";

export const metadata = {
  title: "Portfolio | AI & Database MCP Case Studies",
  description:
    "Explore atcAInfo project portfolio: enterprise AI chatbots, Database MCP integrations, vector database deployments, and real-time anomaly detection systems.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portfolio"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />
      <Portfolio />
    </>
  );
}
