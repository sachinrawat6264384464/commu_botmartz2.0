import React, { Suspense } from 'react'
import { Metadata } from 'next'
import LeadForm from '@/components/academy/LeadForm'
import Link from 'next/link'

export const metadata: Metadata = {
  title: {
    absolute: 'Apply for Cohort Admission | Botmartz Academy',
  },
  description: 'Submit your application for the Forward Deployed AI Engineer (FDE) Masterclass at Botmartz Academy. Strictly capped to 20 seats per batch. Live instruction by Principal Architect Soham Sharma.',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/apply',
  },
}

export default function AcademyApplyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 pt-24 pb-20 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/academy/fde"
          className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#162774] hover:text-[#1D3189] mb-8 transition-colors"
        >
          &larr; Back to FDE Masterclass Syllabus
        </Link>

        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#D9F83B] text-[#162774] mb-4">
            Strictly 20 Candidates Capped Per Batch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#162774] tracking-tight mb-4">
            Forward Deployed AI Engineer (FDE) <br />
            <span className="royal-gradient-text">Admissions &amp; Diagnostic Qualification</span>
          </h1>
          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every application is evaluated by our admissions engineering desk. Upon submission, you will receive our full 60-page PDF syllabus via WhatsApp and instructions for your 1:1 Diagnostic Review.
          </p>
        </div>

        {/* ─── LEAD QUALIFICATION FORM ─── */}
        <div className="bg-[#F4F6FB] rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm font-semibold text-slate-500">
                  Loading admissions form...
                </div>
              }
            >
              <LeadForm
                courseId="forward-deployed-engineer"
                courseName="Forward Deployed AI Engineer (FDE) Masterclass"
              />
            </Suspense>
          </div>
        </div>

        {/* ─── TRUST & INTEGRITY BADGES ─── */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
          <div className="p-5 rounded-2xl bg-[#F4F6FB] border border-slate-200">
            <span className="w-8 h-8 rounded-full bg-[#162774] text-[#D9F83B] font-extrabold text-xs inline-flex items-center justify-center mb-2.5">
              01
            </span>
            <p className="font-extrabold text-sm text-[#162774]">Direct 1:1 Defense</p>
            <p className="text-xs text-slate-600 mt-1">Defend your final capstone live with Soham Sharma</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#F4F6FB] border border-slate-200">
            <span className="w-8 h-8 rounded-full bg-[#162774] text-[#D9F83B] font-extrabold text-xs inline-flex items-center justify-center mb-2.5">
              02
            </span>
            <p className="font-extrabold text-sm text-[#162774]">0% Interest No-Cost EMI</p>
            <p className="text-xs text-slate-600 mt-1">Starting from ₹5,000/month (Early Bird) via IDFC FIRST Bank</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#F4F6FB] border border-slate-200">
            <span className="w-8 h-8 rounded-full bg-[#162774] text-[#D9F83B] font-extrabold text-xs inline-flex items-center justify-center mb-2.5">
              03
            </span>
            <p className="font-extrabold text-sm text-[#162774]">Production Appliance IP</p>
            <p className="text-xs text-slate-600 mt-1">Graduate with full Dockerized code in your private GitHub</p>
          </div>
        </div>
      </div>
    </div>
  )
}
