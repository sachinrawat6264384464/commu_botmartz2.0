import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Forward Deployed AI Engineering Knowledge Hub | Botmartz Academy',
  description: 'In-depth engineering blueprints, architectural guides, and production benchmarks for Forward Deployed AI Engineers. Written by Principal AI Architect Soham Sharma.',
  keywords: 'forward deployed engineer roadmap, hybrid rag reciprocal rank fusion, langgraph multi agent enterprise, ai engineering guides, production llm serving',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/learn',
  },
  openGraph: {
    title: 'Forward Deployed AI Engineering Knowledge Hub | Botmartz Academy',
    description: 'Deep technical guides on enterprise AI systems, hybrid RAG, deterministic agent loops, and FDE career roadmaps.',
    url: 'https://www.botmartz.com/academy/learn',
    siteName: 'Botmartz Academy',
    type: 'website',
  },
};

const guides = [
  {
    slug: 'forward-deployed-ai-engineer-roadmap',
    title: 'The 2026 Forward Deployed AI Engineer (FDE) Roadmap: Skills, Salaries & Enterprise Architecture',
    description: 'Why the industry is abandoning superficial wrapper builders for Forward Deployed Engineers who bridge foundation models with client infrastructure. Complete breakdown of compensation benchmarks ($160k-$280k / ₹24L-₹65L), required skills, and interview loops.',
    readTime: '14 min read',
    category: 'Career & Industry Blueprint',
  },
  {
    slug: 'hybrid-rag-reciprocal-rank-fusion',
    title: 'Production Hybrid RAG with Reciprocal Rank Fusion (RRF) & Neural Cross-Encoder Reranking',
    description: 'Why pure cosine similarity vector search fails in enterprise document retrieval. Mathematical breakdown of Reciprocal Rank Fusion (k=60), BM25 token weighting, and sub-100ms BGE cross-encoder reranking pipelines.',
    readTime: '18 min read',
    category: 'Retrieval Systems',
  },
  {
    slug: 'langgraph-deterministic-state-machines',
    title: 'Deterministic Multi-Agent Systems in LangGraph: Checkpointing, PostgreSQL WAL & Guardrails',
    description: 'Architecting resilient autonomous agent loops that never enter infinite non-deterministic cycles. Implementing transactional state transitions, PostgreSQL Write-Ahead Log (WAL) checkpoints, and human-in-the-loop gates.',
    readTime: '16 min read',
    category: 'Agent Orchestration',
  },
  {
    slug: 'prerequisites',
    title: 'Engineering Prerequisites & Pre-Cohort Prep Kit: Python AsyncIO, FastAPI & Docker',
    description: 'The mandatory engineering prerequisites, curated free learning materials, and 15-minute diagnostic self-test required before Day 1 of the Masterclass.',
    readTime: '10 min read',
    category: 'Cohort Baseline & Free Materials',
  },
];

export default function LearnHubPage() {
  return (
    <div className="bg-white min-h-screen text-slate-900 pt-20 font-sans">
      {/* Hero Banner */}
      <section className="relative pt-12 pb-14 border-b border-slate-200 bg-gradient-to-b from-white to-[#F4F6FB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#D9F83B] text-[#162774] text-xs font-extrabold tracking-wider uppercase mb-4">
            Open Engineering Knowledge Hub
          </span>
          <h1 className="font-extrabold text-3xl sm:text-5xl text-[#162774] tracking-tight leading-tight">
            Production Engineering Guides for Forward Deployed AI Engineers
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Zero hand-waving tutorials or trivial toy examples. Deep mathematical derivations, audited code architectures, and production battlecards written by Principal Architect Soham Sharma.
          </p>
        </div>
      </section>

      {/* Live Demo Callout Strip */}
      <div className="bg-[#162774] text-white py-3.5 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9F83B] animate-pulse shrink-0" />
            <span>
              <strong>Upcoming Live Architecture Demo:</strong> Reserve your spot for the next live FDE system walkthrough.
            </span>
          </div>
          <Link
            href="/academy/apply"
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#D9F83B] text-[#162774] font-extrabold text-xs hover:bg-[#cff227] transition-colors shrink-0"
          >
            Reserve Free Demo Seat &rarr;
          </Link>
        </div>
      </div>

      {/* Guide Cards Grid */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guides.map((guide, idx) => (
              <article
                key={guide.slug}
                className="bg-[#F4F6FB] rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-md hover:border-[#162774]/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#162774] bg-white border border-slate-200 px-3 py-1 rounded-full">
                      0{idx + 1} &bull; {guide.category}
                    </span>
                    <span className="text-xs text-slate-500 font-bold">{guide.readTime}</span>
                  </div>

                  <h2 className="font-extrabold text-xl text-[#162774] group-hover:text-[#1D3189] transition-colors leading-snug">
                    <Link href={`/academy/learn/${guide.slug}`}>
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">
                    By Soham Sharma
                  </span>
                  <Link
                    href={`/academy/learn/${guide.slug}`}
                    className="inline-flex items-center text-xs font-extrabold text-[#162774] group-hover:translate-x-1 transition-transform"
                  >
                    Read Architectural Guide &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Masterclass CTA Anchor Box */}
          <div className="mt-14 bg-[#162774] rounded-3xl p-8 sm:p-12 text-white shadow-xl">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9F83B] text-[#162774] text-xs font-extrabold uppercase tracking-wider">
                Master the Complete Stack Live
              </span>
              <h3 className="font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                Forward Deployed AI Engineer (FDE) Masterclass
              </h3>
              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
                Live engineering lectures plus dedicated 1:1 client capstone defense taught directly by Principal Architect Soham Sharma. Strictly capped to 20 seats per batch.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-blue-100">
                <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">Live Weekend Residency</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">Strictly 20 Seats</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">IDFC 0% No-Cost EMI</span>
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/academy/apply"
                  className="px-6 py-3 rounded-xl bg-[#D9F83B] hover:bg-[#cff227] text-[#162774] font-extrabold text-sm transition-all shadow-sm"
                >
                  Apply for Evaluation &rarr;
                </Link>
                <Link
                  href="/academy/fde"
                  className="px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold text-sm transition-all"
                >
                  Explore Complete Syllabus &amp; Rubrics
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
