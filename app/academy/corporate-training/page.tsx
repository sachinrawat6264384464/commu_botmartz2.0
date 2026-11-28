import React from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import {
  Building2,
  Users,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Workflow,
  Database,
  BarChart3,
  Award,
  ArrowRight,
  Briefcase,
  Zap,
  Clock,
  Sparkles,
  Globe2,
  FileCheck2,
  DollarSign
} from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Enterprise AI Corporate Training | Botmartz',
  },
  description: 'Enterprise AI corporate training and Hire-Train-Deploy (HTD) for Global Capability Centers (GCCs) and tech scaleups. In-house engineering upskilling (Docling, Neo4j GraphRAG, LangGraph, VPC deployment) and executive AI governance. Led by Soham Sharma.',
  keywords: [
    'corporate ai training',
    'hire train deploy ai engineers',
    'htd forward deployed engineer',
    'enterprise ai training gcc bangalore',
    'langgraph corporate workshop',
    'rag enterprise training',
    'executive ai training',
    'ai governance for c suite',
    'botmartz corporate academy'
  ],
  alternates: {
    canonical: 'https://www.botmartz.com/academy/corporate-training',
  },
  openGraph: {
    title: 'Enterprise AI Corporate Training & Hire-Train-Deploy (HTD) | Botmartz Academy',
    description: 'Transform your engineering workforce into elite Forward Deployed AI Engineers. In-house private VPC upskilling and GCC Hire-Train-Deploy models.',
    url: 'https://www.botmartz.com/academy/corporate-training',
    siteName: 'Botmartz Academy',
    type: 'website',
  },
}

