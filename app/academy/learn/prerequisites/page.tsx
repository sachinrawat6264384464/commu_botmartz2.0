import { Metadata } from 'next';
import Link from 'next/link';
import { 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle,
  ExternalLink,
  Code2
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Engineering Prerequisites & Pre-Cohort Prep Kit | Botmartz Academy',
  description: 'The mandatory engineering prerequisites, curated free learning materials, and 15-minute diagnostic self-test for the Forward Deployed AI Engineer (FDE) Masterclass.',
  keywords: 'forward deployed engineer prerequisites, python asyncio fastapi preparation, docker basics for ai engineers, fde prep materials, botmartz classes prerequisites',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/learn/prerequisites',
  },
  openGraph: {
    title: 'Engineering Prerequisites & Pre-Cohort Prep Kit | Botmartz Academy',
    description: 'Mandatory technical prerequisites and curated free preparation materials for Forward Deployed AI Engineers.',
    url: 'https://www.botmartz.com/academy/learn/prerequisites',
    siteName: 'Botmartz Academy',
    type: 'article',
  },
};

const prerequisiteModules = [
  {
    id: 'python-core',
    title: '1. Python 3.10+ Advanced Foundations & AsyncIO',
    description: 'We do not teach syntax or basic loops. On Day 1, we write asynchronous streaming endpoints and inspect CUDA memory allocations.',
    mustKnowTopics: [
      'Type annotations (`typing.Dict`, `typing.Annotated`, `typing.Sequence`, Union `|`)',
      'Asynchronous programming (`async`, `await`, `asyncio.gather()`, event loop lifecycles)',
      'Object-Oriented Programming (Abstract Base Classes, custom exceptions, dataclasses)',
      'Generators and streaming iterators (`yield`, `async for` streaming LLM token chunks)',
      'Virtual environment managers (`venv`, `poetry`, or `uv`)'
    ],
    prepMaterials: [
      { name: 'Python Official: Real-World AsyncIO Tutorial', url: 'https://docs.python.org/3/library/asyncio.html', type: 'Official Docs' },
      { name: 'RealPython: Async IO in Python: A Complete Walkthrough', url: 'https://realpython.com/async-io-python/', type: 'Deep Guide' },
      { name: 'Python Typing Specification (PEP 484 & PEP 604)', url: 'https://typing.readthedocs.io/', type: 'Reference' }
    ],
    diagnosticQuestion: {
      q: 'Why should you never use time.sleep(5) inside an async def FastAPI route, and what should be used instead?',
      a: 'time.sleep() is a synchronous blocking call that halts Python\'s single-threaded event loop, preventing all concurrent coroutines from executing. In async functions, you must use await asyncio.sleep(5) to non-blockingly yield control back to the event loop so other requests continue serving.'
    }
  },
  {
    id: 'backend-apis',
    title: '2. Backend APIs & HTTP Concurrency (FastAPI)',
    description: 'Every AI model in production is wrapped in high-throughput backend services that handle authentication, request rate limits, and server-sent events.',
    mustKnowTopics: [
      'HTTP protocol: Request/Response lifecycle, headers, status codes (200, 400, 404, 422, 500, 504)',
      'FastAPI framework fundamentals: routers, dependency injection (`Depends`), middleware',
      'Data validation with Pydantic v2 (`BaseModel`, `Field`, custom validators, schema serialization)',
      'Server-Sent Events (SSE) and chunked transfer encoding for streaming tokens',
      'Background tasks and asynchronous worker lifecycles'
    ],
    prepMaterials: [
      { name: 'FastAPI Official Tutorial: From First Steps to Advanced', url: 'https://fastapi.tiangolo.com/tutorial/', type: 'Official Docs' },
      { name: 'Pydantic v2 Migration & Schema Validation Guide', url: 'https://docs.pydantic.dev/latest/', type: 'Documentation' },
      { name: 'Mozilla Developer Network (MDN): HTTP Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', type: 'Web Standards' }
    ],
    diagnosticQuestion: {
      q: 'How does Pydantic v2 validate nested request bodies before they reach your route handler?',
      a: 'Pydantic v2 parses inbound JSON bytes into Rust-compiled core schemas at C-speed. If a client payload violates required types or constraints, FastAPI automatically rejects it with HTTP 422 Unprocessable Entity before Python route logic executes.'
    }
  },
  {
    id: 'docker-containers',
    title: '3. Docker & Linux Containerization Baseline',
    description: 'Enterprises do not run AI scripts from local laptops. Appliances are deployed inside hardened, non-root, air-gapped Docker containers.',
    mustKnowTopics: [
      'Writing production Dockerfiles: base images (`python:3.11-slim`), layers, caching',
      'Multi-stage builds to keep final container images lean (<300MB)',
      'Container lifecycle: `docker build`, `docker run`, port binding (`-p 8000:8000`), env passing (`-e`)',
      'Volume mounting (`-v`) for persistent model weights and vector database directories',
      'Multi-container composition with `docker-compose.yml` (App + Qdrant + Postgres)'
    ],
    prepMaterials: [
      { name: 'Docker Get Started & Container Best Practices', url: 'https://docs.docker.com/get-started/', type: 'Official Docs' },
      { name: 'Docker Compose Specification Guide', url: 'https://docs.docker.com/compose/', type: 'Reference' },
      { name: 'Best Practices for Containerizing Python Applications', url: 'https://pythonspeed.com/docker/', type: 'Production Guide' }
    ],
    diagnosticQuestion: {
      q: 'Why should you place `COPY requirements.txt .` and `RUN pip install -r requirements.txt` before `COPY . .` in a Dockerfile?',
      a: 'Docker caches image layers sequentially. Placing requirements installation before source code copy ensures that subsequent code edits do not invalidate the slow pip install layer, speeding up container rebuilds from minutes to seconds.'
    }
  },
  {
    id: 'databases-sql',
    title: '4. Relational Databases & SQL Foundations',
    description: 'Forward Deployed Engineers store audit trails, LangGraph WAL checkpoints, and user permissions in transactional database engines.',
    mustKnowTopics: [
      'Basic relational schema design: primary keys, foreign keys, unique constraints',
      'Writing SQL queries: `SELECT`, `WHERE`, `JOIN` (INNER vs LEFT), `GROUP BY`, `ORDER BY`',
      'Database indexing principles: B-Tree vs HNSW vector indexes',
      'ACID transaction guarantees: `BEGIN`, `COMMIT`, `ROLLBACK`',
      'Connecting Python to PostgreSQL via async drivers (`asyncpg`, `SQLAlchemy`, or `psycopg3`)'
    ],
    prepMaterials: [
      { name: 'PostgreSQL Official Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html', type: 'Official Docs' },
      { name: 'Use The Index, Luke: A Guide to Database Performance', url: 'https://use-the-index-luke.com/', type: 'Book / Reference' },
      { name: 'asyncpg: High-Performance Async PostgreSQL Driver for Python', url: 'https://magicstack.github.io/asyncpg/current/', type: 'Driver Docs' }
    ],
    diagnosticQuestion: {
      q: 'What is a Write-Ahead Log (WAL) in PostgreSQL, and why is it crucial for AI agent state persistence?',
      a: 'A WAL logs every transaction to append-only disk storage BEFORE modifying the actual data files. If the container or server crashes during an agent execution loop, PostgreSQL replays the WAL upon reboot to restore the exact verified state with zero corruption.'
    }
  },
  {
    id: 'git-cli',
    title: '5. Linux CLI & Git Workflow Rigor',
    description: 'Every cohort participant works inside an enterprise Git repository and defends pull requests line-by-line with Soham Sharma.',
    mustKnowTopics: [
      'Linux terminal navigation: `cd`, `ls`, `grep`, `curl`, `tail -f`, file permissions (`chmod`)',
      'Environment variables: `.env` files, shell exports, secrets isolation',
      'Git version control: branching (`git checkout -b`), committing, rebasing, resolving merge conflicts',
      'Pull Requests: writing clear PR descriptions, passing automated CI tests, responding to code reviews'
    ],
    prepMaterials: [
      { name: 'GitHub Skills: Introduction to GitHub & Git Flow', url: 'https://skills.github.com/', type: 'Interactive Course' },
      { name: 'The Linux Command Line (William Shotts)', url: 'https://linuxcommand.org/tlcl.php', type: 'Free Book' },
      { name: 'Git Official Reference Documentation', url: 'https://git-scm.com/doc', type: 'Official Docs' }
    ],
    diagnosticQuestion: {
      q: 'Why should API keys and database credentials never be committed to Git, even in private repositories?',
      a: 'Git histories are immutable by default; once committed, credentials persist in commit logs and are vulnerable to leaks, accidental pushes, and compromised developer machines. Credentials must always be injected via runtime environment variables.'
    }
  }
];

