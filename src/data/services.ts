import {
  Bot,
  Database,
  GitBranch,
  AlertTriangle,
  Settings,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "database-mcp",
    title: "Database MCP Integration",
    description:
      "End-to-end MCP setup for PostgreSQL, MySQL, MongoDB, Cassandra, Pinecone, Weaviate and more — enabling AI to query any database natively.",
    icon: Database,
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbot Development",
    description:
      "Enterprise chatbots powered by LLMs and vector databases, delivering context-aware responses grounded in your live business data.",
    icon: Bot,
  },
  {
    id: "vector-db",
    title: "Vector Database Solutions",
    description:
      "Design and deployment of vector stores — Pinecone, pgvector, Weaviate, Qdrant — for semantic search and AI-powered data retrieval.",
    icon: Layers,
  },
  {
    id: "data-migration",
    title: "Data Migration Services",
    description:
      "Zero-downtime, schema-aware migrations across cloud and on-premise databases with full validation, rollback strategies, and post-migration audits.",
    icon: GitBranch,
  },
  {
    id: "anomaly-detection",
    title: "AI Anomaly Detection",
    description:
      "Real-time ML-powered anomaly detection on live data streams — catch fraud, system failures, and data outliers before they escalate.",
    icon: AlertTriangle,
  },
  {
    id: "it-consulting",
    title: "Enterprise IT Consulting",
    description:
      "Strategic advisory and hands-on delivery for enterprise AI infrastructure, data architecture, and MCP ecosystem design at scale.",
    icon: Settings,
  },
];

export const features = [
  {
    title: "Database MCP Solutions",
    description:
      "Native Model Context Protocol integrations across all major databases — relational, NoSQL, graph, and vector — for seamless enterprise AI connectivity.",
    icon: Database,
  },
  {
    title: "AI-Powered Chatbots",
    description:
      "LLM-driven enterprise chatbots grounded in your live data via RAG pipelines and vector databases, delivering accurate and context-aware responses.",
    icon: Bot,
  },
  {
    title: "Real-Time Anomaly Detection",
    description:
      "AI-driven pipelines that monitor enterprise data streams on the fly, detecting fraud, failures, and outliers before they impact your operations.",
    icon: AlertTriangle,
  },
];
