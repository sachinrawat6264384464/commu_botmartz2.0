import { Course } from "@/types/academy";
import { adminDb, hasAdminCredentials } from "@/lib/firebase-admin";

export const staticCourses: Course[] = [
  {
    id: "forward-deployed-engineer",
    title: "Forward Deployed AI Engineer (FDE)",
    category: "Flagship AI Cohort",
    headline: "16-Week Live Production AI Engineering Cohort",
    shortDescription:
      "Master Hybrid RAG, LangGraph deterministic state machines, FastAPI, Qdrant, Docker, and real-world enterprise AI deployment.",
    description:
      "An intensive 16-week live cohort engineered to transform software developers and final-year CS builders into production Forward Deployed AI Engineers capable of shipping multi-agent systems with strict SLAs.",
    image: "/gallery/event-3.png",
    duration: "16 Weeks",
    totalHours: "120+ Hours",
    level: "Intermediate to Advanced",
    format: "Live Weekend + Mentored Sprints",
    cohort: "Cohort 2026",
    scheduleNote: "Live Weekend Sessions + Weekday Doubt Support",
    enrollmentStatus: "enrolling",
    basePrice: 24999,
    totalPrice: 24999,
    usdPrice: 499,
    priceINR: 24999,
    priceUSD: 499,
    originalPriceINR: 39999,
    originalPriceUSD: 799,
    maxSeats: 30,
    students: 18,
    seatsLeft: 12,
    badge: "Flagship Track",
    featured: true,
    instructor: "Soham Sharma",
    instructorTitle: "Founder & Principal AI Architect, Botmartz",
    instructorBio:
      "Built enterprise AI pipelines, multi-agent systems, and scalable RAG architectures across startups and GCCs.",
    instructorLinkedin: "https://www.linkedin.com/company/botmartz/",
    topics: [
      "Hybrid RAG & Reciprocal Rank Fusion",
      "LangGraph Deterministic State Machines",
      "FastAPI & Async Python Microservices",
      "Qdrant & pgvector Production Indexing",
      "LLM Observability, Evals & Guardrails",
      "Docker, CI/CD & Cloud Deployment",
    ],
    whatYouWillLearn: [
      "Architect and deploy production multi-agent RAG pipelines",
      "Implement deterministic LangGraph workflows with human-in-the-loop",
      "Benchmark retrieval precision, p95 latency, and token unit economics",
      "Defend full-stack AI architectures in live technical interviews",
    ],
    opportunities: [
      "Forward Deployed AI Engineer",
      "AI Systems Architect",
      "Applied LLM / RAG Engineer",
      "ML Platform Engineer",
    ],
    requirements: [
      "Basic Python and REST API familiarity",
      "Git & GitHub fundamentals",
      "Laptop with 8GB+ RAM",
    ],
    sections: [
      {
        id: "phase-1",
        title: "Phase 1: Foundations & Deterministic Python Systems",
        duration: "Weeks 1–4",
        topics: ["Async FastAPI", "Pydantic v2", "PostgreSQL & pgvector", "Dockerized Microservices"],
      },
      {
        id: "phase-2",
        title: "Phase 2: Hybrid RAG & Enterprise Search",
        duration: "Weeks 5–8",
        topics: ["Chunking Strategies", "BM25 + Dense RRF", "Qdrant Filtering", "Cross-Encoder Reranking"],
      },
      {
        id: "phase-3",
        title: "Phase 3: Agentic Orchestration with LangGraph",
        duration: "Weeks 9–12",
        topics: ["Cyclic State Graphs", "Tool Calling & Sandboxes", "Checkpointing & Memory", "Multi-Agent Handoffs"],
      },
      {
        id: "phase-4",
        title: "Phase 4: Production Evals, Guardrails & Capstone Defense",
        duration: "Weeks 13–16",
        topics: ["Automated Evals", "Prompt Injection Defense", "k6 Load Testing", "Live Capstone Demo"],
      },
    ],
    projects: [
      {
        title: "Enterprise Hybrid RAG Copilot",
        description: "Multi-tenant RAG engine with BM25 + dense vector RRF and citation verification.",
        techStack: ["FastAPI", "Qdrant", "LangGraph", "Docker"],
      },
      {
        title: "Autonomous Ops State-Machine Agent",
        description: "Deterministic LangGraph agent with tool-calling sandboxes and human-in-the-loop.",
        techStack: ["Python", "LangGraph", "PostgreSQL", "Redis"],
      },
    ],
    nextBatchDate: "Rolling Cohort — Applications Open",
  },
  {
    id: "workshop-weekend-rag-langgraph",
    title: "Weekend Hybrid RAG & LangGraph Sprint",
    category: "Weekend Lab",
    headline: "Hands-On 2-Day Production AI Workshop",
    shortDescription:
      "Build and deploy a live Hybrid RAG + LangGraph agent in one weekend with founder-led code walkthroughs.",
    description:
      "A focused weekend engineering lab covering Hybrid RAG, Reciprocal Rank Fusion, and stateful LangGraph agents from zero to deployed API.",
    image: "/gallery/event-6.png",
    duration: "2 Days (Weekend)",
    totalHours: "12 Hours",
    level: "All Builders",
    format: "Live Interactive Lab",
    cohort: "Weekend Sprint",
    enrollmentStatus: "enrolling",
    basePrice: 499,
    totalPrice: 499,
    usdPrice: 19,
    priceINR: 499,
    priceUSD: 19,
    originalPriceINR: 1499,
    originalPriceUSD: 49,
    maxSeats: 50,
    students: 32,
    badge: "Weekend Lab",
    featured: true,
    instructor: "Soham Sharma",
    instructorTitle: "Founder & Principal AI Architect, Botmartz",
    topics: ["Hybrid Search", "Qdrant", "LangGraph", "FastAPI"],
    whatYouWillLearn: [
      "Build Hybrid BM25 + Vector search with Reciprocal Rank Fusion",
      "Wire stateful tool-calling agents in LangGraph",
      "Deploy your working AI API live",
    ],
    opportunities: ["AI Builder", "RAG Developer"],
  },
  {
    id: "custom-ai-training",
    title: "Corporate & GCC AI Engineering Training (HTD)",
    category: "Enterprise / GCC",
    headline: "Custom Enterprise & Hire-Train-Deploy Programs",
    shortDescription:
      "Bespoke AI upskilling, GCC readiness, and Hire-Train-Deploy cohorts tailored to your organization's stack.",
    description:
      "Partner with Botmartz Academy to train engineering teams on production LLMs, secure RAG, internal AI copilots, and domain-specific agentic workflows.",
    image: "/gallery/event-11.png",
    duration: "4–12 Weeks (Custom)",
    totalHours: "Custom",
    level: "Enterprise Teams",
    format: "Hybrid / On-Site / Dedicated Remote",
    cohort: "Enterprise Custom",
    enrollmentStatus: "enrolling",
    basePrice: 0,
    totalPrice: 0,
    usdPrice: 0,
    priceINR: 0,
    priceUSD: 0,
    badge: "Enterprise / GCC",
    featured: true,
    instructor: "Botmartz Enterprise Team",
    instructorTitle: "AI Engineering & GCC Transformation",
    topics: [
      "Enterprise Private RAG & Security",
      "Agentic Workflow Automation",
      "Hire-Train-Deploy (HTD) Pipelines",
      "GCC AI Engineering Bootcamps",
    ],
    whatYouWillLearn: [
      "Upskill existing engineering teams on production AI",
      "Deploy internal knowledge & ops copilots safely",
      "Establish AI evaluation and governance standards",
    ],
    opportunities: ["Enterprise AI Teams", "GCC Engineering Centers"],
  },
];

export async function getCourses(): Promise<Course[]> {
  try {
    if (adminDb && hasAdminCredentials) {
      const snap = await adminDb.collection("academy_courses").get();
      if (!snap.empty) {
        return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as unknown as Course));
      }
    }
  } catch (err) {
    console.warn("getCourses fallback to staticCourses:", err);
  }
  return staticCourses;
}

export async function getFeaturedCourses(): Promise<Course[]> {
  const all = await getCourses();
  return all.filter((c) => c.featured !== false);
}

export async function getCourseById(id: string): Promise<Course | undefined> {
  const all = await getCourses();
  return all.find((c) => c.id === id) || staticCourses.find((c) => c.id === id);
}
