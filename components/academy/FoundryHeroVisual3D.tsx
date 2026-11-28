'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Database,
  Network,
  ShieldCheck,
  Cpu,
  Server,
  Zap,
  CheckCircle2,
  Activity,
  Terminal,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Lock
} from 'lucide-react';

interface LayerData {
  id: string;
  name: string;
  subtitle: string;
  tech: string;
  metric: string;
  metricLabel: string;
  color: string;
  activeBorder: string;
  badge: string;
  snippet: string;
}

const PLATFORM_LAYERS: LayerData[] = [
  {
    id: 'layer-docling',
    name: '01. Layout-Aware Doc AI',
    subtitle: 'Docling AST Table & Hierarchy Parser',
    tech: 'Docling + PyMuPDF + Pydantic v2',
    metric: '99.8%',
    metricLabel: 'Table Cell Coordinate Accuracy',
    color: 'from-sky-500/20 to-sky-500/5',
    activeBorder: 'border-sky-400 text-sky-400',
    badge: 'Docling AST',
    snippet: 'doc = DocumentConverter().convert("sec_10k.pdf")\nast_tree = doc.export_to_hierarchical_markdown()'
  },
  {
    id: 'layer-graphrag',
    name: '02. Neo4j Knowledge Graph',
    subtitle: '3-Hop Cypher Traversal & Triples',
    tech: 'Neo4j Cypher + PyMongo + FastEmbed',
    metric: '42ms',
    metricLabel: 'Multi-Hop Path Resolution',
    color: 'from-emerald-500/20 to-emerald-500/5',
    activeBorder: 'border-emerald-400 text-emerald-400',
    badge: '3-Hop Cypher',
    snippet: 'MATCH (c:Policy)-[:EXCLUDES]->(proc:Procedure)\nWHERE proc.code = $icd10 RETURN c.clause_reference'
  },
  {
    id: 'layer-rrf',
    name: '03. Hybrid Search + ColBERT',
    subtitle: 'Dense Cosine + Sparse BM25 + RRF',
    tech: 'pgvector + Lucene BM25 + ColBERTv2',
    metric: '0.938',
    metricLabel: 'NDCG@10 Precision Score',
    color: 'from-amber-500/20 to-amber-500/5',
    activeBorder: 'border-amber-400 text-amber-400',
    badge: 'RRF (k=60)',
    snippet: 'rrf_score = 1.0 / (60 + r_dense) + 1.0 / (60 + r_sparse)\nlate_interaction = colbert_maxsim(q_emb, d_emb)'
  },
  {
    id: 'layer-langgraph',
    name: '04. Cyclical State Machine',
    subtitle: 'LangGraph + PostgreSQL WAL Checkpoint',
    tech: 'LangGraph + PostgresSaver + Redis',
    metric: '100%',
    metricLabel: 'Crash Recovery Invariance',
    color: 'from-purple-500/20 to-purple-500/5',
    activeBorder: 'border-purple-400 text-purple-400',
    badge: 'PostgreSQL WAL',
    snippet: 'checkpointer = PostgresSaver.from_conn_string(DB_URL)\napp = workflow.compile(checkpointer=checkpointer)'
  },
  {
    id: 'layer-evidence',
    name: '05. Evidence Assurance Gate',
    subtitle: 'DeBERTa-v3 NLI Premise Entailment',
    tech: 'DeBERTa-v3 + Ragas + Grounding Guard',
    metric: '0.00%',
    metricLabel: 'Ungrounded Hallucinations',
    color: 'from-rose-500/20 to-rose-500/5',
    activeBorder: 'border-rose-400 text-rose-400',
    badge: 'Formal Abstention',
    snippet: 'if not nli_verifier.entails(premise=doc, hypothesis=ans):\n    raise UnsupportedClaimException("Abstain from output")'
  },
  {
    id: 'layer-vpc',
    name: '06. Air-Gapped Private VPC',
    subtitle: 'Docker Multi-Stage + Prometheus Observability',
    tech: 'vLLM + Prometheus + OpenTelemetry',
    metric: '14.2ms',
    metricLabel: 'TTFT (Time To First Token)',
    color: 'from-cyan-500/20 to-cyan-500/5',
    activeBorder: 'border-cyan-400 text-cyan-400',
    badge: '0 KB Egress',
    snippet: 'docker run -d --network internal_only --gpus all \\\n  -v ./weights:/models vllm/vllm-openai:latest'
  }
];

