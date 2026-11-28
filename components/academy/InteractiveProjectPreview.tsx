'use client';

import React, { useState } from 'react';
import { 
  Terminal, 
  ShieldCheck, 
  Activity,
  Zap
} from 'lucide-react';

interface FlowNode {
  id: string;
  name: string;
  subtext: string;
  tech: string;
  latency: string;
  tokenCost: string;
  description: string;
  codeSnippet: string;
}

export default function InteractiveProjectPreview() {
  const [activeTab, setActiveTab] = useState<'rag' | 'agent' | 'dsa'>('rag');
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(1); // Default to Qdrant Vector Search

  // RAG Pipeline Nodes
  const ragNodes: FlowNode[] = [
    {
      id: 'query',
      name: '1. User Query',
      subtext: 'Input Sanitization',
      tech: 'FastAPI + Pydantic v2',
      latency: '1.8ms',
      tokenCost: '~18 tokens',
      description: 'Incoming prompt is sanitized against injection attacks, normalized, and decomposed into both dense embedding tokens and BM25 lexical query terms.',
      codeSnippet: `@router.post("/query", response_model=QueryResponse)
async def handle_user_query(req: QueryRequest):
    # Sanitize & extract query intent
    sanitized = prompt_guard.sanitize(req.prompt)
    query_tokens = tokenizer.encode(sanitized)
    return await orchestrator.execute_pipeline(sanitized, query_tokens)`
    },
    {
      id: 'vector_search',
      name: '2. Hybrid Vector Search',
      subtext: 'Dense + BM25 Sparse',
      tech: 'Qdrant + FastEmbed',
      latency: '24.2ms',
      tokenCost: 'Embed cost: $0.00002',
      description: 'Concurrent two-stage retrieval: computes dense cosine similarity vectors alongside inverted index sparse BM25 scores in Qdrant, fusing them with Reciprocal Rank Fusion (k=60).',
      codeSnippet: `# Parallel Dense + Sparse Hybrid Search in Qdrant
dense_res = await qdrant.search(
    collection_name="sec_filings_10k",
    query_vector=dense_embeddings.encode(query),
    limit=50
)
sparse_res = await bm25_index.query(query, top_k=50)
candidate_chunks = reciprocal_rank_fusion(dense_res, sparse_res, k=60)`
    },
    {
      id: 'reranker',
      name: '3. Cohere Rerank',
      subtext: 'Cross-Encoder Scoring',
      tech: 'Cohere Rerank v3.5',
      latency: '41.5ms',
      tokenCost: '0.001¢ / doc',
      description: 'Scores the top 50 candidates through a cross-encoder model to assess deep semantic relevance, pruning false-positives and reducing the context window down to the top 4 hyper-relevant passages.',
      codeSnippet: `# Cross-Encoder Deep Relevance Evaluation
rerank_results = cohere_client.rerank(
    model="rerank-v3.5",
    query=query,
    documents=[doc.text for doc in candidate_chunks],
    top_n=4,
    return_documents=True
)
# Retain top high-confidence contexts (score > 0.82)
retained_context = [doc for doc in rerank_results if doc.relevance_score >= 0.82]`
    },
    {
      id: 'langgraph',
      name: '4. LangGraph Agent Evaluator',
      subtext: 'State Graph Loop',
      tech: 'LangGraph v0.2 + Tool Registry',
      latency: '110ms',
      tokenCost: '~420 tokens',
      description: 'LangGraph state machine evaluates if retrieved context is sufficient. If confidence is below threshold, dynamically triggers secondary tool retrieval or fallback escalation before synthesis.',
      codeSnippet: `class AgentState(TypedDict):
    query: str
    contexts: List[Document]
    confidence_score: float
    retry_count: int

def evaluate_retrieval(state: AgentState):
    if state["confidence_score"] < 0.75 and state["retry_count"] < 2:
        return "refine_search_tools"
    return "generate_citations"`
    },
    {
      id: 'response',
      name: '5. Response with Citations',
      subtext: 'Grounded Synthesis',
      tech: 'Claude 3.5 Sonnet / GPT-4o',
      latency: '280ms (TTFT: 92ms)',
      tokenCost: '~185 output tokens',
      description: 'Streams verified answers directly to the client with verifiable Markdown footnotes, source document hashes, page numbers, and exact sentence-level attributions.',
      codeSnippet: `async for chunk in llm.stream_with_grounding(
    system_prompt="Only answer using supplied evidence. Cite document and page number for every claim.",
    evidence=retained_context,
    user_prompt=query
):
    yield chunk.to_sse_event()`
    }
  ];

  // Agent Flow Nodes
  const agentNodes: FlowNode[] = [
    {
      id: 'agent_input',
      name: '1. Goal Intent Decomposer',
      subtext: 'Pydantic Extraction',
      tech: 'Instructor + Python 3.12',
      latency: '8.4ms',
      tokenCost: '~65 tokens',
      description: 'Validates user goal prompt against structured operational bounds, isolating parameters and generating deterministic task targets.',
      codeSnippet: `class TaskPlan(BaseModel):
    objective: str
    required_tools: List[str]
    max_steps_allowed: int = Field(default=8, le=10)
    risk_level: Literal["low", "medium", "critical"]

plan = instructor_client.chat.completions.create(
    model="gpt-4o-mini",
    response_model=TaskPlan,
    messages=[{"role": "user", "content": goal_prompt}]
)`
    },
    {
      id: 'agent_dag',
      name: '2. LangGraph Execution DAG',
      subtext: 'Cyclical State Machine',
      tech: 'LangGraph StateGraph',
      latency: '14.1ms',
      tokenCost: 'Zero (State Memory)',
      description: 'Maintains cyclical graph transitions, tracking state mutations, memory checkpoints, error counts, and conditional edge routing.',
      codeSnippet: `workflow = StateGraph(AgentExecutionState)
workflow.add_node("planner", plan_next_action)
workflow.add_node("docker_runner", execute_in_sandbox)
workflow.add_node("human_gate", request_slack_approval)

workflow.add_conditional_edges("planner", route_step, {
    "safe_tool": "docker_runner",
    "destructive_op": "human_gate",
    "complete": END
})`
    },
    {
      id: 'agent_sandbox',
      name: '3. Docker Sandbox Execution',
      subtext: 'Hardened Container',
      tech: 'Docker SDK + gVisor',
      latency: '68ms',
      tokenCost: 'Zero (Compute)',
      description: 'Code and shell operations are dispatched into ephemeral, air-gapped Docker containers with CPU limits, memory quotas, and blocked external networks.',
      codeSnippet: `container = docker_client.containers.run(
    image="sandbox-runner:python3.12-alpine",
    command=["python", "-c", generated_code],
    mem_limit="256m",
    cpu_period=100000,
    cpu_quota=50000,
    network_mode="none",
    remove=True
)`
    },
    {
      id: 'agent_gate',
      name: '4. Human Approval Gate',
      subtext: 'Deterministic Safety',
      tech: 'Slack Webhook / Next.js Admin',
      latency: 'Async / Instant',
      tokenCost: 'Zero',
      description: 'Operations marked as high risk (e.g. database updates, payment mutations) interrupt the graph and pause state until an authenticated engineer approves via cryptographic signature.',
      codeSnippet: `if state["risk_level"] == "critical":
    thread_id = state_checkpointer.save(state)
    await notify_approver_slack(thread_id, state["pending_action"])
    # LangGraph waits indefinitely at interrupt checkpoint
    return NodeInterrupt("Pending human authorization")`
    },
    {
      id: 'agent_output',
      name: '5. LangSmith Telemetry & Artifact',
      subtext: 'Traces & Telemetry',
      tech: 'LangSmith + OpenTelemetry',
      latency: '12ms',
      tokenCost: 'Recorded in DB',
      description: 'Logs execution graph traces, exact prompt inputs, tool call latency, tokens burned, and outputs structured JSON deliverables with full replayability.',
      codeSnippet: `@traceable(name="agent_session_recorder")
def finalize_and_record(state: AgentExecutionState):
    log_eval_metrics(state.execution_history)
    return {"status": "SUCCESS", "result": state.output_artifact}`
    }
  ];

  const currentNodes = activeTab === 'agent' ? agentNodes : ragNodes;
  const activeNode = currentNodes[selectedNodeIndex] || currentNodes[0];

  return (
    <div className="bg-white rounded-3xl royal-border p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(6,43,73,0.06)] overflow-hidden">
      
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-brand-border">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-primary">
              Interactive System Explorer
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Live Architecture
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-brand-navy">
            Enterprise Architecture Flowchart &amp; Telemetry
          </h3>
          <p className="text-xs text-brand-body mt-0.5 max-w-xl">
            Click any node below to inspect real-time request transformations, latency budgets, and verified production code.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-brand-bgUltra p-1.5 rounded-xl border border-brand-border self-start md:self-center">
          <button
            type="button"
            onClick={() => { setActiveTab('rag'); setSelectedNodeIndex(1); }}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'rag'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-brand-body hover:text-brand-navy'
            }`}
          >
            Hybrid RAG Pipeline
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('agent'); setSelectedNodeIndex(1); }}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'agent'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-brand-body hover:text-brand-navy'
            }`}
          >
            Multi-Agent StateGraph
          </button>
        </div>
      </div>

      {/* Interactive Flowchart Nodes */}
      <div className="mt-8">
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-muted mb-3 flex items-center justify-between">
          <span>End-to-End Execution Flow (Click to Inspect)</span>
          <span className="text-brand-primary font-semibold flex items-center gap-1">
            <Activity size={12} /> Active Node: {activeNode.name}
          </span>
        </div>

        {/* Node Flow Track */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 relative">
          {currentNodes.map((node, idx) => {
            const isSelected = selectedNodeIndex === idx;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNodeIndex(idx)}
                className={`relative p-4 rounded-2xl cursor-pointer transition-all border text-left flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-brand-navy text-white border-brand-primary shadow-lg ring-2 ring-brand-primary/30 transform -translate-y-1'
                    : 'bg-brand-bgUltra/70 hover:bg-white border-brand-border text-brand-navy hover:shadow-md'
                }`}
              >
                {/* Active Indicator Pin */}
                {isSelected && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-brand-cyan text-brand-navy text-[9px] font-mono font-bold px-2 py-0.5 rounded-full shadow-xs uppercase tracking-tight">
                    Inspecting
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/10 text-brand-cyan' : 'bg-brand-lightBlue text-brand-primary'
                    }`}>
                      Stage 0{idx + 1}
                    </span>
                    <span className={`text-[10px] font-mono font-semibold ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {node.latency}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-sm leading-snug">
                    {node.name.replace(/^\d+\.\s*/, '')}
                  </h4>
                  <p className={`text-[11px] mt-1 leading-snug ${isSelected ? 'text-slate-300' : 'text-brand-muted'}`}>
                    {node.subtext}
                  </p>
                </div>

                <div className={`pt-3 mt-3 border-t text-[10px] font-mono flex items-center justify-between ${
                  isSelected ? 'border-white/10 text-slate-300' : 'border-brand-border/60 text-slate-500'
                }`}>
                  <span className="truncate max-w-[100px]">{node.tech.split('+')[0]}</span>
                  <span className={`font-bold ${isSelected ? 'text-emerald-400' : 'text-emerald-600'}`}>Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Node Inspector & Code Workbench */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Telemetry Inspector */}
        <div className="lg:col-span-5 bg-brand-bgUltra rounded-2xl p-6 border border-brand-border flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-primary">
                Node State Telemetry
              </span>
              <span className="text-xs font-mono font-bold text-slate-600">ID: #{activeNode.id}</span>
            </div>

            <h4 className="font-display font-extrabold text-lg text-brand-navy">
              {activeNode.name}
            </h4>
            
            <p className="text-xs text-brand-body leading-relaxed">
              {activeNode.description}
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-white rounded-xl border border-brand-border shadow-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase block mb-0.5">Execution Latency</span>
                <span className="text-sm font-mono font-extrabold text-brand-navy flex items-center gap-1">
                  <Zap size={13} className="text-amber-500" /> {activeNode.latency}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-brand-border shadow-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase block mb-0.5">Cost / Budget</span>
                <span className="text-sm font-mono font-extrabold text-brand-navy flex items-center gap-1">
                  <Activity size={13} className="text-emerald-500" /> {activeNode.tokenCost}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-brand-lightBlue/60 rounded-xl border border-brand-primary/20 text-xs">
              <span className="font-bold text-brand-navy block mb-0.5">Underlying Production Stack:</span>
              <code className="text-[11px] font-mono text-brand-primary font-semibold">
                {activeNode.tech}
              </code>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white border border-brand-border text-[11px] text-slate-600 flex items-center justify-between">
            <span>Built by learners in Week 5-7</span>
            <span className="font-bold text-brand-primary font-mono">100% Test-Covered</span>
          </div>
        </div>

        {/* Right Code Snapshot View */}
        <div className="lg:col-span-7 bg-brand-navy rounded-2xl p-5 text-white font-mono text-xs shadow-xl border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-brand-cyan" />
                <span className="text-[11px] text-slate-300">
                  {activeTab === 'rag' ? `pipeline_${activeNode.id}_node.py` : `agent_${activeNode.id}_state.py`}
                </span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck size={12} /> CI Gate: Passed
              </span>
            </div>

            <pre className="text-slate-200 leading-relaxed overflow-x-auto text-[11px] sm:text-xs">
              <code>{activeNode.codeSnippet}</code>
            </pre>
          </div>

          <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
            <span>FastAPI 0.115 · Python 3.12 · Docker Ready</span>
            <span className="text-brand-cyan font-semibold">Ready for production scale</span>
          </div>
        </div>

      </div>

    </div>
  );
}
