'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Code2, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Compass
} from 'lucide-react'

interface PathOption {
  id: string
  title: string
  goal: string
  recommendedCourse: {
    title: string
    href: string
    badge: string
    badgeClass: string
    duration: string
    description: string
    deliverable: string
    technologies: string[]
  }
  icon: any
}

const pathways: PathOption[] = [
  {
    id: 'programming',
    title: 'Track 1 · Programming & Algorithmic Rigor (DSA with Python)',
    goal: 'Master asymptotic complexity, memory management, pointer patterns, hierarchical structures, and technical interview screens without memorizing questions.',
    recommendedCourse: {
      title: 'DSA with Python Cohort',
      href: '/academy/courses/dsa-python',
      badge: 'Active Cohort · INR 1,999',
      badgeClass: 'royal-badge-gold',
      duration: '8 weeks · 48 hours (Strictly 20 Seats / Batch)',
      description: 'Structured 8-week cohort focusing on two-pointers, sliding window, tree hierarchies, heaps, and graph algorithms in idiomatic Python.',
      deliverable: 'Tested portfolio repository with 120+ benchmarked problem solutions & mock interview readiness.',
      technologies: ['Python 3.12', 'pytest', 'Graph Traversal', 'Time Complexity']
    },
    icon: Code2
  },
  {
    id: 'genai',
    title: 'Track 2 · Full-Stack Generative AI Engineering (Flagship)',
    goal: 'Master the complete AI engineering stack: from NumPy vectors and classical ML to self-attention, enterprise hybrid RAG with Qdrant, LangGraph agents, and model fine-tuning with LoRA/QLoRA.',
    recommendedCourse: {
      title: 'Generative AI Engineering Bootcamp',
      href: '/academy/courses/gen-ai-bootcamp',
      badge: 'Batch 1 · Strictly 20 Seats',
      badgeClass: 'royal-badge-gold',
      duration: '3 + 1 Weeks: 3 weeks daily 2-hr live lectures + 1 week project defense',
      description: 'The flagship engineering pathway covering NumPy, PyTorch, Transformers, LangChain, hybrid RAG with citations, LangGraph state machines, 2-week production systems (FastAPI, Redis, Docker, AWS), and 4 weeks of project support.',
      deliverable: 'A deployed, resume-ready enterprise project on GitHub with CI evaluation harness, 3 mock technical interviews, and 20-minute defense readiness.',
      technologies: ['FastAPI', 'PyTorch', 'LangChain', 'LangGraph', 'Qdrant', 'Ragas', 'Docker', 'AWS CI/CD']
    },
    icon: Sparkles
  }
]

export default function LearningPathSelector() {
  const [selectedId, setSelectedId] = useState<string>('programming')
  const current = pathways.find((p) => p.id === selectedId) || pathways[0]

  return (
    <div className="bg-white rounded-3xl royal-border p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(6,43,73,0.05)] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-lightBlue/40 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Column: Interactive Selector Choices */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <Compass size={15} className="text-brand-primary" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-primary">
              Target Learning Objective
            </span>
          </div>
          {pathways.map((path) => {
            const Icon = path.icon
            const isSelected = path.id === selectedId
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => setSelectedId(path.id)}
                className={`w-full text-left p-4 rounded-2xl transition-all border flex items-start gap-3.5 group relative ${
                  isSelected
                    ? 'bg-brand-lightBlue/70 border-brand-primary/50 text-brand-navy shadow-xs'
                    : 'bg-white hover:bg-brand-bgUltra border-brand-border text-brand-body'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-brand-navy text-white shadow-xs'
                      : 'bg-brand-bgUltra text-brand-primary group-hover:bg-brand-lightBlue'
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-bold leading-snug transition-colors ${
                      isSelected ? 'text-brand-navy' : 'text-brand-navy/90 group-hover:text-brand-navy'
                    }`}
                  >
                    {path.title}
                  </p>
                  <p className="text-[11px] text-brand-muted line-clamp-1 mt-0.5">
                    {path.goal}
                  </p>
                </div>
                <ChevronRight
                  size={16}
                  className={`mt-1 transition-transform ${
                    isSelected ? 'text-brand-primary translate-x-0.5' : 'text-slate-300 group-hover:text-slate-400'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Right Column: Tailored Recommendation Card */}
        <div className="lg:col-span-7 bg-brand-bgUltra rounded-2xl royal-border p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-brand-border">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-muted">
                Recommended Pathway
              </span>
              <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full ${current.recommendedCourse.badgeClass}`}>
                {current.recommendedCourse.badge}
              </span>
            </div>

            <div className="mt-5">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy tracking-tight">
                {current.recommendedCourse.title}
              </h3>
              <p className="text-xs sm:text-sm text-brand-body mt-2.5 leading-relaxed">
                {current.recommendedCourse.description}
              </p>
            </div>

            {/* Deliverable Callout */}
            <div className="mt-5 p-4 rounded-xl bg-white border border-brand-border shadow-xs">
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-navy block mb-0.5">
                    Verified Deliverable Shipped:
                  </span>
                  <p className="text-xs text-brand-body leading-relaxed font-medium">
                    {current.recommendedCourse.deliverable}
                  </p>
                </div>
              </div>
            </div>

            {/* Key Technologies */}
            <div className="mt-5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-muted block mb-2">
                Core Stack:
              </span>
              <div className="flex flex-wrap gap-2">
                {current.recommendedCourse.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-white border border-brand-border text-brand-navy"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-brand-body font-mono">
              <Clock size={14} className="text-brand-primary" />
              <span>{current.recommendedCourse.duration}</span>
            </div>

            <Link
              href={current.recommendedCourse.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 btn-royal-primary text-white text-xs font-bold px-6 py-3 rounded-xl shadow-sm"
            >
              <span>Inspect Syllabus &amp; Modules</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
