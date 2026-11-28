import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Deterministic Multi-Agent Systems in LangGraph: WAL & State Machines | Botmartz Academy',
  description: 'Architecting resilient autonomous agent loops that never hallucinate in infinite loops. Implementing LangGraph cyclical state machines, PostgreSQL WAL persistence, and human-in-the-loop gates.',
  keywords: 'langgraph multi agent enterprise, langgraph deterministic state machine, langgraph postgresql wal checkpointer, ai agent architecture, production agent state machine',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/learn/langgraph-deterministic-state-machines',
  },
  openGraph: {
    title: 'Deterministic Multi-Agent Systems in LangGraph: WAL & State Machines | Botmartz Academy',
    description: 'Learn how Forward Deployed AI Engineers engineer mission-critical autonomous agents with zero token runaway and transactional recovery. By Soham Sharma.',
    url: 'https://www.botmartz.com/academy/learn/langgraph-deterministic-state-machines',
    siteName: 'Botmartz Academy',
    type: 'article',
  },
};

export default function LangGraphGuidePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Deterministic Multi-Agent Systems in LangGraph: Checkpointing, PostgreSQL WAL & Guardrails',
    description: 'A deep architectural blueprint on designing cyclical multi-agent workflows with formal state persistence, crash recovery, and least-privilege tool execution.',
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
            <span className="hidden sm:inline">Experience LangGraph State Machines live in our Free Demo:</span>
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
            <span>Agent Systems Architecture</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-navy tracking-tight leading-[1.12]">
            Deterministic Multi-Agent Systems in LangGraph: Checkpointing, WAL &amp; Guardrails
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-brand-muted pt-2">
            <span>Author: <strong>Soham Sharma</strong> (Principal AI Architect)</span>
            <span>&bull;</span>
            <span>16 min read</span>
            <span>&bull;</span>
            <span>Updated: November 2026</span>
          </div>
        </header>

        <div className="mt-10 space-y-8 text-base text-slate-700 leading-relaxed font-sans">
          <p className="text-lg text-slate-800 leading-relaxed font-medium">
            Building autonomous agents in production is fundamentally an exercise in distributed systems engineering, not prompt engineering. If an agent loops uncontrollably, consumes thousands of dollars of API tokens, or crashes midway through a 4-step financial transaction leaving dirty state in a database, the system is fundamentally unfit for enterprise deployment.
          </p>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            1. The Flaw of Linear DAGs and ReAct Loops
          </h2>
          <p>
            Early AI frameworks modeled agent execution as either linear Directed Acyclic Graphs (DAGs) or unconstrained ReAct loops. Both models catastrophically fail in mission-critical applications:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Infinite Cyclic Traps:</strong> Without explicit state machine boundaries, an LLM receiving a tool error will repeatedly re-attempt the exact same malformed tool call until context exhaustion.</li>
            <li><strong>Memory Evaporation:</strong> In-memory agent state vanishes upon container crashes, network timeouts, or spot instance reclaims.</li>
            <li><strong>Irreversible Side-Effects:</strong> Executing state-changing operations (database writes, financial transfers, webhook dispatches) without formal confirmation gates.</li>
          </ul>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            2. The LangGraph Cyclical Architecture
          </h2>
          <p>
            LangGraph solves this by modeling agent workflows as explicit <strong>Cyclical State Machines</strong> with formal state contracts, deterministic router branches, and state checkpointing:
          </p>

          <div className="my-8 p-6 rounded-3xl bg-white border border-brand-border shadow-md space-y-4">
            <h4 className="font-display font-bold text-lg text-brand-navy flex items-center gap-2">
              <RefreshCw size={18} className="text-brand-primary" /> The 4 Core Mechanics of LangGraph
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-brand-navy mb-1">1. Typed State Contract</strong>
                Enforces strict Pydantic/TypedDict schemas representing the immutable system state passed across nodes.
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-brand-navy mb-1">2. Node Execution</strong>
                Isolated Python functions performing deterministic transformations or LLM completions on state.
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-brand-navy mb-1">3. Conditional Edge Routers</strong>
                Strict mathematical branch functions deciding the next state transition based on explicit status codes.
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-brand-navy mb-1">4. Transactional Checkpointers</strong>
                Persisting state at every transition into PostgreSQL Write-Ahead Log (WAL) tables for 100% replayability.
              </div>
            </div>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            3. Production Checkpointing with PostgreSQL WAL
          </h2>
          <p>
            In production enterprise deployments, in-memory state is forbidden. Using the `PostgresSaver` checkpointer, every single transition in the agent state graph is recorded into an append-only Write-Ahead Log (WAL) table:
          </p>

          <div className="rounded-2xl bg-[#0A1128] border border-brand-primary/20 p-5 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto shadow-lg">
            <pre>{`from typing import TypedDict, Annotated, Sequence
import operator
from langchain_core.messages import BaseMessage
from langgraph.graph import StateGraph, END
from langgraph.checkpoint.postgres import PostgresSaver

# 1. Strict State Contract
class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]
    evaluation_score: float
    retry_count: int
    is_approved: bool

# 2. Build the Cyclical State Graph
workflow = StateGraph(AgentState)

workflow.add_node("planner", planner_node)
workflow.add_node("executor", executor_node)
workflow.add_node("evaluator", evaluator_node)
workflow.add_node("human_gate", human_approval_gate)

# 3. Deterministic Conditional Routing
def route_evaluation(state: AgentState) -> str:
    if state["evaluation_score"] >= 0.85:
        return "human_gate"
    if state["retry_count"] > 3:
        return END  # Prevent runaway recursion
    return "executor"

workflow.add_conditional_edges(
    "evaluator",
    route_evaluation,
    {"human_gate": "human_gate", "executor": "executor", END: END}
)

# 4. Attach PostgreSQL WAL Checkpointer
with PostgresSaver.from_conn_string(DATABASE_URL) as checkpointer:
    checkpointer.setup()
    app = workflow.compile(
        checkpointer=checkpointer,
        interrupt_before=["human_gate"]  # Pauses execution for human approval
    )`}</pre>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy pt-6">
            4. Human-in-the-Loop Interruption Gates
          </h2>
          <p>
            Using `interrupt_before=["human_gate"]`, the LangGraph execution runtime safely pauses execution, flushes the exact execution state into PostgreSQL, and suspends the thread. When an enterprise supervisor reviews and approves the pending action via UI or Slack/WhatsApp bridge, execution resumes seamlessly from the exact checkpoint with zero token loss.
          </p>

          {/* Masterclass CTA Banner */}
          <div className="my-10 p-8 rounded-3xl bg-gradient-to-r from-brand-navy to-[#0C1B3B] text-white space-y-4 shadow-xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cyan">
              Master Multi-Agent Systems Live
            </span>
            <h3 className="font-display font-extrabold text-2xl text-white">
              Build Autonomous LangGraph Systems in the FDE Masterclass
            </h3>
            <p className="text-sm text-slate-300">
              During Week 5 &amp; 6 of the Forward Deployed AI Engineer Masterclass, you will engineer a complete multi-agent research appliance with PostgreSQL WAL state persistence, custom MCP tools, and human-in-the-loop review desks.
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
                Review Full Syllabus &amp; Capstone
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
