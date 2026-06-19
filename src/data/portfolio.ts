export type PortfolioCategory = "ai-chatbots" | "db-mcp-migration";

export interface PortfolioProject {
  slug: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  image: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  client: string;
  techStack: string;
  duration: string;
  status: "Completed" | "In Progress";
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "enterprise-rag-chatbot",
    title: "Enterprise RAG Chatbot on PostgreSQL + pgvector",
    category: "ai-chatbots",
    categoryLabel: "AI & Chatbots",
    image: "/images/portfolio-1.jpg",
    overview:
      "Developed an enterprise-grade Retrieval-Augmented Generation (RAG) chatbot using pgvector for high-performance semantic search over corporate policy and customer document stores. The chatbot answers complex queries with context-aware, source-cited, and accurate information, reducing support ticket volume by 40%.",
    challenge:
      "Relational database constraints, indexing large amounts of high-dimensional vectors, and ensuring strict role-based access control to private company policies was a major roadblock. Integrating generative LLMs with structured databases required consistent security guards and fast response execution under high traffic load.",
    solution:
      "Implemented pgvector indexing (HNSW) inside PostgreSQL to perform real-time vector search across document fragments. Built an LLM-based query parsing agent using LangChain, and integrated Active Directory (LDAP) for user role-based document retrieval filtering to prevent data leakage.",
    results: [
      "95% accuracy in context retrieval and answer generation.",
      "Average query response latency under 1.5 seconds under load.",
      "Active Directory role-based access control protecting confidential documents.",
    ],
    client: "Global Financial Services",
    techStack: "PostgreSQL, pgvector, Python, OpenAI",
    duration: "4 Months",
    status: "Completed",
  },
  {
    slug: "multi-db-mcp-integration",
    title: "Multi-DB MCP Integration: Oracle, MongoDB & Cassandra",
    category: "db-mcp-migration",
    categoryLabel: "DB MCP & Migration",
    image: "/images/portfolio-2.jpg",
    overview:
      "Integrated three disparate database systems (Oracle for transactional databases, MongoDB for flexible product catalog data, and Apache Cassandra for real-time IoT and supply chain history) under a unified Model Context Protocol (MCP) server. This allowed LLM agents to query relational, document-based, and column-family stores concurrently via standard tools.",
    challenge:
      "Heterogeneous database paradigms, query translation latency, schema reconciliation, and dynamic tool definitions for LLMs represented significant obstacles. Each database system required custom client drivers and schema mapping structures, while maintaining transactional safety and speed.",
    solution:
      "Designed a lightweight multi-database adapter layer that exposes standard schemas and maps natural-language intent-based tools to native SQL, MQL (MongoDB Query Language), and CQL (Cassandra Query Language) commands. The MCP server resolves queries concurrently, caching recurring schemas to boost performance.",
    results: [
      "Seamless natural-language-to-SQL/NoSQL query translation and validation.",
      "Unified query endpoint routing queries to correct engines automatically.",
      "50% decrease in manual report compilation time for database operations.",
    ],
    client: "Logistics & Supply Chain Inc",
    techStack: "Model Context Protocol, Oracle, MongoDB, Cassandra",
    duration: "5 Months",
    status: "Completed",
  },
  {
    slug: "real-time-anomaly-detection",
    title: "Real-Time Anomaly Detection on Financial Data Streams",
    category: "ai-chatbots",
    categoryLabel: "AI & Chatbots",
    image: "/images/portfolio-3.jpg",
    overview:
      "Built a low-latency machine learning pipeline to detect anomalous behaviors and fraudulent activity on real-time transaction streams. The system ingests transactions, updates graph embedding contexts in Redis, and scores activity in less than 50ms, helping security teams stay ahead of threats.",
    challenge:
      "Extremely low latency requirements, high stream throughput, and complex, rapidly evolving fraud patterns made traditional batch-processing methods obsolete. The system needed to analyze and flag anomalous events without interrupting the millisecond transactional window.",
    solution:
      "Implemented an online streaming anomaly detection model with real-time feature stores powered by Redis. Transaction streams were managed using Apache Kafka, feeding into custom PyTorch autoencoders designed to calculate reconstruction error metrics dynamically.",
    results: [
      "80% reduction in average incident response times.",
      "False positive rate kept under 1.2% using dynamic thresholds.",
      "Robust streaming ingestion processing up to 5,000 transactions per second.",
    ],
    client: "Capital Ventures Bank",
    techStack: "Python, Kafka, PyTorch, Redis",
    duration: "6 Months",
    status: "Completed",
  },
  {
    slug: "zero-downtime-migration",
    title: "Zero-Downtime Migration: Legacy SQL to Cloud Data Warehouse",
    category: "db-mcp-migration",
    categoryLabel: "DB MCP & Migration",
    image: "/images/portfolio-4.jpg",
    overview:
      "Designed and executed a zero-downtime, schema-aware migration of 5TB+ transactional retail data from legacy on-premises SQL Server instances to a Snowflake Cloud Data Warehouse. Built validation, replication, and instant fallback pipelines to guarantee business continuity.",
    challenge:
      "Large data volume, continuous transactional updates during the migration, and schema mapping mismatches between SQL Server and Snowflake presented severe risks. Any downtime during operations would directly impact sales channels and customer trust.",
    solution:
      "Used AWS Database Migration Service (DMS) for continuous data replication, and wrote custom data validation scripts in Python to run schema and row audits in parallel. Implemented dual-write logic in the application layer to verify consistency before final cutover.",
    results: [
      "100% data integrity verified with automated checksum reconciliation.",
      "Absolute zero downtime recorded during the database switchover.",
      "Analytical query execution times in Snowflake improved by 10x.",
    ],
    client: "Retail Giant Corp",
    techStack: "SQL Server, AWS DMS, Snowflake, Python",
    duration: "3 Months",
    status: "Completed",
  },
  {
    slug: "vector-search-weaviate",
    title: "Vector Search Platform with Weaviate & LLM Integration",
    category: "ai-chatbots",
    categoryLabel: "AI & Chatbots",
    image: "/images/portfolio-5.jpg",
    overview:
      "Created a semantic search and recommendations backend for educational course content. By embedding text, slides, and video transcripts into a Weaviate vector database, users can search for conceptual topics and receive exact time-stamped video fragments matching their query context.",
    challenge:
      "Processing multi-modal educational assets, segmenting video transcripts, and producing fast recommendations was a significant engineering hurdle. The platform needed to parse hours of audio/video files daily and map semantic contexts accurately.",
    solution:
      "Developed a parser pipeline using PyTorch for speech-to-text conversion, chunked transcribing, and Weaviate semantic search endpoints. Integrated Cohere API for contextual re-ranking of results to present the most relevant segment first.",
    results: [
      "Over 85% search satisfaction reported by students.",
      "Average search execution time reduced to 200ms.",
      "Time-stamped deep linking to video fragments for precise learning.",
    ],
    client: "E-Learning Online Academies",
    techStack: "Weaviate, Cohere API, Python, Node.js",
    duration: "3 Months",
    status: "Completed",
  },
  {
    slug: "pinecone-recommendation-engine",
    title: "Pinecone Vector DB for E-Commerce Recommendation Engine",
    category: "db-mcp-migration",
    categoryLabel: "DB MCP & Migration",
    image: "/images/portfolio-6.jpg",
    overview:
      "Designed a real-time similarity search engine that indexes product images and descriptions using a fine-tuned vision-language model. Embeddings are stored in Pinecone to query similar items instantly, offering accurate \"Shop the Look\" recommendations for online shoppers.",
    challenge:
      "Index scalability for over 1 million SKUs, real-time product status updates (availability, pricing changes), and maintaining a latency of under 100ms under high concurrent search loads were key requirements for integration.",
    solution:
      "Built a serverless FastAPI microservice integrated with Pinecone vector DB. Handled database index queries with metadata filtering tags to exclude out-of-stock items dynamically, eliminating search result mismatch.",
    results: [
      "Click-through rates (CTR) on recommended items rose by 22%.",
      "Average order value (AOV) increased by 14% on desktop and mobile.",
      "Response time kept consistently below 100ms under peak load tests.",
    ],
    client: "Prime Cart Online",
    techStack: "Pinecone, FastAPI, PyTorch, AWS",
    duration: "4 Months",
    status: "Completed",
  },
];

export const portfolioFilters = [
  { id: "all", label: "All" },
  { id: "ai-chatbots", label: "AI & Chatbots" },
  { id: "db-mcp-migration", label: "DB MCP & Migration" },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
