import { getCourseById } from '@/data/academy-courses'
import CourseDetailClient from '@/components/academy/CourseDetailClient'
import AppliancesShowcase from '@/components/academy/AppliancesShowcase'
import CareerTransitionMatrix from '@/components/academy/CareerTransitionMatrix'
import FoundryHeroVisual3D from '@/components/academy/FoundryHeroVisual3D'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  Workflow, 
  Database, 
  Lock, 
  ArrowRight, 
  Briefcase, 
  DollarSign, 
  CheckCircle,
  Building2,
  AlertTriangle,
  Globe2,
  Clock,
  Code2,
  Layers,
  Sparkles,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  FileText,
  Activity
} from 'lucide-react'

export const revalidate = 30

export const metadata: Metadata = {
  title: {
    absolute: 'Forward Deployed AI Engineer Foundry 2027 | Botmartz',
  },
  description: 'Master Forward Deployed AI Engineer skills: 12-week weekend residency building 5 verified appliances. Strictly 20 seats for 2027.',
  keywords: [
    'forward deployed ai engineer',
    'forward deployed engineer training course',
    'enterprise rag architecture',
    'neo4j graphrag course',
    'langgraph agent state machine workshop',
    'ragas enterprise evaluation',
    'production rag course',
    'ai engineering bootcamps for professionals',
    'palantir fde salary',
    'openai forward deployed engineer',
    'fde salary in india',
    'soham sharma'
  ],
  alternates: {
    canonical: 'https://www.botmartz.com/academy/fde',
  },
  openGraph: {
    title: 'Forward Deployed AI Engineer (FDE) Foundry — March 2027 Batch | Botmartz Academy',
    description: 'Stop building toy chatbot wrappers. Build production Enterprise Knowledge Intelligence Platforms with Docling, Neo4j GraphRAG, LangGraph state machines, and evidence assurance.',
    url: 'https://www.botmartz.com/academy/fde',
    siteName: 'Botmartz Academy',
    type: 'website',
    images: [{
      url: 'https://www.botmartz.com/courses/fde-hero.jpg',
      width: 1200,
      height: 630,
      alt: 'Forward Deployed AI Engineer Foundry by Botmartz',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forward Deployed AI Engineer (FDE) Foundry — March 2027 Batch',
    description: 'Master production Enterprise Knowledge Intelligence Platforms. 100% Live Online Weekend Cohort. Strictly 20 Seats.',
    images: ['https://www.botmartz.com/courses/fde-hero.jpg'],
  },
}

export default async function FdeFlagshipPage() {
  const course = await getCourseById('forward-deployed-engineer')

  if (!course) {
    notFound()
  }

  // Schema.org Structured Data
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Forward Deployed AI Engineer (FDE) Foundry',
    description: 'An intensive 12-week online weekend residency mastering Enterprise Knowledge Intelligence Platforms: Docling document intelligence, Neo4j GraphRAG, hybrid search, deterministic LangGraph state machines, and evidence assurance abstention engines.',
    provider: {
      '@type': 'Organization',
      name: 'Botmartz Academy',
      sameAs: 'https://www.botmartz.com',
    },
    educationalCredentialAwarded: 'Forward Deployed AI Engineer (FDE) Production Defense Certificate',
    courseCode: 'BOTMARTZ-FDE-2027',
    offers: [
      {
        '@type': 'Offer',
        category: 'Early Bird Tuition',
        price: 60000,
        priceCurrency: 'INR',
        availability: 'https://schema.org/LimitedAvailability',
        validFrom: '2026-11-01',
      },
      {
        '@type': 'Offer',
        category: 'Standard Tuition',
        price: 65000,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        category: 'International Tuition',
        price: 1000,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      }
    ],
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT72H',
      startDate: '2027-03-06',
      courseSchedule: {
        '@type': 'Schedule',
        repeatFrequency: 'P1W',
        byDay: ['Saturday', 'Sunday'],
        startTime: '19:30:00+05:30',
        endTime: '22:30:00+05:30',
      },
      instructor: {
        '@type': 'Person',
        name: 'Soham Sharma',
        jobTitle: 'Founder & Principal AI Systems Architect',
        sameAs: 'https://www.linkedin.com/in/soham-sharma/',
      },
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a Forward Deployed AI Engineer (FDE)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A Forward Deployed AI Engineer (FDE) operates at the high-stakes intersection of enterprise software architecture, systems engineering, and frontier AI deployment. Originally pioneered by Palantir and adopted by OpenAI, Anthropic, and Scale AI, FDEs deploy directly inside enterprise client VPCs to diagnose mission-critical workflows, integrate legacy ERP/database infrastructure, and build production-grade AI software appliances with strict latency and zero-hallucination guarantees.'
        }
      },
      {
        '@type': 'Question',
        name: 'What is the schedule and timezone format of the March 2027 FDE Foundry?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The Foundry is a 12-week live online weekend residency. Classes run every Saturday and Sunday from 07:30 PM to 10:30 PM IST (02:00 PM – 05:00 PM London/GMT | 09:00 AM – 12:00 PM New York/EST). This Global Golden Hour slot allows working engineers across India, the UK/Europe, and North America to participate live without taking time off work.'
        }
      },
      {
        '@type': 'Question',
        name: 'What are the tuition fees and 0% No-Cost EMI options?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tuition is ₹65,000 INR standard in India (inclusive of 18% GST), with an Early Bird rate of ₹60,000 INR (inclusive of 18% GST) strictly for the first 10 seats. International candidates pay $1,000 USD. 0% No-Cost EMI is available through IDFC FIRST Bank & Propelld starting at ₹5,000/month across a 12-month tenure.'
        }
      },
      {
        '@type': 'Question',
        name: 'What is the cancellation and refund policy?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We provide structured cancellation options prior to batch kickoff: If you withdraw 7 or more calendar days before Day 1, you receive a 90% refund (10% retained for payment gateway and administrative costs) or a free batch rollover. Between 7 days and 48 hours before Day 1, you receive a 50% refund or free rollover. Within 48 hours of kickoff or once the cohort commences, tuition is non-refundable because each batch is strictly capped at 20 seats and cannot be backfilled. In the rare event of cancellation or postponement by Botmartz, learners receive an immediate full refund.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can I test drive the curriculum before committing?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! We host weekly 3-hour weekend masterclasses (Saturday/Sunday 09:00 PM – 12:00 AM IST) priced at ₹999 INR / $19 USD (inclusive of 18% GST). Your full ₹999 workshop fee is credited directly toward your March 2027 cohort tuition upon admission.'
        }
      }
    ]
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.botmartz.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Academy',
        item: 'https://www.botmartz.com/academy',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Forward Deployed AI Engineer (FDE)',
        item: 'https://www.botmartz.com/academy/fde',
      },
    ],
  }

  const superJobs = [
    {
      company: 'OpenAI',
      role: 'Forward Deployed Enterprise Solutions Engineer',
      comp: '$450,000 – $650,000 Total Comp',
      badge: 'Enterprise Intelligence',
      why: 'Fortune 500 enterprises cannot use raw ChatGPT. OpenAI needs FDEs to build custom knowledge graphs, integrate ERP data, and prevent multi-million-dollar hallucination liabilities.',
      stack: ['LangGraph State Machines', 'Neo4j GraphRAG', 'Docling Parser', 'VPC Air-Gapped Serving'],
    },
    {
      company: 'Anthropic',
      role: 'Enterprise Deployment Architect (Claude Enterprise)',
      comp: '$400,000 – $550,000 Total Comp',
      badge: 'Safety & Deep Reasoning',
      why: 'Deploying Claude inside healthcare and financial institutions requires strict prompt injection immunity, audit logs, and complex multi-tool schemas with zero PII egress.',
      stack: ['Claude Tool Use', 'Prompt Guardrails', 'LangGraph Loops', 'SOC2 / HIPAA Compliance'],
    },
    {
      company: 'Palantir Technologies',
      role: 'Forward Deployed Software Engineer (AIP / Defense)',
      comp: '$320,000 – $480,000 Total Comp',
      badge: 'The Original Pioneer',
      why: 'Palantir invented the FDE role. They deploy engineers directly into industrial operations, government agencies, and banks to turn ambiguous legacy data into real-time operational execution.',
      stack: ['Distributed Systems', 'Deterministic Workflows', 'AIP Core', 'Multi-Source Data Ingestion'],
    },
    {
      company: 'Scale AI',
      role: 'Forward Deployed Engineer (GenAI & Enterprise Data)',
      comp: '$300,000 – $450,000 Total Comp',
      badge: 'Enterprise Evals & Data',
      why: 'Scale AI needs FDEs to author custom evaluation harnesses, synthesize proprietary retrieval sets, and ship mission-ready models inside client clouds.',
      stack: ['Synthetic Datasets', 'Ragas & DeepEval', 'GPU Cluster Quantization', 'Air-Gapped Docker'],
    },
    {
      company: 'Citadel & Wall Street Hedge Funds',
      role: 'Quantitative AI Platform Deployment Engineer',
      comp: '$350,000 – $600,000+ Total Comp',
      badge: 'Ultra Low-Latency',
      why: 'Algorithmic trading desks cannot tolerate non-deterministic latency spikes or hallucinations. FDEs build AST multimodal parsers for SEC 10-Ks and deterministic risk engines.',
      stack: ['Late Interaction ColBERT', 'Hybrid RRF RAG', 'PostgreSQL pgvector', 'Sub-100ms Inference'],
    },
    {
      company: 'Global Capability Centers (GCCs) in India',
      role: 'Forward Deployed AI Architect / Lead AI Engineer',
      comp: '₹35,00,000 – ₹65,00,000+ Base + RSUs',
      badge: 'High-Demand Super Job',
      why: 'Top GCCs (JPMorgan, Wells Fargo, Walmart Tech, Target) are establishing dedicated AI Foundry hubs in Bangalore, Hyderabad, and Pune to modernize internal workflows.',
      stack: ['Enterprise Knowledge Graphs', 'Docling Ingestion', 'LangGraph WAL', 'Prometheus / Grafana'],
    },
  ]

  const architectureLayers = [
    {
      layer: 'Layer 01',
      title: 'Ingestion & Document Intelligence',
      tools: 'Docling + Unstructured + PaddleOCR',
      description: 'Preserve reading order, nested regulatory clauses, footnotes, and borderless tables. Generate cryptographic SHA-256 chunk provenance hashes and parent-child hierarchical trees.',
      badge: 'Structural Ingestion',
    },
    {
      layer: 'Layer 02',
      title: 'Enterprise Knowledge Graph',
      tools: 'Neo4j + Cypher + GraphRAG',
      description: 'Model entities, relationships, and events into typed knowledge graphs. Implement temporal validity intervals, multi-hop reasoning, and Leiden community clustering.',
      badge: 'Relational Intelligence',
    },
    {
      layer: 'Layer 03',
      title: 'Hybrid Information Retrieval & Reranking',
      tools: 'BM25 + Qdrant / pgvector + ColBERTv2 + Cohere Rerank',
      description: 'Execute dual-stream lexical and semantic retrieval. Merge candidate pools via Reciprocal Rank Fusion (RRF k=60) and filter false positives with sub-50ms neural reranking.',
      badge: 'High-Recall Search',
    },
    {
      layer: 'Layer 04',
      title: 'Deterministic Agent Orchestration',
      tools: 'LangGraph + PostgreSQL WAL + MCP Standards',
      description: 'Design indestructible cyclic state machines with typed channels, PostgreSQL Write-Ahead Log crash tolerance, dynamic human-in-the-loop review gates, and saga rollbacks.',
      badge: 'Deterministic Control',
    },
    {
      layer: 'Layer 05',
      title: 'Evidence Assurance & Abstention Engine',
      tools: 'Atomic Claim Extraction + DeBERTa + Verification Gates',
      description: 'The zero-unsupported-claim guarantee. Extract atomic factual claims, verify span-level citations, detect contradictions, and trigger deterministic abstention when evidence is missing.',
      badge: '0% Unsupported Claims',
    },
    {
      layer: 'Layer 06',
      title: 'Production Observability, Evals & Security',
      tools: 'Ragas + Arize Phoenix + Prometheus + Grafana + Docker',
      description: 'Continuous golden-set CI/CD regression gates, distributed OpenTelemetry traces, token-spend cost dashboards, and OWASP RAG security hardening inside isolated VPC containers.',
      badge: 'Enterprise Hardened',
    },
  ]

  const appliances = [
    {
      number: '01',
      title: 'Omnichannel Customer Support & Internal Triage Engine',
      deliverable: 'Autonomous customer resolution state machine resolving 70%+ of tier-1 tickets with strict SLA escalation and PostgreSQL WAL crash tolerance.',
      tech: ['LangGraph', 'FastAPI', 'PostgreSQL WAL', 'Docker Compose', 'Redis'],
    },
    {
      number: '02',
      title: 'Healthcare & Insurance Claims Policy Auditor',
      deliverable: 'Multi-table clause cross-referencing over 300+ page policy documents, evaluating room-rent caps and pre-existing conditions with 100% citation grounding.',
      tech: ['Docling', 'Neo4j GraphRAG', 'Qdrant', 'Cohere Rerank 5', 'Pydantic v2'],
    },
    {
      number: '03',
      title: 'Enterprise Internal Knowledge & Legal Document Search',
      deliverable: 'High-precision legal search engine over 100,000+ contracts with dual-stream BM25 + pgvector, ColBERTv2 late interaction, and an independent abstention engine.',
      tech: ['PostgreSQL pgvector', 'ColBERTv2', 'FastAPI', 'Docling', 'DeBERTa'],
    },
    {
      number: '04',
      title: 'FinTech Bank Statement Extractor & Math Validation Ledger',
      deliverable: 'Reconstructs complex nested tables from scanned bank PDFs and enforces strict mathematical reconciliation (Opening + Deposits - Withdrawals == Closing).',
      tech: ['PaddleOCR', 'Docling Layout', 'Python 3.12', 'SQLite WAL', 'pytest'],
    },
    {
      number: '05',
      title: 'Production Cloud Packaging, Observability & Cost Tracker',
      deliverable: 'Enterprise deployment framework with Docker Compose, Prometheus metrics scraping, Grafana dashboards tracking USD cost-per-query, and automated Ragas CI gates.',
      tech: ['Docker Compose', 'Prometheus', 'Grafana', 'Ragas', 'OpenTelemetry'],
    },
  ]

  const archetypes = [
    {
      dimension: 'Class Capacity',
      massEdtech: 'Large-scale multi-hundred cohort broadcasts',
      university: 'Traditional lecture formats',
      botmartz: 'Strictly 20 Candidates Maximum',
      highlight: true,
    },
    {
      dimension: 'Instructor & Code Review',
      massEdtech: 'Automated grading & tiered support queues',
      university: 'Academic Professors / Graduate TAs',
      botmartz: 'Soham Sharma (Founder & Principal AI Systems Architect) 1:1',
      highlight: true,
    },
    {
      dimension: 'Curriculum Focus',
      massEdtech: 'Introductory API wrappers & generic chatbots',
      university: 'Abstract linear algebra & theoretical proofs',
      botmartz: '6-Layer Enterprise Knowledge Platform (Docling, Neo4j, pgvector, LangGraph, Ragas)',
      highlight: true,
    },
    {
      dimension: 'Deliverable Integrity',
      massEdtech: 'Generic tutorial clones with static prompts',
      university: 'Academic term papers without runnable deployment code',
      botmartz: '5 Production Enterprise Software Appliances deployed in Docker',
      highlight: true,
    },
    {
      dimension: 'Financing & Cost',
      massEdtech: '₹1.5L – ₹3.5L (High-interest NBFC loans)',
      university: '₹2.5L – ₹5.0L+ (High tuition + semester fees)',
      botmartz: 'Early Bird ₹60k / Standard ₹65k (incl. 18% GST · 0% No-Cost EMI at ₹5,000/mo)',
      highlight: true,
    },
    {
      dimension: 'Weekly Test Drive',
      massEdtech: 'Sales calls without technical live sessions',
      university: 'Pre-recorded theoretical overviews',
      botmartz: 'Weekly ₹999 Weekend Masterclasses (incl. 18% GST · Credited toward tuition)',
      highlight: true,
    },
  ]

  return (
    <div className="min-h-screen bg-[#F8FCFE] text-[#062B49]">
      {/* ─── STRUCTURED DATA SCRIPT INJECTIONS ─── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ─── HERO INTRO WITH MARCH 2027 & GLOBAL TIMEZONE ─── */}
      <section className="relative pt-28 pb-16 overflow-hidden border-b border-[#D8EEF7] bg-gradient-to-b from-white to-[#F5FBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EAF7FD] text-[#0088CC] border border-[#D8EEF7]">
              March 2027 Founding Online Cohort · Strictly 20 Seats
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
              Early Bird: ₹60,000 INR / $1,000 USD (First 10 Seats)
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-sky-50 text-sky-800 border border-sky-200">
              100% Python-Native Core
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
              UI Templates &bull; Docker Deployed
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#FBF8EE] text-[#997316] border border-[#D4AF37]/30">
              0% No-Cost EMI: ₹5,000/mo
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#062B49] leading-[1.08] mb-6 max-w-5xl">
            From Silicon Valley to Enterprise Production: <br />
            <span className="royal-gradient-text">Forward Deployed AI Engineer (FDE) Foundry.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#475569] max-w-3xl leading-relaxed mb-8">
            Move past brittle prompt wrappers. Master deterministic multi-agent state machines, Neo4j GraphRAG, and air-gapped private VPC software appliances in <strong>100% Python</strong>. Live online weekend residency strictly capped at 20 engineers.
          </p>

          {/* Global Golden Hour Callout */}
          <div className="mb-8 p-4 rounded-2xl bg-[#EAF7FD]/60 border border-[#D8EEF7] max-w-3xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#D8EEF7] flex items-center justify-center text-[#0088CC] shadow-xs">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC]">
                  Global Weekend Golden Hour
                </p>
                <p className="text-xs font-bold text-[#062B49] mt-0.5">
                  Saturdays & Sundays: 07:30 PM – 10:30 PM IST · 02:00 PM – 05:00 PM London · 09:00 AM – 12:00 PM New York
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-white text-[#062B49] border border-[#D8EEF7]">
              Zero Work Disruption
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#apply"
              className="btn-royal-primary text-white font-bold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              Apply for Founding Cohort (March 2027)
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/academy/workshops"
              className="px-6 py-3.5 rounded-xl text-sm font-bold text-[#0088CC] bg-[#EAF7FD] hover:bg-[#D4EEF9] border border-[#D8EEF7] transition-all inline-flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Attend Weekly ₹999 Masterclass →
            </Link>
            <Link
              href="#architecture"
              className="btn-royal-navy text-white font-bold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2"
            >
              Inspect 6-Layer Architecture
            </Link>
          </div>

          {/* Hero Action Image */}
          <div className="mt-10 rounded-2xl overflow-hidden border border-[#D8EEF7] shadow-xl relative aspect-[21/9] sm:aspect-[24/9] bg-slate-900 group">
            <Image
              src="/courses/fde-hero.jpg"
              alt="Botmartz Forward Deployed AI Engineer Foundry"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
              <span className="bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 font-semibold">
                March 2027 Founding Cohort · Strictly 20 Seats
              </span>
              <span className="text-emerald-400 font-bold hidden sm:inline">100% Python-Native Core</span>
            </div>
          </div>

          {/* Interactive 3D / Live Architectural Telemetry HUD */}
          <div className="mt-10">
            <FoundryHeroVisual3D />
          </div>
        </div>
      </section>

      {/* ─── THE 6-LAYER ENTERPRISE KNOWLEDGE PLATFORM ARCHITECTURE ─── */}
      <section id="architecture" className="py-20 bg-white border-b border-[#D8EEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
              Enterprise Knowledge Intelligence Architecture
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
              The 6 Decoupled Subsystems You Will Build
            </h2>
            <p className="text-base sm:text-lg text-[#475569]">
              Never trust an LLM to judge its own correctness. In our foundry, retrieval, knowledge modeling, reasoning, and verification are decoupled into independent layers.
            </p>
          </div>

          {/* 3D Exploded Architecture Visual Banner */}
          <div className="mb-12 rounded-2xl overflow-hidden border border-[#D8EEF7] shadow-lg relative aspect-[21/9] sm:aspect-[24/9] bg-slate-950 group">
            <Image
              src="/images/architecture/system-stack-3d.png"
              alt="6-Layer Enterprise Knowledge Platform Architecture"
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
              <span className="bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 font-semibold">
                6-Layer Production Topological Blueprint
              </span>
              <span className="text-sky-300 font-bold hidden sm:inline">Zero Unsupported Claims</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {architectureLayers.map((layer, idx) => (
              <div
                key={idx}
                className="bg-[#F8FCFE] rounded-2xl p-7 border border-[#D8EEF7] hover:border-[#0088CC]/40 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-extrabold text-[#0088CC] bg-white px-2.5 py-1 rounded-md border border-[#D8EEF7]">
                      {layer.layer}
                    </span>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {layer.badge}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-[#062B49] mb-2 leading-snug">
                    {layer.title}
                  </h3>

                  <p className="text-xs font-mono font-bold text-[#0088CC] mb-3">
                    {layer.tools}
                  </p>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {layer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CAREER MIGRATION CORRIDORS ─── */}
      <CareerTransitionMatrix />

      {/* ─── 5 ENTERPRISE APPLIANCES ─── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
            Production Software Deliverables
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
            The 5 Production Appliances You Will Ship
          </h2>
          <p className="text-base sm:text-lg text-[#475569]">
            No toy tutorial clones. You will engineer, containerize, and deploy five hardened appliances directly into a production Docker environment.
          </p>
        </div>

        {/* 3D Multi-Agent Appliances Visual Banner */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-[#D8EEF7] shadow-lg relative aspect-[21/9] sm:aspect-[24/9] bg-slate-950 group">
          <Image
            src="/images/architecture/agent-dag-3d.png"
            alt="5 Enterprise Multi-Agent Software Appliances"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
            <span className="bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 font-semibold">
              Audited GitHub Portfolio Deliverables
            </span>
            <span className="text-emerald-400 font-bold hidden sm:inline">100% Python • Docker Deployed</span>
          </div>
        </div>

        <AppliancesShowcase />
      </section>

      {/* ─── ARCHETYPE BENCHMARK COMPARISON ─── */}
      <section className="py-20 bg-white border-y border-[#D8EEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
              Industry Educational Archetypes
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
              Why Engineers Choose the Botmartz Foundry
            </h2>
            <p className="text-base sm:text-lg text-[#475569]">
              How our 20-seat production engineering foundry compares against mass commercial bootcamps and academic university programs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D8EEF7] shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F8FCFE] border-b border-[#D8EEF7]">
                  <th className="py-4 px-6 font-mono font-bold uppercase tracking-wider text-[#64748B]">Evaluation Dimension</th>
                  <th className="py-4 px-6 font-bold text-[#64748B]">Mass EdTech Bootcamps</th>
                  <th className="py-4 px-6 font-bold text-[#64748B]">University Certifications</th>
                  <th className="py-4 px-6 font-bold text-[#0088CC] bg-[#EAF7FD]">Botmartz FDE Foundry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8EEF7]">
                {archetypes.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F8FCFE]/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#062B49]">{row.dimension}</td>
                    <td className="py-4 px-6 text-[#64748B]">{row.massEdtech}</td>
                    <td className="py-4 px-6 text-[#64748B]">{row.university}</td>
                    <td className="py-4 px-6 font-bold text-[#062B49] bg-[#EAF7FD]/40">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{row.botmartz}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── THE SUPER JOBS ECOSYSTEM ─── */}
      <section id="super-jobs" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
            Industry Compensation Benchmarks
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
            Where FDEs Are Hired & Why They Command Super Salaries
          </h2>
          <p className="text-base sm:text-lg text-[#475569]">
            Forward Deployed Engineers sit between enterprise business requirements and low-level AI systems. They command premium compensation because they eliminate deployment risk.
          </p>
        </div>

        {/* Live Cohort Engineering Action Photo Banner */}
        <div className="mb-12 rounded-2xl overflow-hidden border border-[#D8EEF7] shadow-lg relative aspect-[21/9] sm:aspect-[24/9] bg-slate-900 group">
          <Image
            src="/gallery/gallery-2.jpg"
            alt="Live Systems Architecture Defense and Engineering Lab"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
            <span className="bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 font-semibold">
              Foundry Live Code Defense &amp; Architectural Alignment
            </span>
            <span className="text-sky-300 font-bold hidden sm:inline">Direct 1:1 Review with Soham Sharma</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {superJobs.map((job, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 royal-border royal-border-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#0088CC]" />
                    <span className="font-extrabold text-lg text-[#062B49]">{job.company}</span>
                  </div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#EAF7FD] text-[#0088CC] border border-[#D8EEF7]">
                    {job.badge}
                  </span>
                </div>

                <h3 className="font-bold text-base text-[#062B49] mb-2 leading-snug">
                  {job.role}
                </h3>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-mono font-bold text-xs border border-emerald-200 mb-4">
                  <DollarSign className="w-3.5 h-3.5" />
                  {job.comp}
                </div>

                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                    Why FDEs Are Essential:
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {job.why}
                  </p>
                </div>
              </div>

              <div>
                <div className="pt-4 border-t border-[#D8EEF7]/70">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0088CC] mb-2">
                    Required Deep-Tech Stack:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {job.stack.map((s, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F8FCFE] text-[#062B49] border border-[#D8EEF7]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PREREQUISITES & 3-STAGE SCREENING FUNNEL ─── */}
      <section className="py-20 bg-white border-y border-[#D8EEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
                Technical Bar
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
                Prerequisites & The 3-Stage Admissions Funnel
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                Because every student defends their architecture directly with Founder Soham Sharma, admission is strictly selective. We do NOT teach Python syntax 101.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FCFE] border border-[#D8EEF7]">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#062B49] uppercase tracking-wider">
                      Core Python 3.10+ Proficiency
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Familiarity with asyncio concurrency, class OOP, type annotations, and virtual environments. (Free curated prep material provided upon registration).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FCFE] border border-[#D8EEF7]">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#062B49] uppercase tracking-wider">
                      Basic Systems & Database Literacy
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Understanding of REST APIs, JSON payloads, and basic relational SQL queries (PostgreSQL / SQLite).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FCFE] border border-[#D8EEF7]">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#062B49] uppercase tracking-wider">
                      Terminal, Git & Docker Basics
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Comfort with command-line tools, basic Git branching/PRs, and running Docker containers locally.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FCFE] rounded-3xl p-8 border border-[#D8EEF7] shadow-sm">
              <h3 className="font-extrabold text-xl text-[#062B49] mb-6 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#0088CC]" />
                The 3-Stage Screening Process
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#D8EEF7] font-mono font-bold text-sm text-[#0088CC] flex items-center justify-center shrink-0 shadow-xs">
                    01
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#062B49]">
                      Stage 1: Technical Diagnostic (20 Mins)
                    </h4>
                    <p className="text-xs text-[#475569] mt-1">
                      A fast async assessment evaluating Python fundamentals, API design instincts, and systems awareness.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#D8EEF7] font-mono font-bold text-sm text-[#0088CC] flex items-center justify-center shrink-0 shadow-xs">
                    02
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#062B49]">
                      Stage 2: 1:1 Alignment Review with Soham Sharma (20 Mins)
                    </h4>
                    <p className="text-xs text-[#475569] mt-1">
                      Direct live technical video call with the founder to verify your goals, experience level, and alignment with the 20-seat residency.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#D8EEF7] font-mono font-bold text-sm text-[#0088CC] flex items-center justify-center shrink-0 shadow-xs">
                    03
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#062B49]">
                      Stage 3: Formal Seat Offer & 0% EMI Onboarding
                    </h4>
                    <p className="text-xs text-[#475569] mt-1">
                      Admitted candidates receive an official offer valid for 48 hours to complete enrollment upfront or lock in 0% No-Cost EMI (₹5,000/mo).
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D8EEF7] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B]">
                    Strict Cap
                  </span>
                  <p className="text-sm font-extrabold text-[#062B49]">20 Engineers / Batch</p>
                </div>
                <Link
                  href="#apply"
                  className="btn-royal-primary text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-xs"
                >
                  Start Diagnostic Application
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LIVE COURSE SYLLABUS, ENROLLMENT & CAPSTONE VIEW ─── */}
      <section id="apply" className="py-16">
        <CourseDetailClient course={course} />
      </section>
    </div>
  )
}