'use client'

import React from 'react'
import { Check, X, ShieldAlert, Sparkles, Trophy } from 'lucide-react'
import Link from 'next/link'

interface ValueComparisonProps {
  courseId?: string
}

export default function ValueComparison({ courseId }: ValueComparisonProps) {
  const rows = [
    {
      feature: 'Tuition Fee (Inaugural March 2027 Cohort)',
      competitors: '₹1,50,000 – ₹3,50,000+ (Large-format programs & theoretical certifications)',
      botmartz: 'Early Bird ₹60,000 INR / Standard ₹65,000 INR (incl. 18% GST) / $1,000 USD (Strictly 20 Seats)',
      botmartzHighlight: true,
    },
    {
      feature: 'Financing & 0% No-Cost EMI',
      competitors: 'High-Interest NBFC financing with hidden processing charges',
      botmartz: 'Official 0% No-Cost EMI starting at ₹5,000/mo (12 Months via IDFC FIRST Bank)',
      botmartzHighlight: true,
    },
    {
      feature: 'Batch Size & Caliber',
      competitors: 'Large multi-hundred cohort broadcasts with generic peer screening',
      botmartz: 'Strictly 20 Candidates Maximum (3-Stage Diagnostic Screening · Zero Junior TAs)',
      botmartzHighlight: true,
    },
    {
      feature: 'Core Architecture & Stack',
      competitors: 'Introductory API wrappers, prompt engineering, and basic chatbots',
      botmartz: '6-Layer Enterprise Knowledge Platform: Docling, Neo4j GraphRAG, Hybrid pgvector, LangGraph WAL, Evidence Assurance & Prometheus/Grafana',
      botmartzHighlight: true,
    },
    {
      feature: 'Code Reviews & Architectural Defense',
      competitors: 'Automated grading bots / Multiple-choice quizzes / Junior assistants',
      botmartz: 'Direct 1:1 Live Screen-Share Defense with Principal Architect Soham Sharma',
      botmartzHighlight: true,
    },
    {
      feature: 'Weekly Test Drive / Masterclasses',
      competitors: 'Sales calls without live hands-on engineering sessions',
      botmartz: 'Weekly ₹999 Weekend Masterclasses (incl. 18% GST · Credited toward cohort tuition)',
      botmartzHighlight: true,
    },
    {
      feature: 'Deliverable Integrity',
      competitors: 'Toy Jupyter notebooks, duplicate capstone clones that fail in enterprise VPCs',
      botmartz: '5 Production Enterprise Appliances (Customer Service Triage, Healthcare Claims, Legal Search, FinTech Reconciliation, Cloud Telemetry)',
      botmartzHighlight: true,
    },
  ]

  return (
    <div className="my-10 p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E2E8F0]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-sans font-bold uppercase tracking-wider text-amber-900 mb-2">
            <Trophy size={13} className="text-amber-600" />
            <span>Unmatched Engineering ROI</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Why Botmartz vs. ₹3.5L Corporate EdTech Bootcamps
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] mt-1">
            We do not charge you for celebrity endorsements or marketing overhead. You pay purely for high-rigor systems architecture and verified production deliverables.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
          <Sparkles size={16} className="text-emerald-600" />
          <span>Strictly 20 Seats per Batch</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#E2E8F0] text-[#64748B] font-sans text-[11px] uppercase tracking-wider">
              <th className="py-3 px-3 sm:px-4 font-bold">Comparison Vector</th>
              <th className="py-3 px-3 sm:px-4 font-bold text-slate-500">Large-Format Courses / Academic Certs</th>
              <th className="py-3 px-3 sm:px-4 font-bold text-[#162774] bg-[#F0F9FF] rounded-t-xl">
                Botmartz FDE Foundry
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#F8FAFC] transition-colors">
                <td className="py-3.5 px-3 sm:px-4 font-semibold text-[#0F172A]">
                  {row.feature}
                </td>
                <td className="py-3.5 px-3 sm:px-4 text-[#64748B]">
                  <div className="flex items-start gap-1.5">
                    <X size={15} className="text-rose-400 mt-0.5 shrink-0" />
                    <span>{row.competitors}</span>
                  </div>
                </td>
                <td className="py-3.5 px-3 sm:px-4 font-bold text-[#0F172A] bg-[#F0F9FF]/60">
                  <div className="flex items-start gap-1.5 text-[#162774]">
                    <Check size={16} className="text-emerald-600 mt-0.5 shrink-0 stroke-[2.5]" />
                    <span className="text-[#0F172A]">{row.botmartz}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
        <div className="flex items-center gap-3 text-xs text-[#0F172A]">
          <ShieldAlert size={18} className="text-[#162774] shrink-0" />
          <span className="leading-relaxed">
            <strong>Founder Mentorship Commitment:</strong> Each cohort is strictly capped at 20 seats with transparent pre-commencement cancellation terms. Founder Soham Sharma provides dedicated 1:1 mentorship and code defense until all 5 enterprise software appliances meet production acceptance criteria.
          </span>
        </div>
        <Link
          href="#enroll"
          className="bg-[#162774] hover:bg-[#1D3189] text-white text-xs font-bold px-6 py-2.5 rounded-xl whitespace-nowrap shadow-xs transition-all self-stretch sm:self-auto text-center"
        >
          Claim 1 of 20 Seats &rarr;
        </Link>
      </div>
    </div>
  )
}