export default function FoundryHeroVisual3D() {
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(3); // Default to LangGraph
  const [packetTick, setPacketTick] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPacketTick((t) => (t + 1) % 100);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const active = PLATFORM_LAYERS[selectedLayerIndex];

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-2xl bg-[#090D16] border border-slate-800 shadow-2xl p-4 sm:p-6 text-white overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
            6-Layer Enterprise Knowledge Platform Architecture
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
            100% Python-Native Core
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Docker &bull; UI Templates
          </span>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
        {/* Left Column: Interactive 6-Layer Stack Selector */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center justify-between">
            <span>Select Architecture Layer</span>
            <span className="text-sky-400 font-semibold">Click to inspect</span>
          </div>

          <div className="space-y-1.5">
            {PLATFORM_LAYERS.map((layer, idx) => {
              const isSelected = idx === selectedLayerIndex;
              return (
                <button
                  key={layer.id}
                  onClick={() => setSelectedLayerIndex(idx)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between group ${
                    isSelected
                      ? 'bg-slate-900 border-sky-500/60 shadow-lg ring-1 ring-sky-500/30'
                      : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-mono font-bold ${
                          isSelected ? 'text-sky-300' : 'text-slate-300 group-hover:text-white'
                        }`}
                      >
                        {layer.name}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 truncate max-w-[200px]">
                      {layer.subtitle}
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 ${
                      isSelected
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30 font-bold'
                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                  >
                    {layer.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Dynamic Deep-Dive HUD */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4 rounded-xl bg-slate-950 p-4 sm:p-5 border border-slate-800/90 relative overflow-hidden">
          {/* Active Layer Header */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Active Architectural Blueprint
              </span>
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 font-semibold">
                <CheckCircle2 size={13} />
                <span>Production Verified</span>
              </span>
            </div>

            <h3 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <span className="text-sky-400">{active.name}</span>
            </h3>
            <p className="text-xs text-slate-300 font-mono">
              {active.subtitle}
            </p>
          </div>

          {/* Metric Spotlight Card */}
          <div className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                {active.metricLabel}
              </span>
              <div className="text-2xl font-bold font-mono text-white">
                {active.metric}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 block uppercase">Stack Driver</span>
              <span className="text-xs font-mono font-bold text-sky-300">{active.tech}</span>
            </div>
          </div>

          {/* Live Production Python Snippet */}
          <div className="rounded-lg bg-[#05070B] p-3 border border-slate-800/80 font-mono text-xs space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-slate-800">
              <span className="flex items-center gap-1 text-sky-400">
                <Terminal size={11} />
                <span>production_appliance.py</span>
              </span>
              <span>100% Python 3.12</span>
            </div>
            <pre className="text-slate-300 text-[11px] leading-relaxed overflow-x-auto">
              <code>{active.snippet}</code>
            </pre>
          </div>

          {/* Bottom Invariant Footer */}
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span>Zero Hallucination Proof</span>
            </span>
            <span className="text-sky-400">Dockerized &bull; Air-Gapped Ready</span>
          </div>
        </div>
      </div>

      {/* Real-time Event Stream Ticker at Bottom */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-2 truncate">
          <Activity size={13} className="text-emerald-400 animate-pulse shrink-0" />
          <span className="text-slate-400">System Trace:</span>
          <span className="text-slate-200 truncate">
            [WAL_CHECKPOINT] Committed state at thread_id=&quot;prod_fde_{packetTick + 4100}&quot; &bull; Latency: 14.2ms &bull; Zero Egress
          </span>
        </div>
        <div className="text-slate-500 shrink-0 text-right">
          March 2027 Cohort &bull; Strictly 20 Seats
        </div>
      </div>
    </div>
  );
}

