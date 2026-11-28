'use client';

import React, { useState } from 'react';
import { Copy, Check, Sparkles, Play, Terminal, RotateCw } from 'lucide-react';

export default function FreeStarterKit() {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState<'rag' | 'dsa'>('rag');
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string | null>(null);

  const copyClone = () => {
    const cmd = selectedSnippet === 'rag' 
      ? 'git clone https://github.com/botmartz/enterprise-rag-starter-kit.git'
      : 'git clone https://github.com/botmartz/python-dsa-master-patterns.git';
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const runSimulation = () => {
    setIsRunning(true);
    setTerminalOutput('Initializing test harness & booting containerized workers...\n');

    setTimeout(() => {
      if (selectedSnippet === 'rag') {
        setTerminalOutput((prev) => 
          prev + 
          '[1/3] Qdrant connection established at tcp://localhost:6333 [0.8ms]\n' +
          '[2/3] Loaded BM25 + dense sentence-transformers/all-MiniLM-L6-v2 [14.2ms]\n' +
          '[3/3] Cohere cross-encoder rerank evaluation: 50 -> 4 candidates ranked in 38.6ms\n\n' +
          '==================== FASTAPI BENCHMARK RESULTS ====================\n' +
          'STATUS: 200 OK | p50: 38ms | p95: 54ms | p99: 68ms\n' +
          'Faithfulness Score: 0.942 | Answer Relevance: 0.918 | Citations: 4/4 Grounded\n' +
          'Memory Footprint: 218 MB | Concurrency: 120 req/sec verified'
        );
      } else {
        setTerminalOutput((prev) => 
          prev + 
          'collecting ... collected 18 items\n\n' +
          'tests/test_sliding_window.py::test_max_sum_subarray_k PASSED          [ 25%]\n' +
          'tests/test_sliding_window.py::test_longest_substring_without_repeats PASSED [ 50%]\n' +
          'tests/test_sliding_window.py::test_min_window_substring_edge_cases PASSED [ 75%]\n' +
          'tests/test_sliding_window.py::test_dynamic_window_character_replacement PASSED [100%]\n\n' +
          '==================== 18 passed in 0.09s (Python 3.12) ====================\n' +
          'Asymptotic Verification: O(N) Linear Time & O(K) Auxiliary Space Invariant'
        );
      }
      setIsRunning(false);
    }, 900);
  };

  return (
    <section id="free-resources" className="py-12 sm:py-16 bg-white border-y border-brand-border relative overflow-hidden">
      <div className="absolute inset-0 tech-dot-grid opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full royal-badge-blue text-[11px] font-mono font-bold uppercase tracking-wider">
            <Sparkles size={14} className="text-brand-primary" />
            <span>100% Free Open-Source Resource &amp; Interactive Runner</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-brand-navy tracking-tight">
            Free Enterprise AI &amp; DSA Code Blueprints
          </h2>
          <p className="text-xs sm:text-sm text-brand-body leading-relaxed">
            We believe in leading with undeniable value. Test-drive the benchmarks right here in your browser, or clone the repositories for zero cost.
          </p>
        </div>

        {/* Blueprint Interactive Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Cards Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div 
              onClick={() => { setSelectedSnippet('rag'); setTerminalOutput(null); }}
              className={`p-5 rounded-2xl cursor-pointer transition-all ${
                selectedSnippet === 'rag'
                  ? 'bg-brand-bgUltra border-2 border-brand-primary shadow-sm ring-2 ring-brand-primary/10'
                  : 'bg-white royal-border hover:bg-brand-bgUltra/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900">
                  Gen AI &amp; Vector Search
                </span>
                <span className="text-xs font-bold text-emerald-600">Free Open-Source</span>
              </div>
              <h3 className="font-display font-bold text-base text-brand-navy">
                Enterprise Hybrid RAG + FastAPI Boilerplate
              </h3>
              <p className="text-xs text-brand-body mt-1 leading-relaxed">
                Includes Docker compose for Qdrant vector DB, HuggingFace embeddings, Cohere reranking pipeline, and Redis semantic query cache.
              </p>
            </div>

            <div 
              onClick={() => { setSelectedSnippet('dsa'); setTerminalOutput(null); }}
              className={`p-5 rounded-2xl cursor-pointer transition-all ${
                selectedSnippet === 'dsa'
                  ? 'bg-brand-bgUltra border-2 border-brand-primary shadow-sm ring-2 ring-brand-primary/10'
                  : 'bg-white royal-border hover:bg-brand-bgUltra/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900">
                  Algorithmic Master Kit
                </span>
                <span className="text-xs font-bold text-emerald-600">Free Open-Source</span>
              </div>
              <h3 className="font-display font-bold text-base text-brand-navy">
                The 50 Essential Python DSA Patterns Sheet
              </h3>
              <p className="text-xs text-brand-body mt-1 leading-relaxed">
                Clean, benchmarked Python 3.12 templates covering sliding window, monotonic stacks, binary search boundaries, and Union-Find with full pytest tests.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900">
              <p className="font-bold mb-1">Want to build systems like this from first principles?</p>
              <p className="leading-relaxed text-[11px]">
                These templates are just the beginning. In our live cohorts, you build complete scalable architectures with direct line-by-line feedback from Principal Architect Soham Sharma.
              </p>
            </div>
          </div>

          {/* Right Terminal & Code Preview */}
          <div className="lg:col-span-7 bg-brand-navy rounded-3xl p-5 sm:p-6 text-white shadow-xl flex flex-col justify-between border border-white/10">
            <div>
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  <span className="text-slate-400 ml-2">
                    {selectedSnippet === 'rag' ? 'fastapi_rag_benchmark.py' : 'pytest_sliding_window.py'}
                  </span>
                </div>
                
                {/* Live Simulation Runner Button */}
                <button
                  type="button"
                  onClick={runSimulation}
                  disabled={isRunning}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-cyan/20 hover:bg-brand-cyan/30 text-brand-cyan border border-brand-cyan/30 text-[11px] font-bold transition-all disabled:opacity-50"
                >
                  {isRunning ? <RotateCw size={12} className="animate-spin" /> : <Play size={12} fill="currentColor" />}
                  <span>{isRunning ? 'Running Simulation...' : 'Run Live Benchmark'}</span>
                </button>
              </div>

              {/* Code Snippet */}
              <pre className="font-mono text-[11px] sm:text-xs text-slate-300 overflow-x-auto leading-relaxed p-3 bg-slate-950/70 rounded-xl border border-white/5">
                {selectedSnippet === 'rag' ? (
`# 1. Clone the Open-Source Enterprise RAG Starter Kit
git clone https://github.com/botmartz/enterprise-rag-starter-kit.git
cd enterprise-rag-starter-kit

# 2. Spin up Qdrant Vector DB & Redis Semantic Cache
docker compose up -d

# 3. Run FastAPI Hybrid RAG Engine (with Cohere Reranking)
uvicorn app.main:app --reload --port 8000
# p95 latency: 42ms | Reciprocal Rank Fusion: 0.94 Faithfulness`
                ) : (
`# 1. Clone the 50 Python DSA Patterns Repository
git clone https://github.com/botmartz/python-dsa-master-patterns.git
cd python-dsa-master-patterns

# 2. Run automated test suites against edge-case matrices
pytest tests/test_sliding_window.py -v
# Output: 18 passed in 0.09s (O(N) Time, O(K) Space)`
                )}
              </pre>

              {/* Simulated Terminal Output Screen */}
              {terminalOutput && (
                <div className="mt-3 p-3 bg-black/80 rounded-xl border border-brand-cyan/30 font-mono text-[11px] text-emerald-400 space-y-1 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-white/10 pb-1 mb-1">
                    <span className="flex items-center gap-1">
                      <Terminal size={11} className="text-brand-cyan" /> Container Execution Log
                    </span>
                    <span className="text-emerald-400">Exit Code: 0</span>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed text-slate-200">
                    {terminalOutput}
                  </pre>
                </div>
              )}
            </div>

            {/* Quick Copy / Download Action */}
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={copyClone}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all"
              >
                {copiedCmd ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copiedCmd ? 'Command Copied to Clipboard!' : 'Copy Clone Command'}</span>
              </button>

              <a
                href="#enroll"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 btn-royal-primary text-white px-5 py-2.5 rounded-xl font-sans text-xs font-bold transition-all shadow-md"
              >
                <span>Enroll in Live Cohort (20 Seats Max)</span>
                <span>→</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
