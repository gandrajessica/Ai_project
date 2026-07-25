export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  description: string;
  requirements: string[];
  tags: string[];
  createdAt: string;
}

export let initialJobs: Job[] = [
  {
    id: "1",
    title: "Software Developer (Onsite)",
    company: "Globalco Dev",
    location: "Hyderabad, India",
    type: "Full-time",
    category: "Frontend",
    salary: "₹12,000,000 - ₹18,000,000 / yr",
    description: "Building enterprise AI solutions using Next.js, React, and automated CI/CD pipelines.",
    requirements: ["2+ years React/Next.js experience", "Strong understanding of CI/CD & AI tools", "Based in or willing to relocate to Hyderabad"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "CI/CD"],
    createdAt: "2026-07-20"
  },
  {
    id: "2",
    title: "Backend Platform Engineer",
    company: "CloudScale Systems",
    location: "Remote",
    type: "Full-time",
    category: "Backend",
    salary: "$110,000 - $140,000 / yr",
    description: "Architecting microservices, database schemas, and serverless workflows on AWS.",
    requirements: ["Node.js / Go", "PostgreSQL database design", "Docker & Kubernetes"],
    tags: ["Node.js", "PostgreSQL", "Docker", "AWS"],
    createdAt: "2026-07-22"
  },
  {
    id: "3",
    title: "AI Integration Engineer",
    company: "FutureTech Innovations",
    location: "Hyderabad, India",
    type: "Contract",
    category: "AI/ML",
    salary: "₹15,000,000 / yr",
    description: "Leveraging LLMs, RAG architectures, and AI SDKs to build enterprise search platforms.",
    requirements: ["Python or TypeScript", "Experience with OpenAI / Anthropic API", "Vector databases (Pinecone/Supabase)"],
    tags: ["Python", "OpenAI", "LangChain", "Next.js"],
    createdAt: "2026-07-24"
  }
];
