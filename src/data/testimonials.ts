export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "atcAInfo delivered a production-ready MCP integration for our Oracle and MongoDB clusters in record time. The AI chatbot now serves 10,000 daily queries with full context awareness.",
    name: "Liam Henderson",
    role: "Director of Engineering, FinTech Group",
    image: "/images/testimonial-1.jpg",
  },
  {
    id: "2",
    quote:
      "Their real-time anomaly detection pipeline reduced our incident response time by 80%. The atcAInfo team truly understands enterprise-scale AI deployment.",
    name: "Sarah Jenkins",
    role: "Head of Security, PaySafe Inc",
    image: "/images/testimonial-2.jpg",
  },
  {
    id: "3",
    quote:
      "We migrated 5TB of legacy data to a modern vector-enabled architecture with zero downtime. atcAInfo handled every edge case flawlessly.",
    name: "Carlos Mendez",
    role: "VP of Operations, LogiRoute",
    image: "/images/testimonial-3.jpg",
  },
];
