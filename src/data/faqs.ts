export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: "what-is-mcp",
    question: "What is Database MCP and why does my business need it?",
    answer:
      "Model Context Protocol (MCP) is a standard that lets AI agents securely query and interact with your databases using natural language. atcAInfo builds MCP integrations so your chatbots and AI workflows can access live business data without brittle custom connectors.",
  },
  {
    id: "chatbot-timeline",
    question: "How long does it take to build an enterprise AI chatbot?",
    answer:
      "Typical enterprise RAG chatbot projects take 3–6 months depending on data volume, security requirements, and integration complexity. We provide phased delivery so you can launch a pilot quickly and scale to production.",
  },
  {
    id: "data-migration",
    question: "Can you migrate our data without downtime?",
    answer:
      "Yes. We specialise in zero-downtime migrations using continuous replication, dual-write validation, and automated checksum audits. Our recent retail migration moved 5TB+ with no service interruption.",
  },
  {
    id: "vector-databases",
    question: "Which vector databases do you support?",
    answer:
      "We work with Pinecone, pgvector, Weaviate, Qdrant, and other vector stores. We help you choose the right platform based on scale, latency, cost, and your existing infrastructure.",
  },
  {
    id: "anomaly-detection",
    question: "How does real-time anomaly detection work?",
    answer:
      "We build streaming pipelines that ingest live data (transactions, logs, IoT streams), score events with ML models in milliseconds, and alert your teams before issues escalate. Typical deployments use Kafka, Redis, and PyTorch.",
  },
  {
    id: "industries",
    question: "What industries do you serve?",
    answer:
      "We serve finance, retail, logistics, e-commerce, education, and other data-intensive sectors. Our solutions are designed for enterprise scale, security, and compliance requirements.",
  },
  {
    id: "getting-started",
    question: "How do we get started with atcAInfo?",
    answer:
      "Contact us through our form or email support@atcainfo.com. We'll schedule a discovery call to understand your goals, assess your data architecture, and propose a tailored roadmap.",
  },
  {
    id: "support",
    question: "Do you offer ongoing support after project delivery?",
    answer:
      "Yes. We provide 24/7 technology support, monitoring, model retraining, and infrastructure optimisation as part of our long-term partnership model.",
  },
];
