'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Cpu,
  Database,
  Terminal,
  Activity,
  Layers,
  Search,
  Lock,
  ArrowRight,
  GitBranch,
  FileCheck2,
  Sliders,
  Zap,
  Server
} from 'lucide-react';

// ============================================================================
// SIMULATOR 1: Support Triage (LangGraph Cyclical State Machine)
// ============================================================================
export function SupportTriageSimulator() {
  const [scenario, setScenario] = useState<'tier1' | 'refund' | 'crash'>('refund');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [supervisorApproved, setSupervisorApproved] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);

  const runScenario = (type: 'tier1' | 'refund' | 'crash') => {
    setScenario(type);
    setIsExecuting(true);
    setActiveStep(1);
    setSupervisorApproved(false);
    setLogs([`[0.0ms] [LANGGRAPH] Initializing StateGraph with TicketState Pydantic bounds`]);

    setTimeout(() => {
      setActiveStep(2);
      if (type === 'tier1') {
        setLogs((prev) => [
          ...prev,
          `[14.2ms] [INTENT_NODE] Intent classified: "ACCOUNT_PASSWORD_RESET" (Conf: 99.4%)`,
          `[22.8ms] [ROUTER] Deterministic branch: FAST_TRACK_TIER1`,
          `[34.1ms] [DISPATCH] Automated resolution payload dispatched. Checkpointing to PostgreSQL WAL...`,
        ]);
        setTimeout(() => {
          setActiveStep(4);
          setIsExecuting(false);
          setLogs((prev) => [...prev, `[48.0ms] [COMPLETED] Ticket #8841 closed. Zero human intervention.`]);
        }, 600);
      } else if (type === 'refund') {
        setLogs((prev) => [
          ...prev,
          `[18.5ms] [INTENT_NODE] Intent classified: "REFUND_REQUEST" (Amount: $4,850.00)`,
          `[24.0ms] [HITL_GATE] Rule triggered: Amount > $500 threshold. Escalation mandatory.`,
          `[31.2ms] [POSTGRES_SAVER] State serialized & durable checkpointed at thread_id="t-8842".`,
          `[45.0ms] [AWAITING] Graph execution paused. Waiting for supervisor sign-off...`,
        ]);
        setActiveStep(3);
        setIsExecuting(false);
      } else {
        // Crash recovery
        setLogs((prev) => [
          ...prev,
          `[12.1ms] [PROCESSING] Complex multi-turn ticket in flight...`,
          `[28.4ms] [SIGKILL] SIMULATED WORKER CRASH (Process ID 4091 killed)`,
          `[65.0ms] [WATCHDOG] Spawned replacement worker. Reading thread_id="t-8843" from PostgreSQL WAL...`,
          `[88.2ms] [RECOVERY] State fully reconstituted at step 2. Continuing workflow with zero message loss.`,
        ]);
        setTimeout(() => {
          setActiveStep(4);
          setIsExecuting(false);
          setLogs((prev) => [...prev, `[112.0ms] [SUCCESS] Resumed and resolved after crash. 100% idempotent.`]);
        }, 800);
      }
    }, 600);
  };

  const approveRefund = () => {
    setSupervisorApproved(true);
    setIsExecuting(true);
    setLogs((prev) => [
      ...prev,
      `[120.4ms] [SUPERVISOR] Human approval received (Auth: lead_ops@botmartz.com)`,
      `[135.2ms] [POSTGRES_SAVER] Resuming graph from checkpoint...`,
      `[148.9ms] [STRIPE_TOOL] Executed refund idempotency key "ref_9042". Amount: $4,850.00`,
      `[162.0ms] [COMPLETED] Ticket resolved and verified.`,
    ]);
    setTimeout(() => {
      setActiveStep(4);
      setIsExecuting(false);
    }, 500);
  };

  return (
    <div className="rounded-xl bg-[#F4F6FB] border border-slate-200 p-5 text-slate-900 space-y-4 shadow-sm">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#162774]">
            Interactive State-Machine Simulator
          </span>
          <span className="text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded-full bg-[#162774]/10 text-[#162774] border border-[#162774]/20">
            LangGraph + PostgreSQL WAL
          </span>
        </div>

        {/* Scenario Controls */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => runScenario('refund')}
            className={`px-3 py-1.5 text-[11px] font-sans rounded-md font-bold transition-all cursor-pointer ${
              scenario === 'refund'
                ? 'bg-[#162774] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#162774] hover:bg-slate-100'
            }`}
          >
            Scenario 1: High-Value Refund (HITL)
          </button>
          <button
            onClick={() => runScenario('tier1')}
            className={`px-3 py-1.5 text-[11px] font-sans rounded-md font-bold transition-all cursor-pointer ${
              scenario === 'tier1'
                ? 'bg-[#162774] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#162774] hover:bg-slate-100'
            }`}
          >
            Scenario 2: Tier-1 Auto
          </button>
          <button
            onClick={() => runScenario('crash')}
            className={`px-3 py-1.5 text-[11px] font-sans rounded-md font-bold transition-all cursor-pointer ${
              scenario === 'crash'
                ? 'bg-[#162774] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#162774] hover:bg-slate-100'
            }`}
          >
            Scenario 3: Server Crash &amp; WAL Resume
          </button>
        </div>
      </div>

      {/* DAG Node Graph Visual */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 relative pt-2">
        {/* Node 1 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep === 1
              ? 'bg-[#162774] border-[#162774] text-white shadow-sm'
              : activeStep > 1
              ? 'bg-white border-[#162774]/40 text-slate-900'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <div className={`text-[10px] font-sans font-bold uppercase flex items-center justify-between ${activeStep === 1 ? 'text-blue-200' : 'text-slate-500'}`}>
            <span>Node 01</span>
            {activeStep > 1 && <CheckCircle2 size={12} className="text-emerald-600" />}
          </div>
          <div className="font-sans font-bold text-xs mt-1">Ticket Ingest</div>
          <div className={`text-[11px] mt-1 ${activeStep === 1 ? 'text-blue-100' : 'text-slate-500'}`}>Pydantic validation</div>
        </div>

        {/* Node 2 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep === 2
              ? 'bg-[#162774] border-[#162774] text-white shadow-sm'
              : activeStep > 2
              ? 'bg-white border-[#162774]/40 text-slate-900'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <div className={`text-[10px] font-sans font-bold uppercase flex items-center justify-between ${activeStep === 2 ? 'text-blue-200' : 'text-slate-500'}`}>
            <span>Node 02</span>
            {activeStep > 2 && <CheckCircle2 size={12} className="text-emerald-600" />}
          </div>
          <div className="font-sans font-bold text-xs mt-1">Deterministic Router</div>
          <div className={`text-[11px] mt-1 ${activeStep === 2 ? 'text-blue-100' : 'text-slate-500'}`}>Intent + Policy Gate</div>
        </div>

        {/* Node 3 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep === 3
              ? 'bg-[#162774] border-[#162774] text-white shadow-sm'
              : activeStep > 3
              ? 'bg-white border-[#162774]/40 text-slate-900'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <div className={`text-[10px] font-sans font-bold uppercase flex items-center justify-between ${activeStep === 3 ? 'text-blue-200' : 'text-slate-500'}`}>
            <span>Node 03 (Checkpoint)</span>
            {activeStep > 3 && <CheckCircle2 size={12} className="text-emerald-600" />}
          </div>
          <div className="font-sans font-bold text-xs mt-1">
            {scenario === 'refund' ? 'HITL Supervisor Gate' : scenario === 'crash' ? 'WAL Crash Recovery' : 'Fast-Track Pass'}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">PostgresSaver State</div>
        </div>

        {/* Node 4 */}
        <div
          className={`p-3 rounded-lg border transition-all ${
            activeStep === 4
              ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200 ring-2 ring-emerald-500/20'
              : 'bg-white border-slate-200 text-slate-500'
          }`}
        >
          <div className="text-[10px] font-sans uppercase text-slate-400 flex items-center justify-between">
            <span>Node 04 (End)</span>
            {activeStep === 4 && <CheckCircle2 size={12} className="text-emerald-400" />}
          </div>
          <div className="font-sans font-bold text-xs mt-1">Resolved &amp; Logged</div>
          <div className="text-[10px] text-slate-400 mt-1">Zero Hallucination</div>
        </div>
      </div>

      {/* HITL Action Required Banner if paused */}
      {activeStep === 3 && scenario === 'refund' && !supervisorApproved && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={18} className="text-amber-400 shrink-0" />
            <div>
              <div className="text-xs font-bold text-amber-200 font-sans">
                CRITICAL INVARIANT PAUSE: Refund $4,850.00 requires Human Supervisor
              </div>
              <div className="text-[11px] text-amber-300/80">
                LangGraph checkpoint persisted safely in PostgreSQL. Click below to simulate human sign-off.
              </div>
            </div>
          </div>
          <button
            onClick={approveRefund}
            className="px-3.5 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold text-xs transition-all flex items-center justify-center gap-1.5 shrink-0 shadow-md"
          >
            <ShieldCheck size={14} />
            <span>[Supervisor Approve Refund]</span>
          </button>
        </motion.div>
      )}

      {/* Terminal Telemetry Output */}
      <div className="rounded-lg bg-white p-3 font-sans text-[11px] leading-relaxed border border-slate-200 text-slate-700 max-h-36 overflow-y-auto">
        <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1.5 mb-1.5 border-b border-slate-800">
          <span className="flex items-center gap-1.5">
            <Terminal size={11} className="text-sky-400" />
            <span>LIVE EXECUTION STREAM (STDOUT)</span>
          </span>
          <span className="text-emerald-400">Zero Uncaught Exceptions</span>
        </div>
        {logs.map((log, i) => (
          <div key={i} className="text-slate-700">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// SIMULATOR 2: Healthcare Claims (Neo4j GraphRAG + Docling AST Parser)
// ============================================================================
export function HealthcareClaimsSimulator() {
  const [selectedCase, setSelectedCase] = useState<'approved' | 'denied' | 'abstain'>('approved');
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditStep, setAuditStep] = useState(3);

  const runAudit = (type: 'approved' | 'denied' | 'abstain') => {
    setSelectedCase(type);
    setIsAuditing(true);
    setAuditStep(1);
    setTimeout(() => {
      setAuditStep(2);
      setTimeout(() => {
        setAuditStep(3);
        setIsAuditing(false);
      }, 400);
    }, 400);
  };

  const cases = {
    approved: {
      bill: 'Stent Implantation (ICD-10 I25.10)',
      amount: '$14,200.00',
      policy: 'Corporate Gold Rider Section 4.2',
      cypher: 'MATCH (c:Claim {id:"C-441"})-[:BILLED_FOR]->(p:Procedure)-[:COVERED_UNDER]->(r:Rider) RETURN r.waiting_period_met',
      verdict: 'APPROVED FOR PAYMENT',
      verdictColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30',
      reason: 'Waiting period: 24 months met (Policy active for 38 months). Co-pay of 10% calculated strictly: $12,780.00 approved.',
      confidence: '99.4%',
    },
    denied: {
      bill: 'Experimental Stem-Cell Therapy',
      amount: '$22,500.00',
      policy: 'General Policy Exclusions Rider Annexure C',
      cypher: 'MATCH (p:Procedure {code:"EXP-99"})-[:EXCLUDED_BY]->(e:ExclusionList) RETURN e.clause_ref',
      verdict: 'CLAIM REJECTED WITH CITED EXCLUSION',
      verdictColor: 'text-rose-400 bg-rose-950/40 border-rose-500/30',
      reason: 'Direct match with Exclusion Clause 9.3 ("Unproven/Investigational Therapies"). Full quote cited to hospital billing.',
      confidence: '98.8%',
    },
    abstain: {
      bill: 'Bilateral Joint Arthroscopy with Ambiguous Notes',
      amount: '$8,900.00',
      policy: 'Musculoskeletal Tier-2 Cap',
      cypher: 'MATCH (c:Claim)-[:HAS_REPORT]->(r:DoctorNote) WHERE r.confidence < 0.85 RETURN r.requires_md_review',
      verdict: 'ABSTENTION TRIGGERED: ESCALATED TO MD AUDITOR',
      verdictColor: 'text-amber-400 bg-amber-950/40 border-amber-500/30',
      reason: 'Confidence score (81.2%) below strict 92% enterprise threshold. System refuses to hallucinate and pauses for Human MD.',
      confidence: '81.2% (Below Gate)',
    },
  };

  const current = cases[selectedCase];

  return (
    <div className="rounded-xl bg-[#F4F6FB] border border-slate-200 p-5 text-slate-900 space-y-4 shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-slate-700">
            Interactive GraphRAG Policy Auditor
          </span>
          <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            IBM Docling + Neo4j Cypher
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => runAudit('approved')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              selectedCase === 'approved'
                ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Case A: Clean Approval
          </button>
          <button
            onClick={() => runAudit('denied')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              selectedCase === 'denied'
                ? 'bg-rose-500 text-white font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Case B: Excluded (Cited)
          </button>
          <button
            onClick={() => runAudit('abstain')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              selectedCase === 'abstain'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Case C: Abstention Safety Gate
          </button>
        </div>
      </div>

      {/* Split Interactive Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Input Bill & Docling AST Bounding Box */}
        <div className="rounded-lg bg-white p-4 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between text-xs font-sans text-slate-400 pb-2 border-b border-slate-800">
            <span className="flex items-center gap-1.5">
              <Layers size={13} className="text-sky-400" />
              <span>DOCLING AST LAYOUT EXTRACTOR</span>
            </span>
            <span className="text-[10px] text-emerald-400">99.8% Table Fidelity</span>
          </div>

          <div className="space-y-2 text-xs font-sans">
            <div className="p-2.5 rounded bg-[#F4F6FB] border border-slate-200 flex justify-between items-center">
              <span className="text-slate-400">Claim Item:</span>
              <span className="text-white font-bold">{current.bill}</span>
            </div>
            <div className="p-2.5 rounded bg-[#F4F6FB] border border-slate-200 flex justify-between items-center">
              <span className="text-slate-400">Billed Total:</span>
              <span className="text-amber-300 font-bold">{current.amount}</span>
            </div>
            <div className="p-2.5 rounded bg-[#F4F6FB] border border-slate-200 flex justify-between items-center">
              <span className="text-slate-400">Cross-Referenced Rider:</span>
              <span className="text-sky-300 truncate max-w-[220px]">{current.policy}</span>
            </div>
          </div>

          {/* Cypher Query Generated */}
          <div className="p-2.5 rounded bg-[#F4F6FB] border border-slate-200 text-[11px] font-sans">
            <span className="text-[10px] text-slate-400 uppercase block mb-1">Generated Neo4j 3-Hop Cypher:</span>
            <code className="text-sky-300 break-all">{current.cypher}</code>
          </div>
        </div>

        {/* Right: Adjudication Verdict & Grounding */}
        <div className="rounded-lg bg-white p-4 border border-slate-200 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-sans text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-400" />
                <span>GROUNDED ADJUDICATION ENGINE</span>
              </span>
              <span className="text-[10px] text-sky-400">Confidence: {current.confidence}</span>
            </div>

            <div className={`mt-3 p-3 rounded-lg border font-sans font-bold text-xs ${current.verdictColor}`}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-current" />
                <span>{current.verdict}</span>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-700 leading-relaxed font-sans bg-[#F4F6FB] p-3 rounded border border-slate-200 text-slate-700">
              {current.reason}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-sans text-slate-400">
            <span>Audit Trail: cryptographically sealed</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <CheckCircle2 size={12} />
              <span>Zero Hallucination Guarantee</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SIMULATOR 3: Dual Stream Search (BM25 + Dense Vector + ColBERT RRF)
// ============================================================================
export function DualStreamSearchSimulator() {
  const [query, setQuery] = useState<'soc2' | 'ebitda' | 'latency'>('soc2');

  const queries = {
    soc2: {
      text: 'SOC2 Type II multi-tenant KMS key rotation schedule',
      bm25: [
        { doc: 'Infra_Security_Doc_v4.pdf', score: 9.84, match: 'Exact keyword match on "KMS key rotation"' },
        { doc: 'Compliance_Checklist_2026.docx', score: 8.12, match: 'Token match on "SOC2 Type II"' },
      ],
      vector: [
        { doc: 'Infra_Security_Doc_v4.pdf', cosine: 0.912, semantic: 'Semantic match: Cryptographic governance policies' },
        { doc: 'AWS_KMS_Envelope_Guide.md', cosine: 0.884, semantic: 'Semantic match: Hardware security module rotation' },
      ],
      winner: 'Infra_Security_Doc_v4.pdf',
      rrfScore: '0.0328 (Rank #1 via RRF formula: 1/(60+1) + 1/(60+1))',
      colbertFidelity: '99.7% Token-to-Token Cross Interaction',
    },
    ebitda: {
      text: 'Q3 cloud infrastructure gross margin vs SaaS ARR guidance',
      bm25: [
        { doc: 'Q3_Earnings_Deck.pdf', score: 9.42, match: 'Matches "gross margin" and "SaaS ARR"' },
        { doc: 'Investor_Briefing_Oct.pdf', score: 7.91, match: 'Matches "guidance"' },
      ],
      vector: [
        { doc: 'Financial_Model_2026.xlsx', cosine: 0.898, semantic: 'Semantic match: Unit economics and operating income' },
        { doc: 'Q3_Earnings_Deck.pdf', cosine: 0.879, semantic: 'Semantic match: Revenue run rate targets' },
      ],
      winner: 'Q3_Earnings_Deck.pdf',
      rrfScore: '0.0322 (Rank #1 via reciprocal rank fusion)',
      colbertFidelity: '98.9% Late Interaction Alignment',
    },
    latency: {
      text: 'Time to first token (TTFT) p99 benchmarks on local vLLM',
      bm25: [
        { doc: 'Inference_Benchmarks_RTX4090.md', score: 9.91, match: 'Matches "vLLM", "TTFT", "p99"' },
        { doc: 'GPU_Slicing_Manual.pdf', score: 7.45, match: 'Matches "benchmarks"' },
      ],
      vector: [
        { doc: 'Inference_Benchmarks_RTX4090.md', cosine: 0.941, semantic: 'Semantic match: TensorRT-LLM and vLLM throughput' },
        { doc: 'Ollama_vs_vLLM_Speed.md', cosine: 0.865, semantic: 'Semantic match: Prompt processing latency' },
      ],
      winner: 'Inference_Benchmarks_RTX4090.md',
      rrfScore: '0.0333 (Unanimous Rank #1 on both streams)',
      colbertFidelity: '99.9% Cross-Encoder Verification',
    },
  };

  const curr = queries[query];

  return (
    <div className="rounded-xl bg-[#F4F6FB] border border-slate-200 p-5 text-slate-900 space-y-4 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-slate-700">
            Hybrid Neural Search Stream Visualizer
          </span>
          <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
            BM25 + pgvector + RRF + ColBERT
          </span>
        </div>

        {/* Query Selector */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => setQuery('soc2')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              query === 'soc2'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Query 1: Security &amp; KMS
          </button>
          <button
            onClick={() => setQuery('ebitda')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              query === 'ebitda'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Query 2: Financial Metrics
          </button>
          <button
            onClick={() => setQuery('latency')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              query === 'latency'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Query 3: TTFT Latency
          </button>
        </div>
      </div>

      {/* Query Bar */}
      <div className="p-3 rounded-lg bg-white border border-slate-200 flex items-center gap-2.5 font-sans text-xs">
        <Search size={15} className="text-sky-400 shrink-0" />
        <span className="text-slate-400">Prompt:</span>
        <span className="text-white font-bold">&quot;{curr.text}&quot;</span>
      </div>

      {/* Dual Streams Parallel Visual */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Stream A: Sparse BM25 */}
        <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs font-sans text-slate-400 pb-1.5 border-b border-slate-800">
            <span className="text-amber-300 font-bold">STREAM A: Sparse BM25 Engine</span>
            <span className="text-[10px] text-slate-500">Exact Token Inverted Index</span>
          </div>
          {curr.bm25.map((b, i) => (
            <div key={i} className="p-2 rounded bg-[#F4F6FB] border border-slate-200 text-xs font-sans space-y-1">
              <div className="flex justify-between text-white font-bold">
                <span className="truncate">{b.doc}</span>
                <span className="text-amber-400 shrink-0">BM25: {b.score}</span>
              </div>
              <div className="text-[10px] text-slate-400">{b.match}</div>
            </div>
          ))}
        </div>

        {/* Stream B: Dense Vector pgvector */}
        <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs font-sans text-slate-400 pb-1.5 border-b border-slate-800">
            <span className="text-sky-300 font-bold">STREAM B: Dense Embeddings (pgvector)</span>
            <span className="text-[10px] text-slate-500">Cosine Distance 1536-dim</span>
          </div>
          {curr.vector.map((v, i) => (
            <div key={i} className="p-2 rounded bg-[#F4F6FB] border border-slate-200 text-xs font-sans space-y-1">
              <div className="flex justify-between text-white font-bold">
                <span className="truncate">{v.doc}</span>
                <span className="text-sky-400 shrink-0">Cosine: {v.cosine}</span>
              </div>
              <div className="text-[10px] text-slate-400">{v.semantic}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reciprocal Rank Fusion & ColBERT result bar */}
      <div className="p-3.5 rounded-lg bg-white border border-[#162774]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">
        <div>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
            Ranked #1 Candidate (ColBERTv2 Late Interaction Validated):
          </span>
          <span className="text-emerald-400 font-bold text-sm">{curr.winner}</span>
          <div className="text-[11px] text-slate-400 mt-0.5">{curr.rrfScore}</div>
        </div>
        <div className="px-3 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-right shrink-0">
          <div className="font-bold text-xs">{curr.colbertFidelity}</div>
          <div className="text-[10px] text-slate-400">Zero Inverted-Index Drift</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SIMULATOR 4: FinTech Ledger Reconciliation & Cryptographic Audit
// ============================================================================
export function FinTechLedgerSimulator() {
  const [hasAnomaly, setHasAnomaly] = useState(false);
  const [isReconciling, setIsReconciling] = useState(false);

  const toggleAnomaly = () => {
    setIsReconciling(true);
    setTimeout(() => {
      setHasAnomaly(!hasAnomaly);
      setIsReconciling(false);
    }, 350);
  };

  return (
    <div className="rounded-xl bg-[#F4F6FB] border border-slate-200 p-5 text-slate-900 space-y-4 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-slate-700">
            Double-Entry Ledger Reconciliation Cockpit
          </span>
          <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Immutable SHA-256 Ledger
          </span>
        </div>

        <button
          onClick={toggleAnomaly}
          className={`px-3 py-1 text-xs font-sans rounded font-bold transition-all flex items-center gap-1.5 ${
            hasAnomaly
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-slate-800 text-slate-700 hover:text-white hover:bg-slate-700'
          }`}
        >
          <Zap size={13} />
          <span>{hasAnomaly ? '[Clear Anomaly]' : '[Inject $0.01 Tamper Anomaly]'}</span>
        </button>
      </div>

      {/* Double Entry Balance Invariant */}
      <div
        className={`p-4 rounded-lg border transition-all ${
          hasAnomaly
            ? 'bg-rose-950/40 border-rose-500/60 ring-2 ring-rose-500/20'
            : 'bg-emerald-950/30 border-emerald-500/40 ring-1 ring-emerald-500/20'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-sans uppercase text-slate-400">
              LEDGER INVARIANT EQUATION: &sum;(Debits) - &sum;(Credits) == $0.00
            </div>
            <div className="text-base sm:text-lg font-sans font-bold mt-1">
              {hasAnomaly ? (
                <span className="text-rose-400 flex items-center gap-2">
                  <AlertTriangle size={18} />
                  <span>DISCREPANCY DETECTED: +$0.010000000 (INVARIANT FAILED)</span>
                </span>
              ) : (
                <span className="text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 size={18} />
                  <span>PERFECT BALANCE: $0.0000000000 (100% RECONCILED)</span>
                </span>
              )}
            </div>
          </div>

          <div className="text-right font-sans text-xs text-slate-400 shrink-0">
            <div>Batch: 50,000 tx/sec</div>
            <div className="text-slate-700">Latency: 8.2ms p99</div>
          </div>
        </div>

        {hasAnomaly && (
          <div className="mt-3 pt-3 border-t border-rose-500/30 text-xs font-sans text-rose-300 space-y-1">
            <div>&bull; Transaction #48,192 hash mismatch against upstream Stripe webhook idempotency payload.</div>
            <div>&bull; Autonomous Rollback Triggered: Database transaction rejected before writing to main ledger.</div>
          </div>
        )}
      </div>

      {/* Merkle Root & Cryptographic Hash */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
        <div className="p-3 rounded bg-white border border-slate-200 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase">Cryptographic Merkle Root:</span>
          <div className="text-sky-300 break-all font-bold">
            {hasAnomaly
              ? 'f7a8b94210e5c9b1... [SIGNATURE MISMATCH]'
              : 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}
          </div>
        </div>
        <div className="p-3 rounded bg-white border border-slate-200 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase">PII Redaction Engine:</span>
          <div className="text-emerald-400 font-bold">100% Zero-PII Compliance (Presidio + Regex AST)</div>
          <div className="text-[10px] text-slate-500">SSN, PAN, Card numbers masked before agent context</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SIMULATOR 5: Air-Gapped VPC Telemetry Cockpit
// ============================================================================
export function VpcTelemetrySimulator() {
  const [load, setLoad] = useState<'normal' | 'peak'>('normal');

  return (
    <div className="rounded-xl bg-[#F4F6FB] border border-slate-200 p-5 text-slate-900 space-y-4 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-sans text-xs font-bold uppercase tracking-wider text-slate-700">
            Air-Gapped Private VPC Observability
          </span>
          <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Strict Zero-Egress Network Policy
          </span>
        </div>

        {/* Load toggle */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => setLoad('normal')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              load === 'normal'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Normal Load (10 RPS)
          </button>
          <button
            onClick={() => setLoad('peak')}
            className={`px-2.5 py-1 text-[11px] font-sans rounded font-semibold transition-all ${
              load === 'peak'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Stress Test (120 RPS)
          </button>
        </div>
      </div>

      {/* Telemetry Dials Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
          <span className="text-[10px] font-sans text-slate-400 uppercase">Time to First Token</span>
          <div className="text-xl font-bold font-sans text-emerald-400">
            {load === 'normal' ? '12.4 ms' : '28.1 ms'}
          </div>
          <span className="text-[10px] text-slate-500 font-sans">vLLM PagedAttention</span>
        </div>

        <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
          <span className="text-[10px] font-sans text-slate-400 uppercase">GPU VRAM Allocated</span>
          <div className="text-xl font-bold font-sans text-sky-400">
            {load === 'normal' ? '16.8 GB' : '22.4 GB'} / 24 GB
          </div>
          <span className="text-[10px] text-slate-500 font-sans">NVIDIA RTX 4090 / L4</span>
        </div>

        <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
          <span className="text-[10px] font-sans text-slate-400 uppercase">Public Internet Egress</span>
          <div className="text-xl font-bold font-sans text-emerald-400">0.00 KB</div>
          <span className="text-[10px] text-emerald-500 font-sans">&bull; Air-gap Locked</span>
        </div>

        <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
          <span className="text-[10px] font-sans text-slate-400 uppercase">Docker Container Health</span>
          <div className="text-xl font-bold font-sans text-white">HEALTHY</div>
          <span className="text-[10px] text-slate-500 font-sans">Multi-stage 412MB image</span>
        </div>
      </div>

      {/* Waterfall OpenTelemetry Spans */}
      <div className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-2">
        <div className="flex items-center justify-between text-xs font-sans text-slate-400 pb-1.5 border-b border-slate-800">
          <span className="flex items-center gap-1.5">
            <Activity size={13} className="text-sky-400" />
            <span>OPENTELEMETRY TRACE WATERFALL</span>
          </span>
          <span className="text-[10px] text-slate-500">Trace ID: 7f8a92...</span>
        </div>

        {/* Span 1 */}
        <div className="space-y-1 font-sans text-xs">
          <div className="flex justify-between text-slate-400 text-[11px]">
            <span>ingress_nginx_gateway</span>
            <span className="text-sky-300">1.8ms</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className="bg-sky-400 h-1.5 rounded-full w-[8%]" />
          </div>
        </div>

        {/* Span 2 */}
        <div className="space-y-1 font-sans text-xs pl-3">
          <div className="flex justify-between text-slate-400 text-[11px]">
            <span>pydantic_schema_validation</span>
            <span className="text-sky-300">0.9ms</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className="bg-sky-500 h-1.5 rounded-full w-[5%] ml-[8%]" />
          </div>
        </div>

        {/* Span 3 */}
        <div className="space-y-1 font-sans text-xs pl-6">
          <div className="flex justify-between text-slate-400 text-[11px]">
            <span>vllm_engine_continuous_batching</span>
            <span className="text-emerald-400">{load === 'normal' ? '18.2ms' : '34.5ms'}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className="bg-emerald-400 h-1.5 rounded-full w-[70%] ml-[13%]" />
          </div>
        </div>

        {/* Span 4 */}
        <div className="space-y-1 font-sans text-xs pl-3">
          <div className="flex justify-between text-slate-400 text-[11px]">
            <span>sse_streaming_response</span>
            <span className="text-sky-300">4.1ms</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className="bg-sky-400 h-1.5 rounded-full w-[17%] ml-[83%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Export a mapper to get the matching simulator by appliance ID
export function ApplianceSimulatorHost({ applianceId }: { applianceId: string }) {
  switch (applianceId) {
    case 'customer-service':
    case 'support-triage':
      return <SupportTriageSimulator />;
    case 'healthcare-claims':
      return <HealthcareClaimsSimulator />;
    case 'legal-search':
    case 'enterprise-search':
      return <DualStreamSearchSimulator />;
    case 'fintech-audit':
    case 'fintech-ledger':
      return <FinTechLedgerSimulator />;
    case 'vpc-telemetry':
    case 'vpc-packaging':
      return <VpcTelemetrySimulator />;
    default:
      return <SupportTriageSimulator />;
  }
}
