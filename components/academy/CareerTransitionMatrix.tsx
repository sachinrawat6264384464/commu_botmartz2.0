"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, 
  Code2, 
  Server, 
  Layout, 
  Cloud, 
  ArrowRight, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  ExternalLink,
  Sparkles,
  ShieldCheck
} from "lucide-react";

interface RoleMigration {
  id: string;
  sourceRole: string;
  targetRole: string;
  targetCategory: string;
  icon: any;
  salaryUs: string;
  salaryIn: string;
  badge: string;
  headline: string;
  stopDoing: string[];
  startDoing: string[];
  crucibleTitle: string;
  crucibleImage: string;
  crucibleStack: string[];
  slug: string;
}

const ROLES_DATA: RoleMigration[] = [
  {
    id: "full-stack",
    sourceRole: "Full-Stack Engineer",
    targetRole: "Forward Deployed AI Engineer (FDE)",
    targetCategory: "Client-Facing Enterprise Systems",
    icon: Code2,
    salaryUs: "$220,000 – $350,000+ TC",
    salaryIn: "₹35,00,000 – ₹75,00,000+ CTC",
    badge: "100% Python Core • Pre-Built UI Templates",
    headline: "Transition from building generic web apps to architecting deterministic, air-gapped AI appliances inside client VPCs.",
    stopDoing: [
      "Building generic toy prompt wrappers",
      "Relying on fragile linear prompt chains",
      "Sending sensitive corporate data to public APIs"
    ],
    startDoing: [
      "Designing deterministic LangGraph cyclical state machines",
      "Persisting conversation state to PostgreSQL WAL",
      "Deploying air-gapped open models in private VPCs"
    ],
    crucibleTitle: "Customer Support & Escalation Engine",
    crucibleImage: "/images/architecture/agent-dag-3d.png",
    crucibleStack: ["LangGraph", "PostgreSQL WAL", "FastAPI (Python)", "Docker"],
    slug: "the-great-ai-engineering-migration-roadmap#corridor-2-full-stack-engineer--forward-deployed-ai-engineer-fde"
  },
  {
    id: "data",
    sourceRole: "Data Engineer",
    targetRole: "AI Engineer (Knowledge & Ingestion)",
    targetCategory: "Knowledge Ingestion & Hybrid Search",
    icon: Database,
    salaryUs: "$170,000 – $245,000+ TC",
    salaryIn: "₹25,00,000 – ₹48,00,000+ CTC",
    badge: "Docling AST • Hybrid BM25 & pgvector",
    headline: "Over 85% of enterprise AI failures are ingestion failures. Turn your data pipeline rigor into layout-aware document AI.",
    stopDoing: [
      "Splitting text on arbitrary character lengths",
      "Treating vector databases as magic search boxes",
      "Losing table geometry during document OCR"
    ],
    startDoing: [
      "Syntactic AST chunking along document headings",
      "Synchronizing lexical BM25 with pgvector HNSW",
      "Automating RAGAS evaluation harnesses for recall"
    ],
    crucibleTitle: "Dual-Stream Hybrid RRF Search Engine",
    crucibleImage: "/images/architecture/rag-pipeline-3d.png",
    crucibleStack: ["Docling", "BM25", "pgvector", "RRF Fusion"],
    slug: "the-great-ai-engineering-migration-roadmap#corridor-1-data-engineer--ai-engineer-knowledge--ingestion"
  },
  {
    id: "backend",
    sourceRole: "Backend Engineer",
    targetRole: "Applied AI Engineer (Agents & RAG)",
    targetCategory: "Core Agentic Architecture",
    icon: Server,
    salaryUs: "$190,000 – $280,000+ TC",
    salaryIn: "₹28,00,000 – ₹55,00,000+ CTC",
    badge: "Pydantic Tooling • HITL Approval Gates",
    headline: "Apply distributed systems reliability, idempotency, and transactional rollbacks to non-deterministic AI pipelines.",
    stopDoing: [
      "Trusting LLMs with unvalidated direct database writes",
      "Writing uncheckpointed multi-agent loops",
      "Ignoring latency SLAs on token generation"
    ],
    startDoing: [
      "Strict Pydantic schema validation on all tool calls",
      "Human-in-the-loop authorization gates for transactions",
      "Durable execution with PostgreSQL state checkpointing"
    ],
    crucibleTitle: "Healthcare & Insurance Claims Auditor",
    crucibleImage: "/images/architecture/system-stack-3d.png",
    crucibleStack: ["Neo4j GraphRAG", "Docling AST", "FastAPI", "Cohere"],
    slug: "the-great-ai-engineering-migration-roadmap#corridor-3-backend-engineer--applied-ai-engineer-agents--rag"
  },
  {
    id: "frontend",
    sourceRole: "Frontend Engineer",
    targetRole: "AI Product & Deployment Engineer",
    targetCategory: "Streaming & Full-Stack AI",
    icon: Layout,
    salaryUs: "$160,000 – $230,000+ TC",
    salaryIn: "₹22,00,000 – ₹42,00,000+ CTC",
    badge: "SSE Streaming • Optimistic State • Next.js",
    headline: "Bridge human interaction and backend agent reasoning with streaming UIs, optimistic state, and citation tooltips.",
    stopDoing: [
      "Waiting for entire LLM completions before updating UI",
      "Rendering hallucinated outputs without clickable sources",
      "Writing manual forms when agents can pre-fill structured schemas"
    ],
    startDoing: [
      "Server-Sent Events (SSE) token-by-token streaming",
      "Interactive MaxSim token heatmaps and citation hovercards",
      "Pre-built Next.js 15 enterprise agent interfaces"
    ],
    crucibleTitle: "Enterprise Internal Knowledge Search",
    crucibleImage: "/images/architecture/work-delivery-matrix-3d.png",
    crucibleStack: ["Next.js 15", "SSE Streaming", "ColBERTv2", "Docker"],
    slug: "the-great-ai-engineering-migration-roadmap#corridor-4-frontend-engineer--ai-application--ux-engineer"
  },
  {
    id: "cloud",
    sourceRole: "Cloud / DevOps Engineer",
    targetRole: "ML Infrastructure Engineer",
    targetCategory: "Private VPC & Edge Serving",
    icon: Cloud,
    salaryUs: "$200,000 – $310,000+ TC",
    salaryIn: "₹30,00,000 – ₹60,00,000+ CTC",
    badge: "Docker Multi-Stage • Prometheus • vLLM",
    headline: "Package open-weight foundation models into air-gapped, zero-egress Docker containers with full Prometheus observability.",
    stopDoing: [
      "Routing corporate tokens through public cloud endpoints",
      "Running unmonitored GPU instances without VRAM metrics",
      "Deploying massive 20GB unoptimized container images"
    ],
    startDoing: [
      "vLLM continuous batching and PagedAttention serving",
      "Air-gapped Docker Compose setups with zero public egress",
      "Prometheus & Grafana telemetry for TTFT and GPU saturation"
    ],
    crucibleTitle: "Air-Gapped Private VPC Deployment",
    crucibleImage: "/images/architecture/work-delivery-matrix-3d.png",
    crucibleStack: ["vLLM", "Docker", "Prometheus", "OpenTelemetry"],
    slug: "the-great-ai-engineering-migration-roadmap#corridor-5-cloud--devops-engineer--ml-infrastructure-mlinfra-engineer"
  }
];

