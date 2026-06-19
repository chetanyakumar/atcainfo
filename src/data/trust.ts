import { Shield, Award, Headphones, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const trustItems: TrustItem[] = [
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description:
      "Role-based access, encryption, and compliance-ready architectures built into every AI and data solution we deliver.",
  },
  {
    icon: Award,
    title: "Proven Delivery Track Record",
    description:
      "30+ enterprise projects across finance, retail, logistics, and education — from MCP integrations to zero-downtime migrations.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "24/7 technology support and ongoing partnership beyond launch, ensuring your systems stay resilient and optimised.",
  },
  {
    icon: CheckCircle2,
    title: "Client-First Approach",
    description:
      "Every solution is tailored to your business outcomes — measurable ROI, not generic templates or one-size-fits-all tooling.",
  },
];
