export const siteConfig = {
  name: "atcAInfo",
  legalName: "Advance Technology Consultancy",
  fullName: "atcAInfo — Advance Technology Consultancy",
  tagline: "Enterprise AI & Database MCP Solutions",
  description:
    "atcAInfo (Advance Technology Consultancy) specialises in enterprise-grade AI chatbots, all-database Model Context Protocol (MCP) integrations, vector database deployments, intelligent data migrations, and real-time AI anomaly detection.",
  email: "support@atcainfo.com",
  phone: "0120 4971639",
  address: "F 338 Alpha II, Greater Noida, Uttar Pradesh - 201310",
  social: {
    twitter: "https://x.com/AtcAInfo",
    instagram: "https://www.instagram.com/atcainfo/",
    linkedin: "https://www.linkedin.com/in/atcai-atcai-210700387",
  },
};

/** Contact page on other routes; home page contact section anchor */
export function getContactHref(pathname: string): string {
  return pathname === "/" ? "/#contact" : "/contact";
}