const ROLES_MAP = new Map(ROLES_DATA.map((r) => [r.id, r]));

export default function CareerTransitionMatrix() {
  const [activeTab, setActiveTab] = useState<string>("full-stack");
  const selected = ROLES_MAP.get(activeTab) || ROLES_DATA[0];

  return (
    <section 
      id="career-matrix" 
      className="relative w-full py-14 sm:py-20 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] border-t border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0284C7]/10 text-[#0284C7] text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] animate-pulse" />
            <span>02 / CAREER TRANSITION MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-3">
            Your Exact Path from Software to Frontier AI
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            Select your current engineering background to see your high-demand target role, compensation leap, and the production appliance you build.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
          {ROLES_DATA.map((role) => {
            const Icon = role.icon;
            const isActive = activeTab === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setActiveTab(role.id)}
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#0F172A] text-white shadow-sm font-semibold scale-[1.02]"
                    : "bg-white text-[#475569] border border-[#E2E8F0] hover:bg-slate-50 hover:text-[#0F172A]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#38BDF8]" : "text-[#64748B]"}`} />
                <span>{role.sourceRole}</span>
              </button>
            );
          })}
        </div>

        {/* Active Role Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-full bg-white rounded-2xl border border-[#E2E8F0] shadow-lg overflow-hidden"
          >
            {/* Top Bar Banner */}
            <div className="bg-[#0F172A] p-6 sm:p-7 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#38BDF8]">
                  <span>{selected.sourceRole}</span>
                  <span>➔</span>
                  <span className="bg-sky-500/20 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-400/30 font-semibold">
                    {selected.targetCategory}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selected.targetRole}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                  {selected.headline}
                </p>
              </div>

              {/* Salary Snapshot */}
              <div className="flex sm:flex-row md:flex-col gap-2 shrink-0 bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs font-mono">
                <div>
                  <div className="text-[10px] uppercase text-slate-400">US Total Comp</div>
                  <div className="text-sm font-bold text-[#38BDF8]">{selected.salaryUs}</div>
                </div>
                <div className="border-t border-slate-800 pt-1.5 sm:border-t-0 sm:pt-0 md:border-t md:pt-1.5">
                  <div className="text-[10px] uppercase text-slate-400">India / APAC CTC</div>
                  <div className="text-sm font-bold text-white">{selected.salaryIn}</div>
                </div>
              </div>
            </div>

            {/* Quick Feature Badge Bar */}
            <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-mono flex items-center justify-between text-slate-700">
              <span className="flex items-center gap-1.5">
                <Sparkles size={13} className="text-[#0284C7]" />
                <span className="font-semibold">{selected.badge}</span>
              </span>
              <span className="hidden sm:inline text-[11px] text-slate-500">12-Week Foundry Curriculum</span>
            </div>

            {/* 2-Column Body: Left (Stop/Start) + Right (Visual 3D Appliance) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8">
              {/* Left Column: What to Discard vs Master (6 Cols) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Stop Doing */}
                  <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 uppercase tracking-wider">
                      <XCircle className="w-3.5 h-3.5 text-rose-600" />
                      <span>Discard / Stop</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {selected.stopDoing.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-rose-500 font-bold shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Start Doing */}
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Master in Foundry</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {selected.startDoing.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Link
                    href={`/insights/${selected.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:underline"
                  >
                    <span>Read complete migration guide</span>
                    <ArrowRight size={13} />
                  </Link>

                  <Link
                    href="/academy/fde"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:text-[#0284C7]"
                  >
                    <span>View cohort dates</span>
                    <ExternalLink size={12} />
                  </Link>
                </div>
              </div>

              {/* Right Column: Visual 3D Software Appliance Deliverable (6 Cols) */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-3 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#0F172A] flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#0284C7]" />
                    <span>Deliverable: {selected.crucibleTitle}</span>
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                    Portfolio Ready
                  </span>
                </div>

                {/* 3D Visual Appliance Mockup */}
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[#CBD5E1] bg-slate-950 shadow-sm group">
                  <Image
                    src={selected.crucibleImage}
                    alt={selected.crucibleTitle}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-mono text-white pointer-events-none">
                    <span className="bg-slate-900/80 backdrop-blur-xs px-2 py-0.5 rounded border border-slate-700">
                      Production Appliance
                    </span>
                    <span className="text-emerald-400 font-bold">1:1 Code Defense</span>
                  </div>
                </div>

                {/* Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selected.crucibleStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[11px] font-mono font-medium text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
