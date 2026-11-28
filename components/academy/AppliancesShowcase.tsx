'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  ShieldCheck, 
  Activity, 
  Database, 
  Network, 
  Cpu, 
  FileCheck2, 
  Terminal, 
  Lock, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  Play, 
  Check, 
  Copy,
  Server,
  Zap,
  BarChart3,
  GitBranch,
  Search,
  Scale
} from 'lucide-react';
import { ApplianceSimulatorHost } from './ApplianceInteractiveSimulators';

interface ApplianceStep {
  name: string;
  role: string;
  detail: string;
  badge: string;
}

interface Appliance {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  badge: string;
  image: string;
  techStack: string[];
  metrics: {
    label: string;
    value: string;
    sub: string;
    status: 'good' | 'neutral' | 'excellent';
  }[];
  steps: ApplianceStep[];
  codeTitle: string;
  codeSnippet: string;
  acceptanceCriteria: string[];
}

const APPLIANCES: Appliance[] = [
  {
    id: 'customer-service',
    number: '01',
    title: 'Enterprise Customer Service & Support Triage Engine',
    tagline: 'Deterministic SLA escalation, multi-turn state machines, and human-in-the-loop approval gates.',
    category: 'Agentic State Machines',
    badge: 'LANGGRAPH • POSTGRESQL WAL • HITL',
    image: '/images/architecture/agent-dag-3d.png',
    techStack: ['LangGraph', 'PostgreSQL WAL', 'FastAPI', 'Pydantic v2', 'Redis Pub/Sub', 'Docker'],
    metrics: [
      { label: 'P95 Latency', value: '180ms', sub: 'FastAPI + streaming', status: 'excellent' },
      { label: 'State Checkpoint', value: 'WAL #4120', sub: 'Postgres durability', status: 'good' },
      { label: 'Autonomous SLA', value: '94.2%', sub: 'Zero human touch', status: 'excellent' },
      { label: 'Ungrounded Calls', value: '0.00%', sub: 'Strict Pydantic tool schema', status: 'excellent' },
    ],
    steps: [
      {
        name: 'Ingestion & Intent Triage',
        role: 'FastAPI + Pydantic v2',
        detail: 'Normalizes inbound customer tickets, checks rate limits, and extracts intent with zero-prompt leakage.',
        badge: '18ms'
      },
      {
        name: 'Cyclical Agent Loop',
        role: 'LangGraph StateGraph',
        detail: 'Executes stateful reasoning cycles with PostgreSQL WAL checkpoints ensuring 100% crash durability.',
        badge: 'WAL Commit'
      },
      {
        name: 'Human-in-the-Loop Gate',
        role: 'Supervisor Queue',
        detail: 'Pauses execution when financial refund thresholds (> $500) are exceeded, awaiting supervisor sign-off.',
        badge: 'HITL Active'
      },
      {
        name: 'CRM Mutation Tool Bus',
        role: 'Idempotent Webhooks',
        detail: 'Dispatches signed HMAC webhooks to Zendesk/Salesforce with double-write protection and audit logs.',
        badge: '200 OK'
      }
    ],
    codeTitle: 'LangGraph Cyclical State Machine with PostgreSQL WAL Persistence',
    codeSnippet: `from langgraph.graph import StateGraph, END
from langgraph.checkpoint.postgres import PostgresSaver
from pydantic import BaseModel, Field

class TicketState(BaseModel):
    ticket_id: str
    user_tier: str
    inquiry_text: str
    sla_seconds_remaining: int
    intent: str = ""
    escalation_required: bool = False
    supervisor_approval: bool = False

def triage_intent_node(state: TicketState) -> dict:
    # Deterministic intent classification with schema bounds
    intent = classifier.classify(state.inquiry_text)
    needs_hitl = (intent == "REFUND_REQUEST" and state.user_tier != "ENTERPRISE_VIP")
    return {"intent": intent, "escalation_required": needs_hitl}

def hitl_gate_node(state: TicketState) -> dict:
    if state.escalation_required and not state.supervisor_approval:
        # Pause state in PostgreSQL WAL for human supervisor CLI approval
        return {"awaiting_human_decision": True}
    return {"awaiting_human_decision": False}

# Build workflow DAG
workflow = StateGraph(TicketState)
workflow.add_node("triage", triage_intent_node)
workflow.add_node("hitl_gate", hitl_gate_node)
workflow.set_entry_point("triage")
workflow.add_conditional_edges("triage", router_condition)

# Compile with durable PostgreSQL Checkpointer
checkpointer = PostgresSaver.from_conn_string(os.getenv("DATABASE_URL"))
appliance = workflow.compile(checkpointer=checkpointer)`,
    acceptanceCriteria: [
      '100% crash recovery: If process crashes midway through conversation, state restores exactly from PostgreSQL WAL.',
      'Strict Pydantic tool calling: Rejects any hallucinated or malformed tool arguments before touching the CRM.',
      'SLA escalations strictly respect FIFO queues with real-time Redis websocket broadcast to tier-3 engineers.'
    ]
  },
  {
    id: 'healthcare-claims',
    number: '02',
    title: 'Healthcare & Insurance Claims Policy Auditor',
    tagline: 'Automated claim adjudication against 300+ page policy riders with multi-hop GraphRAG and cross-encoders.',
    category: 'GraphRAG & Document AI',
    badge: 'DOCLING • NEO4J GRAPHRAG • COHERE RERANK',
    image: '/images/architecture/system-stack-3d.png',
    techStack: ['IBM Docling', 'Neo4j Cypher', 'Cohere Rerank v3', 'pgvector', 'FastAPI', 'Pydantic v2'],
    metrics: [
      { label: 'Table OCR Fidelity', value: '99.8%', sub: 'Docling AST Parser', status: 'excellent' },
      { label: 'Graph Traversal', value: '3-Hop', sub: 'Cypher path in 42ms', status: 'good' },
      { label: 'Citation Grounding', value: '100.0%', sub: 'Zero unsupported claims', status: 'excellent' },
      { label: 'Abstention Gate', value: 'Conf < 92%', sub: 'Triggers manual audit', status: 'good' },
    ],
    steps: [
      {
        name: 'AST Layout Parsing',
        role: 'IBM Docling Engine',
        detail: 'Parses complex multi-column hospital bills and insurance riders, extracting exact table hierarchies and coordinates.',
        badge: '99.8% Table Acc'
      },
      {
        name: 'Entity Knowledge Graph',
        role: 'Neo4j Cypher Traversal',
        detail: 'Builds bi-directional graph connecting ICD-10 medical codes, procedure riders, waiting periods, and room-rent caps.',
        badge: '3-Hop Graph'
      },
      {
        name: 'Neural Cross-Reranking',
        role: 'Cohere Rerank v3',
        detail: 'Reranks retrieved candidate policy clauses using token-level late cross-attention, discarding irrelevant exclusions.',
        badge: 'ColBERT/Cohere'
      },
      {
        name: 'Adjudication Decision',
        role: 'Grounded Adjudicator',
        detail: 'Computes exact payable amount with clause-by-clause mathematical citations. Rejects claim if evidence is missing.',
        badge: '100% Grounded'
      }
    ],
    codeTitle: 'Multi-Hop Neo4j Cypher Traversal with Exact Clause Grounding',
    codeSnippet: `// Cypher Query: Multi-Hop Policy Coverage Traversal
MATCH (patient:Patient {id: $patient_id})-[:HOLDS_POLICY]->(policy:InsurancePolicy)
MATCH (claim:HospitalClaim {id: $claim_id})-[:INCLUDES_PROCEDURE]->(proc:MedicalProcedure)
OPTIONAL MATCH (policy)-[cov:COVERS]->(proc)
OPTIONAL MATCH (policy)-[excl:EXCLUDES]->(proc)
OPTIONAL MATCH (policy)-[:HAS_RIDER]->(rider:Rider)-[:MODIFIES]->(proc)
RETURN 
    proc.icd10_code AS code,
    proc.billed_amount AS billed,
    cov.percentage AS coverage_pct,
    cov.room_rent_cap AS cap,
    excl.clause_reference AS exclusion_clause,
    rider.waiting_period_months AS waiting_period;

# Adjudication Evaluation with Formal Abstention
def evaluate_claim_grounding(adjudication_result: dict, policy_evidence: list) -> bool:
    for claim_decision in adjudication_result['decisions']:
        if not claim_decision.has_verifiable_citation(policy_evidence):
            # Enforce 0% unsupported claims: Force abstention
            raise InsufficientEvidenceException(f"Unsupported claim on code {claim_decision.code}")
    return True`,
    acceptanceCriteria: [
      'Zero unsupported factual claims: Any payment or rejection must cite exact policy page, section, and clause number.',
      'Handles complex exclusions: Accurately checks pre-existing condition waiting periods (e.g., 24 vs 36 months).',
      'Table extraction preserves exact row math: Itemized medicine bill totals must match invoice summary to the penny.'
    ]
  },
  {
    id: 'legal-search',
    number: '03',
    title: 'Enterprise Internal Knowledge Base & Legal Document Search',
    tagline: 'Dual-stream hybrid information retrieval combining dense semantic vectors with lexical BM25 and ColBERTv2.',
    category: 'Hybrid Information Retrieval',
    badge: 'DUAL-STREAM BM25 • PGVECTOR • COLBERTV2 • DEBERTA',
    image: '/images/architecture/rag-pipeline-3d.png',
    techStack: ['Dual-Stream BM25', 'pgvector / Qdrant', 'ColBERTv2', 'DeBERTa-v3', 'PyTorch Primitives', 'FastAPI'],
    metrics: [
      { label: 'NDCG@10 Precision', value: '0.938', sub: '+35% over vanilla RAG', status: 'excellent' },
      { label: 'Exact SKU Recall', value: '99.1%', sub: 'BM25 sparse fusion', status: 'excellent' },
      { label: 'End-to-End Latency', value: '84ms', sub: 'p95 search time', status: 'good' },
      { label: 'NLI Contradiction', value: 'Active', sub: 'DeBERTa premise check', status: 'good' },
    ],
    steps: [
      {
        name: 'Hybrid Chunking & OCR',
        role: 'Semantic Markdown Chunker',
        detail: 'Chunks 10-K SEC filings and MSAs while preserving heading trees, cross-references, and parent document contexts.',
        badge: 'Markdown Tree'
      },
      {
        name: 'Dual-Stream Vector & BM25',
        role: 'pgvector + Lucene/BM25',
        detail: 'Executes parallel dense cosine similarity alongside sparse BM25 lexical token index for exact legal phrasing.',
        badge: 'Parallel 24ms'
      },
      {
        name: 'Reciprocal Rank Fusion',
        role: 'RRF Algorithm (k=60)',
        detail: 'Fuses rank positions without score calibration distortion, preventing dense semantic drift on technical clauses.',
        badge: 'RRF (k=60)'
      },
      {
        name: 'ColBERTv2 Late Interaction',
        role: 'MaxSim Token Alignment',
        detail: 'Computes fine-grained token-level cross-attention matching between query tokens and document token embeddings.',
        badge: 'ColBERTv2'
      }
    ],
    codeTitle: 'Reciprocal Rank Fusion & ColBERTv2 Late Interaction Engine',
    codeSnippet: `import numpy as np

def reciprocal_rank_fusion(dense_ranks: list[str], sparse_ranks: list[str], k: int = 60) -> list[tuple[str, float]]:
    """
    RRF combines reciprocal rank positions from dense semantic retrieval
    and sparse lexical BM25 without requiring score normalization calibration.
    """
    scores = {}
    for rank, doc_id in enumerate(dense_ranks):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank + 1)
    for rank, doc_id in enumerate(sparse_ranks):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank + 1)
    
    sorted_docs = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    return sorted_docs

# ColBERTv2 MaxSim Late Interaction
def colbert_maxsim(query_embeddings, doc_embeddings):
    # Query shape: [num_q_tokens, dim], Doc shape: [num_d_tokens, dim]
    similarity_matrix = np.dot(query_embeddings, doc_embeddings.T)
    # Take max over doc tokens for each query token, then sum over query tokens
    max_sim_per_q_token = np.max(similarity_matrix, axis=1)
    return np.sum(max_sim_per_q_token)`,
    acceptanceCriteria: [
      'Solves the negation problem: Correctly queries "contracts without indemnification liability caps".',
      'NDCG@10 > 0.90 across enterprise test sets containing obscure acronyms and legal definitions.',
      'Zero hallucination: DeBERTa-v3 natural language inference filters out any answer not strictly entailed by premises.'
    ]
  },
  {
    id: 'fintech-audit',
    number: '04',
    title: 'FinTech Automated Bank Statement & Tax Reconciliation Engine',
    tagline: 'Multi-format financial document parser and double-entry ledger reconciler with zero hallucination guarantee.',
    category: 'Financial Engineering',
    badge: 'DOCLING • DOUBLE-ENTRY LEDGER • SHA-256 PROVENANCE',
    image: '/images/architecture/work-delivery-matrix-3d.png',
    techStack: ['Docling', 'PDFPlumber', 'Pydantic v2', 'SQLite / PostgreSQL', 'FastAPI', 'Tailwind'],
    metrics: [
      { label: 'Reconciliation Math', value: '0.00% Error', sub: 'Strict Decimal engine', status: 'excellent' },
      { label: 'Table Cell Acc', value: '99.7%', sub: 'Multi-page statements', status: 'excellent' },
      { label: 'Throughput', value: '120 pgs/min', sub: 'Batched worker pool', status: 'good' },
      { label: 'Ledger Audit Hash', value: 'SHA-256', sub: 'Tamper-evident proof', status: 'excellent' },
    ],
    steps: [
      {
        name: 'Coordinate-Level OCR',
        role: 'Table Structure Extractor',
        detail: 'Extracts exact bounding boxes for debit, credit, date, and description cells across 15+ Indian & US bank layouts.',
        badge: 'Bounding Boxes'
      },
      {
        name: 'Double-Entry Validation',
        role: 'Deterministic Math Engine',
        detail: 'Validates Opening Balance + Sum(Credits) - Sum(Debits) == Closing Balance down to the exact decimal paisa/cent.',
        badge: 'Math Guard'
      },
      {
        name: 'Transaction Categorizer',
        role: 'Few-Shot Embeddings',
        detail: 'Categorizes vendor transactions (GST, TDS, Payroll, AWS) with high confidence and flags anomalies.',
        badge: 'Zero Drift'
      },
      {
        name: 'Cryptographic Audit Trail',
        role: 'Tamper-Proof Ledger Export',
        detail: 'Generates Tally/QuickBooks compliant ledgers stamped with SHA-256 hash chains for statutory compliance.',
        badge: 'SHA-256 Stamped'
      }
    ],
    codeTitle: 'Deterministic Double-Entry Ledger Verification Engine',
    codeSnippet: `from decimal import Decimal
import hashlib

class BankTransaction(BaseModel):
    date: str
    description: str
    debit: Decimal = Decimal("0.00")
    credit: Decimal = Decimal("0.00")
    balance: Decimal
    bounding_box: list[float]

def verify_statement_integrity(opening_balance: Decimal, transactions: list[BankTransaction], closing_balance: Decimal):
    current = opening_balance
    for tx in transactions:
        current = current + tx.credit - tx.debit
        # Assert mathematical balance invariant
        if current != tx.balance:
            raise ReconciliationDiscrepancyError(
                f"Discrepancy at {tx.date} - {tx.description}: Expected {current}, Statement shows {tx.balance}"
            )
    
    assert current == closing_balance, "Opening + Credits - Debits != Closing Balance"
    
    # Generate cryptographic provenance seal
    ledger_bytes = "".join([f"{t.date}|{t.debit}|{t.credit}|{t.balance}" for t in transactions]).encode()
    provenance_hash = hashlib.sha256(ledger_bytes).hexdigest()
    return {"status": "RECONCILED_AUDIT_PASS", "hash": provenance_hash}`,
    acceptanceCriteria: [
      'Deterministic currency math: Zero floating point rounding errors using Python Decimal arithmetic.',
      'Bounding box traceability: Every extracted transaction cell links directly to visual pixels on source PDF.',
      'Flags suspicious tampering: Detects font mismatches or pixel-level manipulations in scanned bank statements.'
    ]
  },
  {
    id: 'vpc-telemetry',
    number: '05',
    title: 'Private VPC Packaging, Prometheus Telemetry & Zero-Leakage Deployment',
    tagline: 'Hardened, air-gapped Docker containerization with Prometheus/Grafana observability and MCP server architecture.',
    category: 'Enterprise MLOps & Security',
    badge: 'DOCKER • PROMETHEUS • GRAFANA • MCP • ZERO-LEAKAGE',
    image: '/images/architecture/system-stack-3d.png',
    techStack: ['Docker Compose', 'vLLM', 'Prometheus', 'Grafana', 'MCP (Model Context Protocol)', 'OpenTelemetry'],
    metrics: [
      { label: 'Egress Traffic', value: '0.00 KB', sub: 'Strict Air-Gapped VPC', status: 'excellent' },
      { label: 'Time to First Token', value: '14ms', sub: 'vLLM PagedAttention', status: 'excellent' },
      { label: 'Distributed Tracing', value: '100%', sub: 'OpenTelemetry Spans', status: 'good' },
      { label: 'Container Security', value: '0 High CVEs', sub: 'CIS Docker benchmark', status: 'excellent' },
    ],
    steps: [
      {
        name: 'Multi-Stage Container',
        role: 'CIS Hardened Dockerfile',
        detail: 'Builds non-root, read-only root filesystem container with stripped glibc dependencies and zero attack surface.',
        badge: 'Zero High CVEs'
      },
      {
        name: 'vLLM Serving Engine',
        role: 'PagedAttention Engine',
        detail: 'Deploys quantized open-weights (DeepSeek-R1 / Llama 3.3 / Qwen 2.5) with continuous dynamic batching.',
        badge: '14ms TTFT'
      },
      {
        name: 'MCP Tool Server Bus',
        role: 'Model Context Protocol',
        detail: 'Exposes private corporate databases and microservices safely via standardized JSON-RPC MCP server endpoints.',
        badge: 'Type-Safe MCP'
      },
      {
        name: 'Prometheus & Grafana',
        role: 'Live Operational Telemetry',
        detail: 'Scrapes GPU VRAM utilization, TTFT, token throughput, and p99 latency into customizable enterprise dashboards.',
        badge: 'Prometheus 200'
      }
    ],
    codeTitle: 'Air-Gapped Dockerfile Spec & Prometheus Metrics Exporter',
    codeSnippet: `# Production Hardened Multi-Stage Dockerfile for Private VPC
FROM python:3.11-slim-bookworm AS builder
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends build-essential && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

FROM python:3.11-slim-bookworm AS runner
WORKDIR /app
# Run as non-root user with minimal privilege
RUN groupadd -g 10001 botmartz && useradd -u 10001 -g botmartz appuser
COPY --from=builder /root/.local /home/appuser/.local
COPY --chown=appuser:botmartz ./src ./src

ENV PATH=/home/appuser/.local/bin:$PATH
ENV PYTHONUNBUFFERED=1
USER 10001:10001

# Prometheus Metrics Scraping Endpoint
EXPOSE 8000 9090
HEALTHCHECK --interval=15s --timeout=3s --retries=3 \\
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/healthz')"

ENTRYPOINT ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
    acceptanceCriteria: [
      'Passes CIS Docker benchmark and Trivy container security scans with zero critical or high vulnerabilities.',
      'Strict air-gap network policy: Appliance functions 100% offline with zero outbound internet egress.',
      'Comprehensive Prometheus scrape targets with Grafana alerts for GPU memory pressure and latency spikes.'
    ]
  }
];

export default function AppliancesShowcase() {
  const [selectedId, setSelectedId] = useState<string>('customer-service');
  const [activeTab, setActiveTab] = useState<'simulator' | 'architecture' | 'code' | 'acceptance'>('simulator');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const activeAppliance = APPLIANCES.find(a => a.id === selectedId) || APPLIANCES[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeAppliance.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="w-full space-y-8">
      {/* ─────────────────────────────────────────────────────────────
          1. INTERACTIVE APPLIANCE SELECTOR TABS
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        {APPLIANCES.map((appliance) => {
          const isSelected = appliance.id === selectedId;
          return (
            <motion.button
              key={appliance.id}
              onClick={() => {
                setSelectedId(appliance.id);
                setActiveTab('simulator');
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`relative text-left p-3.5 sm:p-4 rounded-xl border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#0F172A] border-[#0F172A] text-white shadow-md'
                  : 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
              }`}
            >
              {/* Header inside tab */}
              <div className="flex items-center justify-between w-full mb-2">
                <span
                  className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                    isSelected
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {appliance.number}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="activeTabDot"
                    className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"
                  />
                )}
              </div>

              {/* Title inside tab */}
              <div className="space-y-1">
                <div
                  className={`font-bold text-xs sm:text-[13px] leading-tight line-clamp-2 ${
                    isSelected ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {appliance.title}
                </div>
                <div
                  className={`text-[10px] font-mono truncate ${
                    isSelected ? 'text-sky-300' : 'text-[#64748B]'
                  }`}
                >
                  {appliance.category}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. ACTIVE APPLIANCE DEEP DIVE CONTAINER WITH FRAMER MOTION
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeAppliance.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="rounded-2xl bg-white border border-[#CBD5E1] shadow-lg overflow-hidden"
        >
          {/* Header Banner */}
          <div className="p-6 sm:p-8 bg-[#0F172A] text-white border-b border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    APPLIANCE {activeAppliance.number} OF 05
                  </span>
                  <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    PRODUCTION AUDITED
                  </span>
                  <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                    {activeAppliance.category}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                  {activeAppliance.title}
                </h3>
                <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                  {activeAppliance.tagline}
                </p>
              </div>

              {/* Badges strip */}
              <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 shrink-0">
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-white/10 text-white border border-white/15">
                  {activeAppliance.badge}
                </span>
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <Activity size={13} className="text-sky-400 animate-spin" />
                  <span>Real-time WAL Checkpointed</span>
                </div>
              </div>
            </div>

            {/* Live Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80">
              {activeAppliance.metrics.map((metric, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between"
                >
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                    {metric.label}
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg sm:text-xl font-bold font-mono text-white">
                      {metric.value}
                    </span>
                  </div>
                  <span className="text-[10px] text-sky-400 font-mono mt-0.5 block truncate">
                    {metric.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sub-Navigation Tabs: Simulator vs Architecture vs Code vs Acceptance */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab('simulator')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === 'simulator'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-slate-200/60'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Interactive Simulator</span>
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === 'architecture'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-slate-200/60'
                }`}
              >
                <Network size={13} />
                <span>Architecture Flow</span>
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === 'code'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-slate-200/60'
                }`}
              >
                <Terminal size={13} />
                <span>Production Code</span>
              </button>
              <button
                onClick={() => setActiveTab('acceptance')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === 'acceptance'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-slate-200/60'
                }`}
              >
                <FileCheck2 size={13} />
                <span>Acceptance Criteria</span>
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>Candidate Portfolio Deliverable</span>
            </div>
          </div>

          {/* Tab Content Display */}
          <div className="p-6 sm:p-8">
            {/* ─────────────────────────────────────────────────────────────
                TAB 0: LIVE INTERACTIVE SIMULATOR (Awwwards Interactive Visual)
            ───────────────────────────────────────────────────────────── */}
            {activeTab === 'simulator' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-bold text-base text-[#0F172A] flex items-center gap-2">
                      <Zap size={16} className="text-[#0284C7]" />
                      <span>Live Production Appliance Simulator</span>
                    </h4>
                    <p className="text-xs text-[#475569]">
                      Simulate scenarios, human-in-the-loop gates, multi-hop graph traversals, and cryptographic invariant validations in real-time.
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                    100% Deterministic Execution
                  </span>
                </div>

                {/* The Interactive Appliance Simulator */}
                <ApplianceSimulatorHost applianceId={activeAppliance.id} />
              </motion.div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                TAB 1: ARCHITECTURE FLOW VISUALIZER
            ───────────────────────────────────────────────────────────── */}
            {activeTab === 'architecture' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-bold text-base text-[#0F172A] flex items-center gap-2">
                      <Layers size={16} className="text-[#0284C7]" />
                      <span>Multi-Stage Execution Pipeline</span>
                    </h4>
                    <p className="text-xs text-[#475569]">
                      End-to-end dataflow from raw client input to containerized, validated output.
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    Deterministic &bull; Zero Hallucination
                  </span>
                </div>

                {/* 3D Appliance Architecture Visual Banner */}
                <div className="relative w-full aspect-[21/8] sm:aspect-[24/8] rounded-xl overflow-hidden border border-[#E2E8F0] bg-slate-950 shadow-sm group">
                  <Image
                    src={activeAppliance.image}
                    alt={activeAppliance.title}
                    fill
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-mono pointer-events-none">
                    <span className="bg-slate-900/80 backdrop-blur-xs px-2.5 py-0.5 rounded border border-slate-700">
                      Appliance {activeAppliance.number} Architecture
                    </span>
                    <span className="text-emerald-400 font-bold hidden sm:inline">100% Verified Production Topology</span>
                  </div>
                </div>

                {/* Animated Pipeline Graphic */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                  {activeAppliance.steps.map((step, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -3 }}
                      className="relative p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs flex flex-col justify-between space-y-3 group hover:border-[#0284C7] transition-all"
                    >
                      {/* Step Indicator Header */}
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-[11px] w-6 h-6 rounded-md bg-[#0F172A] text-white flex items-center justify-center">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                          {step.badge}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="space-y-1.5">
                        <div className="font-bold text-sm text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                          {step.name}
                        </div>
                        <div className="font-mono text-[11px] text-[#0284C7] font-semibold">
                          {step.role}
                        </div>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          {step.detail}
                        </p>
                      </div>

                      {/* Micro bottom status */}
                      <div className="pt-2 border-t border-slate-200/70 flex items-center gap-1.5 text-[10px] font-mono text-emerald-700">
                        <CheckCircle2 size={12} className="text-emerald-600" />
                        <span>Verified In Production</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack Pills Footer */}
                <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-[#64748B] uppercase text-[11px]">
                      Core Technologies:
                    </span>
                    {activeAppliance.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-[#0F172A] border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono text-xs text-[#0284C7] font-bold flex items-center gap-1">
                    <Sparkles size={13} />
                    <span>Ships In Candidate Portfolio</span>
                  </span>
                </div>
              </motion.div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                TAB 2: PRODUCTION CODE SNIPPET
            ───────────────────────────────────────────────────────────── */}
            {activeTab === 'code' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-sm text-[#0F172A]">
                      {activeAppliance.codeTitle}
                    </h4>
                    <p className="text-xs text-[#475569]">
                      Audited production implementation written in Python / Cypher.
                    </p>
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-mono text-xs font-bold transition-all border border-slate-200"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={13} className="text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="relative rounded-xl bg-[#0B1120] text-slate-100 p-4 sm:p-5 font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed max-h-[380px] shadow-inner">
                  <pre>{activeAppliance.codeSnippet}</pre>
                </div>
              </motion.div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                TAB 3: ACCEPTANCE CRITERIA
            ───────────────────────────────────────────────────────────── */}
            {activeTab === 'acceptance' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-base text-[#0F172A] flex items-center gap-2">
                    <ShieldCheck size={17} className="text-emerald-600" />
                    <span>Enterprise Acceptance &amp; Defense Criteria</span>
                  </h4>
                  <p className="text-xs text-[#475569]">
                    To graduate from the Foundry, candidates must defend this appliance against automated regression suites and live edge-case latency injection.
                  </p>
                </div>

                <div className="space-y-3">
                  {activeAppliance.acceptanceCriteria.map((criterion, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="font-bold" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-bold text-xs sm:text-sm text-[#0F172A]">
                          Acceptance Gate 0{idx + 1}
                        </div>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          {criterion}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

