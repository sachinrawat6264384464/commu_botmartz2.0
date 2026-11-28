import { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';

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
    badge: 'Flagship Guide',
    featured: true,
  },
  {
    slug: 'hybrid-rag-reciprocal-rank-fusion',
    title: 'Production Hybrid RAG with Reciprocal Rank Fusion (RRF) & Neural Cross-Encoder Reranking',
    description: 'Why pure cosine similarity vector search fails in enterprise document retrieval. Mathematical breakdown of Reciprocal Rank Fusion (k=60), BM25 token weighting, and sub-100ms BGE cross-encoder reranking pipelines.',
    readTime: '18 min read',
    category: 'Retrieval Systems',
    badge: 'Technical Deep-Dive',
    featured: false,
  },
  {
    slug: 'langgraph-deterministic-state-machines',
    title: 'Deterministic Multi-Agent Systems in LangGraph: Checkpointing, PostgreSQL WAL & Guardrails',
    description: 'Architecting resilient autonomous agent loops that never enter infinite non-deterministic cycles. Implementing transactional state transitions, PostgreSQL Write-Ahead Log (WAL) checkpoints, and human-in-the-loop gates.',
    readTime: '16 min read',
    category: 'Agent Orchestration',
    badge: 'Systems Architecture',
    featured: false,
  },
  {
    slug: 'prerequisites',
    title: 'Engineering Prerequisites & Pre-Cohort Prep Kit: Python AsyncIO, FastAPI & Docker',
    description: 'The mandatory engineering prerequisites, curated free learning materials, and 15-minute diagnostic self-test required before Day 1 of the 3+1 week Masterclass.',
    readTime: '10 min read',
    category: 'Cohort Baseline & Free Materials',
    badge: 'Essential Prep',
    featured: true,
  },
];

export default function LearnHubPage() {
  return (
    <div className="bg-[#F8FCFE] min-h-screen text-brand-body selection:bg-brand-primary selection:text-white">
      {/* Hero Banner */}
      <section className="relative pt-14 pb-16 border-b border-brand-border overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[320px] bg-gradient-to-b from-brand-lightBlue/50 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full royal-badge-gold text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <BookOpen size={13} className="text-amber-600" />
            <span>Open Engineering Knowledge Hub</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-navy tracking-tight leading-tight">
            Production Engineering Guides for Forward Deployed AI Engineers
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-body leading-relaxed">
            Zero hand-waving tutorials or trivial toy examples. Deep mathematical derivations, audited code architectures, and production battlecards written by Principal Architect Soham Sharma.
          </p>
        </div>
      </section>

      {/* Live Demo Callout Strip */}
      <div className="bg-brand-navy text-white py-3.5 px-4 text-center">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>
              <strong>Upcoming Live Architecture Demo:</strong> Saturday Nov 21 &amp; Sunday Nov 22, 2026 (7:00 PM IST / 9:30 AM EST).
            </span>
          </div>
          <Link
            href="/#enroll"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cyan text-brand-navy font-bold text-xs hover:bg-cyan-300 transition-colors shrink-0"
          >
            <span>Reserve Free Demo Seat (Capped to 50)</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Guide Cards Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guides.map((guide) => (
              <article
                key={guide.slug}
                className="bg-white rounded-3xl border border-brand-border p-7 shadow-sm hover:shadow-xl hover:border-brand-primary/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-primary bg-brand-lightBlue/60 px-2.5 py-1 rounded-md">
                      {guide.category}
                    </span>
                    <span className="text-[11px] text-brand-muted font-mono">{guide.readTime}</span>
                  </div>

                  <h2 className="font-display font-extrabold text-xl text-brand-navy group-hover:text-brand-primary transition-colors leading-snug">
                    <Link href={`/academy/learn/${guide.slug}`}>
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-brand-body leading-relaxed line-clamp-4">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-brand-border flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-500">
                    By Soham Sharma
                  </span>
                  <Link
                    href={`/academy/learn/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary group-hover:translate-x-1 transition-transform"
                  >
                    <span>Read Architectural Guide</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Masterclass CTA Anchor Box */}
          <div className="mt-16 bg-gradient-to-br from-brand-navy via-[#0C1B3B] to-[#0A1128] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cyan">
                Master the Complete Stack Live
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                Forward Deployed AI Engineer (FDE) Masterclass
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                3 + 1 Weeks: 3 weeks of daily 2-hour live engineering lectures (Mon–Fri) + a dedicated +1 week of 1:1 client capstone defense taught directly by Principal Architect Soham Sharma. Strictly capped to 20 seats per batch.
              </p>
              <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Free Live Demo: Nov 21 &amp; 22 (7 PM IST)
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Batch 1 Kickoff: Dec 7, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" /> IDFC 0% No-Cost EMI (from ₹5,416/mo)
                </span>
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/#enroll"
                  className="px-6 py-3 rounded-2xl bg-brand-cyan hover:bg-cyan-300 text-brand-navy font-display font-extrabold text-sm transition-all shadow-lg hover:shadow-cyan-500/25"
                >
                  Book Free Live Demo (Nov 21/22) →
                </Link>
                <Link
                  href="/academy/fde"
                  className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-display font-bold text-sm transition-all"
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
