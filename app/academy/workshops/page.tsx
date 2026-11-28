import { Metadata } from 'next'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  Terminal,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Code2,
  Cpu,
  Layers,
  Globe2,
  Award,
  DollarSign
} from 'lucide-react'
import LeadForm from '@/components/academy/LeadForm'

export const revalidate = 60

export const metadata: Metadata = {
  title: {
    absolute: 'Weekend AI Masterclasses (₹999 / $19) | Botmartz',
  },
  description: 'Weekly Weekend AI Masterclasses: 3-hour live code sessions on Enterprise RAG & LangGraph. 100% of ₹999 credited to 2027 Foundry.',
  keywords: [
    'langgraph workshop',
    'enterprise rag masterclass',
    'neo4j graphrag live course',
    'docling python tutorial',
    'production rag workshop',
    'ragas evaluation tutorial',
    'forward deployed ai engineer workshop',
    'soham sharma live session'
  ],
  alternates: {
    canonical: 'https://www.botmartz.com/academy/workshops',
  },
  openGraph: {
    title: 'Enterprise Grounded RAG & LangGraph Weekend Masterclasses | Botmartz Academy',
    description: 'Build production-grade AI systems live. 3-hour weekend code-along with Soham Sharma. ₹999 INR / $19 USD (100% credited toward March 2027 cohort).',
    url: 'https://www.botmartz.com/academy/workshops',
    siteName: 'Botmartz Academy',
    type: 'website',
    images: [{
      url: 'https://www.botmartz.com/courses/fde-hero.jpg',
      width: 1200,
      height: 630,
      alt: 'Enterprise AI Engineering Weekend Workshops by Botmartz',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise Grounded RAG & LangGraph Weekend Masterclasses | Botmartz Academy',
    description: 'Weekly 3-hour live engineering workshops. ₹999 INR / $19 USD. 100% credited toward March 2027 FDE Foundry.',
    images: ['https://www.botmartz.com/courses/fde-hero.jpg'],
  },
}


export default function WorkshopsPage() {
  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationEvent',
    name: 'Enterprise Knowledge Intelligence & Grounded RAG Weekend Masterclass',
    description: 'An intensive 3-hour live code-along session building layout-aware parsing with Docling, Neo4j GraphRAG, and LangGraph abstention state machines with Soham Sharma.',
    startDate: '2026-11-14T21:00:00+05:30',
    endDate: '2026-11-14T24:00:00+05:30',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'VirtualLocation',
      url: 'https://www.botmartz.com/academy/workshops',
    },
    offers: [
      {
        '@type': 'Offer',
        price: 999,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: 'https://www.botmartz.com/academy/workshops#register',
      },
      {
        '@type': 'Offer',
        price: 19,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: 'https://www.botmartz.com/academy/workshops#register',
      }
    ],
    organizer: {
      '@type': 'Organization',
      name: 'Botmartz Academy',
      url: 'https://www.botmartz.com',
    },
    performer: {
      '@type': 'Person',
      name: 'Soham Sharma',
      jobTitle: 'Founder & Principal AI Systems Architect',
    },
  }

  const workshopTopics = [
    {
      session: 'Workshop 01',
      title: 'Building an Evidence-Grounded Abstention Engine in LangGraph',
      timing: 'Upcoming Weekend · Saturday 09:00 PM – 12:00 AM IST',
      description: 'Move beyond hallucinated answers. Learn how to extract atomic factual claims from LLM completions, verify span-level source citations, and implement a deterministic abstention node in LangGraph that refuses to guess when retrieved evidence is absent or contradictory.',
      deliverable: 'Runnable LangGraph Abstention Engine repository with DeBERTa entailment checking.',
      tools: ['LangGraph', 'Python 3.12', 'DeBERTa', 'FastAPI'],
    },
    {
      session: 'Workshop 02',
      title: 'Ingesting Multi-Column PDFs & Borderless Tables with Docling',
      timing: 'Upcoming Weekend · Sunday 09:00 PM – 12:00 AM IST',
      description: 'Dissect why traditional PDF text converters silently corrupt downstream RAG pipelines. Code a production layout-aware extraction engine using Docling and Unstructured, reconstructing complex financial tables and attaching cryptographic SHA-256 provenance hashes.',
      deliverable: 'Docling Table & Blueprint Extraction Pipeline with bounding box provenance.',
      tools: ['Docling', 'Unstructured', 'Pydantic v2', 'Docker'],
    },
    {
      session: 'Workshop 03',
      title: 'Neo4j GraphRAG: Triples, Ontologies & Multi-Hop Cypher Search',
      timing: 'Upcoming Weekend · Saturday 09:00 PM – 12:00 AM IST',
      description: 'When vector search fails on relational queries. Learn to model domain ontologies, extract subject-predicate-object triples with structured extraction guards, and execute multi-hop Cypher traversals in Neo4j for deep enterprise reasoning.',
      deliverable: 'Production Neo4j Knowledge Graph with live Cypher query interface.',
      tools: ['Neo4j', 'Cypher', 'GraphRAG', 'Python'],
    },
    {
      session: 'Workshop 04',
      title: 'Hybrid RRF Search & Production Observability with Prometheus & Grafana',
      timing: 'Upcoming Weekend · Sunday 09:00 PM – 12:00 AM IST',
      description: 'Combine sparse BM25 with dense pgvector vectors using Reciprocal Rank Fusion (k=60), apply Cohere Rerank 5 Pro, and build Prometheus and Grafana dashboards tracking TTFT, token cost, and Ragas faithfulness metrics.',
      deliverable: 'Hybrid Retrieval Engine with Docker Compose Prometheus/Grafana stack.',
      tools: ['pgvector', 'ColBERTv2', 'Prometheus', 'Grafana', 'Ragas'],
    },
  ]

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
        name: 'Weekend Masterclasses',
        item: 'https://www.botmartz.com/academy/workshops',
      },
    ],
  }

  return (
    <div className="min-h-screen bg-[#F8FCFE] text-[#062B49]">
      {/* ─── STRUCTURED DATA SCRIPT INJECTIONS ─── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ─── HERO SECTION ─── */}
      <section className="relative pt-28 pb-16 overflow-hidden border-b border-[#D8EEF7] bg-gradient-to-b from-white to-[#F5FBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EAF7FD] text-[#0088CC] border border-[#D8EEF7]">
              Weekly Live Engineering Masterclasses
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Fee Credited Toward March 2027 Cohort</span>
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#FBF8EE] text-[#997316] border border-[#D4AF37]/30">
              ₹999 INR / $19 USD
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#062B49] leading-[1.08] mb-6 max-w-5xl">
            Enterprise Knowledge Intelligence & Grounded RAG: <br />
            <span className="royal-gradient-text">Weekly 3-Hour Weekend Masterclasses.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#475569] max-w-3xl leading-relaxed mb-8">
            Experience our high-bar engineering pedagogy live before committing to the full 12-week foundry. Every weekend, Founder & Principal AI Architect <strong>Soham Sharma</strong> leads an intensive 3-hour code-along building production slices of the 6-layer Enterprise Knowledge Intelligence Platform.
          </p>

          {/* Value Hook Box */}
          <div className="mb-8 p-5 rounded-2xl bg-[#EAF7FD]/70 border border-[#D8EEF7] max-w-3xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#D8EEF7] flex items-center justify-center text-[#0088CC] shadow-xs">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC]">
                  Zero Financial Risk Guarantee
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#062B49] mt-0.5">
                  100% of your ₹999 / $19 masterclass fee is credited as a direct tuition deduction toward the March 2027 Forward Deployed AI Engineer cohort.
                </p>
              </div>
            </div>
            <Link
              href="#register"
              className="btn-royal-primary text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-xs"
            >
              Reserve Seat for ₹999
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#sessions"
              className="btn-royal-navy text-white font-bold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2"
            >
              Explore Masterclass Topics
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/academy/fde"
              className="px-6 py-3.5 rounded-xl text-sm font-bold text-[#0088CC] bg-[#EAF7FD] hover:bg-[#D4EEF9] border border-[#D8EEF7] transition-all"
            >
              View Full 12-Week FDE Residency →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SCHEDULE & TIMING ─── */}
      <section className="py-12 bg-white border-b border-[#D8EEF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#F8FCFE] border border-[#D8EEF7]">
              <div className="flex items-center gap-3 mb-2 text-[#0088CC]">
                <Clock className="w-5 h-5" />
                <h3 className="font-bold text-sm text-[#062B49]">Time & Format</h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Saturday or Sunday nights · <strong>09:00 PM – 12:00 AM IST</strong> (11:30 AM – 02:30 PM EST). 100% live interactive coding over Zoom.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FCFE] border border-[#D8EEF7]">
              <div className="flex items-center gap-3 mb-2 text-[#0088CC]">
                <Terminal className="w-5 h-5" />
                <h3 className="font-bold text-sm text-[#062B49]">Runnable Deliverables</h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Walk away with complete, documented GitHub starter repositories, Docker configurations, and test suites ready for production deployment.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FCFE] border border-[#D8EEF7]">
              <div className="flex items-center gap-3 mb-2 text-[#0088CC]">
                <Award className="w-5 h-5" />
                <h3 className="font-bold text-sm text-[#062B49]">Direct Founder Access</h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Taught personally by Soham Sharma. Includes a 30-minute open architecture review session to inspect your own system designs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── UPCOMING MASTERCLASS TOPICS ─── */}
      <section id="sessions" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
            Live Technical Curriculum
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mt-4 mb-4">
            Upcoming Weekend Masterclasses
          </h2>
          <p className="text-base sm:text-lg text-[#475569]">
            Each 3-hour session tackles one specific production bottleneck in enterprise AI systems engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {workshopTopics.map((ws, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-[#D8EEF7] hover:border-[#0088CC]/50 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3 py-1 rounded-full border border-[#D8EEF7]">
                    {ws.session}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#64748B]">
                    {ws.timing}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#062B49] mb-3 leading-snug">
                  {ws.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                  {ws.description}
                </p>

                <div className="p-4 rounded-xl bg-[#F8FCFE] border border-[#D8EEF7] mb-6">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0088CC] mb-1">
                    Verified Code Deliverable:
                  </p>
                  <p className="text-xs font-semibold text-[#062B49]">
                    {ws.deliverable}
                  </p>
                </div>
              </div>

              <div>
                <div className="pt-4 border-t border-[#D8EEF7] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {ws.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F8FCFE] text-[#062B49] border border-[#D8EEF7]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="#register"
                    className="btn-royal-primary text-white text-xs font-bold px-4 py-2 rounded-lg"
                  >
                    Register (₹999 / $19)
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── REGISTRATION & LEAD FORM ─── */}
      <section id="register" className="py-20 bg-white border-t border-[#D8EEF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1 rounded-full border border-[#D8EEF7]">
              Instant Registration
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] tracking-tight mt-3 mb-3">
              Reserve Your Weekend Masterclass Seat
            </h2>
            <p className="text-sm text-[#475569]">
              Seats are capped at 50 engineers per session to ensure live code-along interactivity. 100% of the ₹999 INR / $19 USD fee is credited toward the March 2027 cohort.
            </p>
          </div>

          <div className="bg-[#F8FCFE] rounded-3xl p-6 sm:p-10 border border-[#D8EEF7] shadow-sm">
            <LeadForm
              courseId="workshop-weekend-rag-langgraph"
              courseName="Weekly Weekend Grounded RAG Masterclass"
              amount={999}
            />
          </div>
        </div>
      </section>
    </div>
  )
}