export default async function CorporateTrainingPage({
  searchParams,
}: {
  searchParams?: Promise<{ submitted?: string }>
}) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined
  const isSubmitted = resolvedSearchParams?.submitted === 'true'

  const corporateModels = [
    {
      title: 'Hire-Train-Deploy (HTD)',
      badge: 'For GCCs & Funded Scaleups',
      description: 'Solve the acute shortage of Forward Deployed AI Engineers without recruitment risk. We source high-aptitude software engineers, train them through our 12-week rigorous FDE residency on the 6-layer Enterprise Knowledge Platform, and deploy them directly into your engineering teams.',
      highlights: [
        'Zero upfront recruitment fee — fee billed only upon successful 90-day retention',
        'Customized to your specific internal tech stack, ontologies, and VPC environment',
        'Engineers hit the ground running with production Git repositories and verified appliances',
        'Full IP and code ownership retained by your enterprise from day one'
      ],
      price: 'Zero Risk Placement Model',
    },
    {
      title: 'In-House Enterprise Engineering Upskilling',
      badge: 'For Internal Tech Teams',
      description: 'Modernize your existing backend, data engineering, and Java/Python teams into production-grade Forward Deployed AI Engineers. Intensive 6 to 8-week corporate sprints conducted inside your private AWS, GCP, or Azure VPC under strict bilateral NDA.',
      highlights: [
        'Hands-on code sprints on your proprietary internal datasets and schemas',
        'Master Docling parsing, Neo4j GraphRAG, LangGraph WAL checkpointers, and Ragas CI gates',
        'Fixed cohort pricing: ₹6,00,000 – ₹8,00,000 per corporate cohort of 15–20 engineers',
        'Dedicated office hours and live architectural defense with Soham Sharma'
      ],
      price: '₹6L – ₹8L / Cohort (15–20 Engineers)',
    },
    {
      title: 'Executive C-Suite AI Strategy & Governance',
      badge: 'For Leadership & Decision Makers',
      description: 'For CTOs, Chief Data Officers, General Counsel, and VPs of Engineering. Cut through vendor hype to establish realistic unit economics, EU AI Act / SOC2 compliance, token budgeting, and human-in-the-loop organizational governance.',
      highlights: [
        'In-depth unit economics modeling: inference spend, GPU sizing, and vendor ROI',
        'Risk & compliance playbooks: preventing prompt injection, data leaks, and hallucinations',
        'Evaluation frameworks for enterprise AI vendor procurement and RFP scoring',
        'Format: 2-day intensive executive briefings and interactive strategy labs'
      ],
      price: 'Custom Executive Engagement',
    },
  ]

  const technicalModules = [
    {
      title: 'Document Intelligence & Structural Layout Ingestion',
      desc: 'Move beyond dumb PDF extractors. Train your team on Docling and Unstructured to reconstruct nested tables, multi-column reading orders, and attach SHA-256 chunk provenance hashes.',
      tag: 'Ingestion Layer',
    },
    {
      title: 'Enterprise Knowledge Graphs & Neo4j GraphRAG',
      desc: 'Model complex enterprise domains into typed knowledge graphs. Implement Cypher traversals, entity resolution, and temporal validity intervals for multi-hop reasoning.',
      tag: 'Knowledge Graphs',
    },
    {
      title: 'Hybrid Retrieval Fusion (BM25 + pgvector + RRF + ColBERT)',
      desc: 'Architect dual-stream lexical and semantic search pipelines. Merge candidate pools via Reciprocal Rank Fusion (k=60) and filter false positives with sub-50ms neural reranking.',
      tag: 'Retrieval Layer',
    },
    {
      title: 'Deterministic Multi-Agent State Machines (LangGraph & MCP)',
      desc: 'Stop writing brittle single-prompt chains. Build indestructible cyclic graphs with PostgreSQL Write-Ahead Log checkpoints, human approval gates, and Model Context Protocol servers.',
      tag: 'Agent Orchestration',
    },
    {
      title: 'Evidence Assurance & Deterministic Abstention Engines',
      desc: 'The zero-unsupported-claim standard. Extract atomic factual claims, verify citations against retrieved spans, and deterministicly reject answers lacking proof.',
      tag: 'Quality & Safety',
    },
    {
      title: 'Production Observability, Prometheus, Grafana & Evals',
      desc: 'Deploy full-stack AI telemetry with Prometheus metrics scraping, Grafana dashboards tracking token budgets and TTFT, and automated Ragas CI/CD regression gates.',
      tag: 'Ops & Telemetry',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F8FCFE] text-[#062B49]">
      {/* ─── HERO SECTION ─── */}
      <section className="relative pt-28 pb-20 border-b border-[#D8EEF7] bg-gradient-to-b from-white to-[#F5FBFE] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EAF7FD] text-[#0088CC] border border-[#D8EEF7] mb-6">
            <Building2 className="w-4 h-4 text-[#0088CC]" />
            Enterprise Corporate AI Solutions & GCC Workforce Enablement
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#062B49] leading-[1.12] mb-6 max-w-5xl">
            Build Your Enterprise AI Engineering Capability: <br />
            <span className="royal-gradient-text">Hire-Train-Deploy & Corporate Upskilling.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#475569] max-w-3xl leading-relaxed mb-8">
            Don&apos;t let your organization get trapped in brittle POCs or spend millions on external agencies. We provide <strong>Hire-Train-Deploy (HTD)</strong> pipelines for Global Capability Centers (GCCs) and <strong>In-House Corporate Engineering Residencies</strong> that transform internal teams into elite Forward Deployed AI Engineers.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#inquiry"
              className="btn-royal-primary text-white font-bold px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2 shadow-lg"
            >
              Request Corporate Proposal
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#models"
              className="btn-royal-navy text-white font-bold px-8 py-4 rounded-xl text-sm inline-flex items-center gap-2"
            >
              Explore Corporate Engagement Models
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 3 CORPORATE ENGAGEMENT MODELS ─── */}
      <section id="models" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
            Flexible Enterprise Delivery
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
            3 High-Impact Enterprise Delivery Models
          </h2>
          <p className="text-base sm:text-lg text-[#475569]">
            Whether you need pre-trained Forward Deployed Engineers deployed into your GCC, or want your current developers upskilled inside your private cloud, we offer flexible commercial frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {corporateModels.map((model, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-[#D8EEF7] hover:border-[#0088CC]/50 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3 py-1 rounded-full border border-[#D8EEF7]">
                    {model.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[#062B49] mb-3 leading-snug">
                  {model.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                  {model.description}
                </p>

                <div className="space-y-3 mb-6">
                  {model.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-[#062B49] font-medium leading-relaxed">{h}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#D8EEF7]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#64748B]">Commercials</span>
                  <span className="text-xs font-extrabold text-[#0088CC]">{model.price}</span>
                </div>

                <Link
                  href="#inquiry"
                  className="w-full btn-royal-primary text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                >
                  Inquire for This Model
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TECHNICAL CURRICULUM MODULES ─── */}
      <section className="py-20 bg-white border-y border-[#D8EEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
              Technical Rigor
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
              What Your Technical Engineering Teams Will Master
            </h2>
            <p className="text-base sm:text-lg text-[#475569]">
              Hands-on code sprints designed for software engineers, backend developers, and systems architects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalModules.map((m, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#F8FCFE] border border-[#D8EEF7]">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#EAF7FD] text-[#0088CC] mb-2 inline-block">
                  {m.tag}
                </span>
                <h4 className="font-bold text-base text-[#062B49] mb-2">{m.title}</h4>
                <p className="text-xs text-[#475569] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CORPORATE INQUIRY FORM ─── */}
      <section id="inquiry" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 royal-border shadow-xl">
          <div className="text-center mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
              Enterprise Procurement
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] tracking-tight mt-3 mb-2">
              Request a Corporate Training or HTD Proposal
            </h2>
            <p className="text-sm text-[#475569]">
              Our enterprise engagement desk will respond with a tailored syllabus, pricing schedule, and NDA within 24 hours.
            </p>
          </div>

          {isSubmitted && (
            <div className="mb-8 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="font-bold">Inquiry Received Successfully</p>
                <p className="text-xs text-emerald-700">Thank you! Our enterprise engagement desk has received your request and will contact you within 24 hours under NDA.</p>
              </div>
            </div>
          )}

          <form action="/api/academy/corporate-inquiry" method="POST" className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                  Company / Organization Name *
                </label>
                <input
                  type="text"
                  name="companyName"
                  required
                  placeholder="e.g. Acme Financial Technologies / GCC"
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                  Contact Person & Title *
                </label>
                <input
                  type="text"
                  name="contactName"
                  required
                  placeholder="e.g. Jane Doe, VP of Engineering / Talent Head"
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                  Corporate Work Email *
                </label>
                <input
                  type="email"
                  name="workEmail"
                  required
                  placeholder="jane.doe@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                  Direct Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+1 (555) 000-0000 / +91 ..."
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                  Preferred Engagement Model *
                </label>
                <select
                  name="track"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC] bg-white"
                >
                  <option value="htd">Hire-Train-Deploy (HTD) for GCCs / Scaleups</option>
                  <option value="in-house-upskilling">In-House Corporate Engineering Upskilling (₹6L–₹8L)</option>
                  <option value="executive-c-suite">Executive C-Suite AI Strategy & Governance</option>
                  <option value="custom">Custom Enterprise AI Architecture Advisory</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                  Expected Team Size / Candidate Count *
                </label>
                <select
                  name="teamSize"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC] bg-white"
                >
                  <option value="5-10">5 to 10 Engineers / Leaders</option>
                  <option value="15-20">15 to 20 Engineers (Standard Corporate Batch)</option>
                  <option value="25-50">25 to 50 Engineers (Multi-Team Rollout)</option>
                  <option value="50+">50+ Enterprise Division Pipeline</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#062B49] mb-2">
                What are your company&apos;s primary AI objectives or bottlenecks?
              </label>
              <textarea
                name="challenges"
                rows={3}
                placeholder="e.g. We are setting up an AI engineering team in our Bangalore GCC and need to train 15 backend engineers on LangGraph, Neo4j, and private VPC deployment..."
                className="w-full px-4 py-3 rounded-xl border border-[#D8EEF7] text-sm focus:border-[#0088CC]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full btn-royal-primary text-white font-bold py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all"
            >
              Submit Enterprise Request →
            </button>
            <p className="text-center text-[11px] text-[#64748B]">
              🔒 All enterprise communications are conducted under standard bilateral non-disclosure agreements.
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}