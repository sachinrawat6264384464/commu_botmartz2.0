import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Cpu } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Production Hybrid RAG with Reciprocal Rank Fusion & Cross-Encoders | Botmartz Academy',
  description: 'Deep mathematical derivation and production Python implementation of Hybrid RAG combining BM25 keyword matching with dense ANN embeddings via Reciprocal Rank Fusion (k=60) and BGE Cross-Encoder reranking.',
  keywords: 'hybrid rag reciprocal rank fusion, rrf formula python, bm25 vector reranking, cross encoder bge reranker, production rag architecture',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/learn/hybrid-rag-reciprocal-rank-fusion',
  },
  openGraph: {
    title: 'Production Hybrid RAG with Reciprocal Rank Fusion & Cross-Encoders | Botmartz Academy',
    description: 'Stop using naive cosine similarity in production. Complete mathematical and architectural guide by Principal AI Architect Soham Sharma.',
    url: 'https://www.botmartz.com/academy/learn/hybrid-rag-reciprocal-rank-fusion',
    siteName: 'Botmartz Academy',
    type: 'article',
  },
};

export default function HybridRAGGuidePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Production Hybrid RAG with Reciprocal Rank Fusion (RRF) & Neural Cross-Encoder Reranking',
    description: 'A comprehensive technical blueprint on designing dual-stream retrieval pipelines with BM25, dense vector search, Reciprocal Rank Fusion, and cross-encoder neural rerankers.',
    author: {
      '@type': 'Person',
      name: 'Soham Sharma',
      jobTitle: 'Principal AI Architect & Defence AI Systems Trainer',
      url: 'https://www.linkedin.com/in/soham-sharma/'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Botmartz Academy',
      url: 'https://www.botmartz.com/academy'
    },
    datePublished: '2026-11-05',
    dateModified: '2026-11-05'
  };

  return (
    <div className="bg-[#F8FCFE] min-h-screen text-brand-body selection:bg-brand-primary selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Sticky Demo Banner */}
      <div className="sticky top-0 z-40 bg-brand-navy text-white text-xs py-2.5 px-4 shadow-md flex items-center justify-between gap-4">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">Build this live in our Free Live Architecture Demo with Soham Sharma:</span>
            <span className="font-bold">Saturday Nov 21 &amp; Sunday Nov 22 (7:00 PM IST)</span>
          </div>
          <Link
            href="/#enroll"
            className="px-3 py-1 rounded-full bg-brand-cyan hover:bg-cyan-300 text-brand-navy font-bold text-xs transition-colors shrink-0"
          >
            Reserve Demo Seat →
          </Link>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8">
          <Link
            href="/academy"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-muted hover:text-brand-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Academy Hub</span>
          </Link>
        </div>

        <header className="space-y-4 pb-8 border-b border-brand-border">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full royal-badge-gold text-xs font-mono font-bold tracking-wider uppercase">
            <span>Retrieval Systems Architecture</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-navy tracking-tight leading-[1.12]">
            Production Hybrid RAG with Reciprocal Rank Fusion &amp; Neural Cross-Encoders
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-brand-muted pt-2">
            <span>Author: <strong>Soham Sharma</strong> (Principal AI Architect)</span>
            <span>&bull;</span>
            <span>18 min read</span>
            <span>&bull;</span>
            <span>Updated: November 2026</span>
          </div>
        </header>

        <div className="mt-10 space-y-8 text-base text-slate-700 leading-relaxed font-sans">
          <p className="text-lg text-slate-800 leading-relaxed font-medium">
            The overwhelming majority of production RAG failures in enterprise settings are not caused by LLM hallucination during generation. They are caused by <strong>retrieval failure</strong>: naive bi-encoder vector embeddings simply cannot distinguish between specific serial numbers, statutory legal clauses, or financial line items where a single character difference completely changes the semantic truth.
          </p>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            1. Why Pure Dense Vector Search Fails in the Enterprise
          </h2>
          <p>
            Standard bi-encoder models (e.g. OpenAI `text-embedding-3-large` or standard BERT embeddings) compress an entire passage into a single dense vector. While exceptional at broad semantic matching (&ldquo;automobile repair&rdquo; matching &ldquo;car mechanic fixes&rdquo;), they exhibit fatal blind spots in high-consequence enterprise domains:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Exact Identifiers:</strong> Product SKU `AN-94812-B` and `AN-94812-C` have cosine similarity exceeding 0.98 yet refer to incompatible mechanical assemblies.</li>
            <li><strong>Negations &amp; Exclusions:</strong> &ldquo;Contracts not subject to California jurisdiction&rdquo; retrieves documents heavily discussing California jurisdiction.</li>
            <li><strong>Out-of-Vocabulary Domain Terms:</strong> Proprietary enterprise nomenclature, internal project codenames, and chemical formulas.</li>
          </ul>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            2. The Dual-Stream Retrieval Pipeline
          </h2>
          <p>
            To achieve zero retrieval failure, production Forward Deployed AI Engineers implement a dual-stream architecture:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Stream A (Sparse Inverted Index):</strong> BM25 Okapi token scoring using exact term frequency and inverse document frequency.</li>
            <li><strong>Stream B (Dense ANN Index):</strong> High-dimensional HNSW vector search (using Qdrant or pgvector) with cosine or inner-product metrics.</li>
            <li><strong>Rank Fusion:</strong> Merging both ranked candidate lists using <em>Reciprocal Rank Fusion (RRF)</em>.</li>
            <li><strong>Cross-Encoder Neural Reranking:</strong> Passing the top merged candidates through a full cross-attention transformer (`BGE-Reranker-Large`).</li>
          </ol>

          {/* Mathematical RRF Card */}
          <div className="my-8 p-6 sm:p-8 rounded-3xl bg-brand-navy text-white shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-brand-cyan">
              <Cpu size={20} />
              <h3 className="font-display font-extrabold text-xl text-white">
                Mathematical Formulation: Reciprocal Rank Fusion (RRF)
              </h3>
            </div>
            <p className="text-sm text-slate-300">
              Unlike linear score combinations (which require fragile score normalization between unbounded BM25 scores and [0,1] cosine similarities), RRF relies purely on candidate positions:
            </p>
            <div className="p-4 rounded-xl bg-[#070D1E] font-mono text-center text-sm sm:text-base text-brand-cyan border border-brand-primary/30">
              RRF_Score(d) = ∑ [ 1 / ( k + r_m(d) ) ] for m ∈ M
            </div>
            <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc pl-5">
              <li><strong>d:</strong> The candidate document chunk.</li>
              <li><strong>M:</strong> The set of retrieval systems (Stream A: BM25, Stream B: Dense ANN).</li>
              <li><strong>r_m(d):</strong> The rank (1-indexed) of document d within system m.</li>
              <li><strong>k:</strong> Smoothing constant, empirically standardized at <strong>k = 60</strong> in enterprise literature to prevent high ranks from overwhelming the distribution.</li>
            </ul>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            3. Production Python Implementation
          </h2>
          <p>
            Here is the production implementation of the Reciprocal Rank Fusion aggregator used in the Botmartz FDE Masterclass:
          </p>

          <div className="rounded-2xl bg-[#0A1128] border border-brand-primary/20 p-5 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto shadow-lg">
            <pre>{`from typing import List, Dict, Any
from collections import defaultdict

def reciprocal_rank_fusion(
    bm25_results: List[Dict[str, Any]], 
    dense_results: List[Dict[str, Any]], 
    k: int = 60,
    top_n: int = 25
) -> List[Dict[str, Any]]:
    """
    Fuses sparse lexical and dense semantic retrieval rankings.
    Preserves document metadata and SHA-256 integrity hashes.
    """
    rrf_scores = defaultdict(float)
    doc_lookup = {}

    # Rank Stream 1: BM25 Lexical
    for rank, doc in enumerate(bm25_results, start=1):
        doc_id = doc["id"]
        rrf_scores[doc_id] += 1.0 / (k + rank)
        doc_lookup[doc_id] = doc

    # Rank Stream 2: Dense Semantic Vector
    for rank, doc in enumerate(dense_results, start=1):
        doc_id = doc["id"]
        rrf_scores[doc_id] += 1.0 / (k + rank)
        if doc_id not in doc_lookup:
            doc_lookup[doc_id] = doc

    # Sort merged results by fused score descending
    sorted_docs = sorted(
        rrf_scores.items(), 
        key=lambda item: item[1], 
        reverse=True
    )[:top_n]

    return [
        {**doc_lookup[doc_id], "rrf_score": score} 
        for doc_id, score in sorted_docs
    ]`}</pre>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            4. Cross-Encoder Reranking: Sub-100ms Precision
          </h2>
          <p>
            While RRF delivers exceptional recall by merging candidate pools, it does not perform deep inter-token cross-attention. In the final stage of an enterprise pipeline, the top 25 RRF candidates are scored using a cross-encoder model:
          </p>
          <div className="p-5 rounded-2xl bg-white border border-brand-border space-y-3">
            <h4 className="font-display font-bold text-base text-brand-navy flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-600" /> Bi-Encoder vs. Cross-Encoder Mechanics
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <strong>Bi-encoders</strong> encode Query and Document independently into two vectors before calculating cosine similarity. <strong>Cross-encoders</strong> feed `[CLS] Query [SEP] Document [SEP]` simultaneously through transformer self-attention layers, computing all inter-token cross-attention weights. While too computationally expensive to run over millions of chunks, running a cross-encoder over the top 25 RRF candidates executes in <strong>&lt;45ms</strong> on a single T4/A10G GPU.
            </p>
          </div>

          {/* Masterclass CTA Banner */}
          <div className="my-10 p-8 rounded-3xl bg-gradient-to-r from-brand-navy to-[#0C1B3B] text-white space-y-4 shadow-xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cyan">
              Master Enterprise RAG Live
            </span>
            <h3 className="font-display font-extrabold text-2xl text-white">
              Build This Appliance in the FDE Masterclass
            </h3>
            <p className="text-sm text-slate-300">
              During Week 2 of our 3+1 week live cohort, you will build and deploy a production multimodal document intelligence appliance with sub-100ms hybrid search, Qdrant vector indexing, and automated Ragas evaluation.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/#enroll"
                className="px-6 py-3 rounded-2xl bg-brand-cyan hover:bg-cyan-300 text-brand-navy font-display font-extrabold text-sm transition-all"
              >
                Book Free Live Demo (Nov 21/22) →
              </Link>
              <Link
                href="/academy/fde"
                className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-display font-bold text-sm transition-all"
              >
                Review Full Syllabus
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