export default function PrerequisitesPage() {
  return (
    <div className="bg-[#F8FCFE] min-h-screen text-brand-body selection:bg-brand-primary selection:text-white">
      {/* Top Banner */}
      <div className="bg-brand-navy text-white text-xs py-3 px-4 shadow-sm flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">Admissions for 3+1 Week Masterclass (Batch 1 Kickoff: Dec 7, 2026):</span>
            <span className="font-bold">Attend the Free Live Architecture Demo on Nov 21 &amp; 22 (7:00 PM IST)</span>
          </div>
          <Link
            href="/#enroll"
            className="px-3 py-1 rounded-full bg-brand-cyan hover:bg-cyan-300 text-brand-navy font-bold text-xs transition-colors shrink-0"
          >
            Book Free Demo →
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Link
            href="/academy"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-muted hover:text-brand-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Academy Hub</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-4 pb-8 border-b border-brand-border">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full royal-badge-gold text-xs font-mono font-bold tracking-wider uppercase">
            <Code2 size={13} className="text-amber-600" />
            <span>Mandatory Engineering Baseline</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-brand-navy tracking-tight leading-tight">
            Prerequisites &amp; Pre-Cohort Preparation Kit
          </h1>
          <p className="text-base sm:text-lg text-brand-body leading-relaxed max-w-3xl">
            The Forward Deployed AI Engineer Masterclass is an intensive <strong>3 + 1 week cohort</strong> with daily 2-hour live engineering lectures. We do not teach beginner programming or web basics. This guide details the exact prerequisites required on Day 1 and provides free curated prep materials to ensure you hit the ground running.
          </p>
        </header>

        {/* Warning Callout Box */}
        <div className="my-8 p-5 sm:p-6 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-4">
          <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
          <div className="text-xs sm:text-sm text-amber-950 space-y-1">
            <strong className="font-bold text-amber-900 block">Strict Filtration Notice:</strong>
            <p>
              If you have never written Python, do not know how to build a basic REST API, or cannot use terminal commands, <strong>please do not apply yet</strong>. Spend 2 to 3 weeks studying the free materials listed below first. We maintain a high technical bar so our 20-seat cohort can focus purely on production PyTorch kernels, enterprise RAG, and LangGraph multi-agent systems.
            </p>
          </div>
        </div>

        {/* 5 Prerequisites Modules */}
        <div className="space-y-8 mt-10">
          {prerequisiteModules.map((module) => (
            <section
              key={module.id}
              className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow space-y-6"
            >
              <div className="space-y-2">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy">
                  {module.title}
                </h2>
                <p className="text-xs sm:text-sm text-brand-body leading-relaxed">
                  {module.description}
                </p>
              </div>

              {/* Must-Know Topics */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary">
                  What You Must Know on Day 1:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {module.mustKnowTopics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-brand-bgUltra p-2.5 rounded-xl border border-brand-border/60">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Curated Free Prep Materials */}
              <div className="space-y-2.5 pt-2">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
                  Curated Free Learning Materials:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {module.prepMaterials.map((mat, idx) => (
                    <a
                      key={idx}
                      href={mat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-brand-border hover:border-brand-primary/40 bg-slate-50/70 hover:bg-white transition-all flex flex-col justify-between group"
                    >
                      <span className="text-xs font-bold text-brand-navy group-hover:text-brand-primary line-clamp-2">
                        {mat.name}
                      </span>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-brand-muted font-mono">
                        <span>{mat.type}</span>
                        <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Diagnostic Self-Check Question */}
              <div className="pt-2">
                <details className="group border border-brand-border/80 rounded-2xl bg-white overflow-hidden shadow-xs">
                  <summary className="p-4 cursor-pointer font-mono font-bold text-xs text-brand-navy flex items-center justify-between gap-2 hover:bg-brand-bgUltra transition-colors select-none">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-primary" />
                      <span>Self-Check Diagnostic Question: {module.diagnosticQuestion.q}</span>
                    </span>
                    <span className="text-[11px] text-brand-primary font-bold group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <div className="p-4 border-t border-brand-border bg-emerald-50/40 text-xs sm:text-sm text-slate-800 leading-relaxed font-sans">
                    <strong className="block text-emerald-950 font-bold mb-1">Model Solution &amp; Technical Explanation:</strong>
                    {module.diagnosticQuestion.a}
                  </div>
                </details>
              </div>
            </section>
          ))}
        </div>

        {/* 3 + 1 Weeks Cohort Structure Summary */}
        <section className="mt-14 p-8 rounded-3xl bg-gradient-to-br from-brand-navy to-[#0C1B3B] text-white space-y-6 shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cyan">
              Fast-Track Cohort Architecture
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              The 3 + 1 Week Intensive Delivery Model
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Unlike 6-month stretched bootcamps that lose momentum, our program is structured as 3 weeks of intensive study followed by a 1-week dedicated capstone defense:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <span className="block text-brand-cyan font-bold mb-1">Week 1 (Days 1–5)</span>
              <p className="text-slate-200">Daily 2-hr Live Lectures: PyTorch Internals, vLLM continuous batching &amp; AWQ/GGUF quantization.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <span className="block text-brand-cyan font-bold mb-1">Week 2 (Days 6–10)</span>
              <p className="text-slate-200">Daily 2-hr Live Lectures: Dual-stream BM25 + Vector Search, RRF (k=60), BGE neural reranking &amp; citations.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <span className="block text-brand-cyan font-bold mb-1">Week 3 (Days 11–15)</span>
              <p className="text-slate-200">Daily 2-hr Live Lectures: Deterministic LangGraph state DAGs, PostgreSQL WAL checkpoints &amp; MCP servers.</p>
            </div>
            <div className="p-4 rounded-2xl bg-brand-cyan/20 border border-brand-cyan/40">
              <span className="block text-brand-cyan font-bold mb-1">Week 4 (+1 Defense)</span>
              <p className="text-slate-100 font-bold">1:1 Capstone Defense with Soham Sharma, Docker VPC deployment, automated Ragas CI/CD &amp; mock screens.</p>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
            <div className="text-xs text-slate-300">
              <strong>Batch 1 Kickoff:</strong> December 7, 2026 &bull; Strictly 20 Seats &bull; ₹65,000 INR (IDFC 0% EMI from ₹5,416/mo) / $1,000 USD
            </div>
            <div className="flex gap-3">
              <Link
                href="/#enroll"
                className="px-5 py-2.5 rounded-xl bg-brand-cyan hover:bg-cyan-300 text-brand-navy font-display font-extrabold text-xs transition-all shadow-md"
              >
                Book Free Live Demo (Nov 21/22) →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
