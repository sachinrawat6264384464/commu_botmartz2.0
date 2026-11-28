import React, { Suspense } from 'react'
import { Metadata } from 'next'
import LeadForm from '@/components/academy/LeadForm'
import { ShieldCheck, Award, Users, CheckCircle, ArrowLeft } from 'lucide-react'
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
    <div className="min-h-screen bg-[#F8FCFE] text-[#062B49] pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/academy/fde"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] hover:text-[#062B49] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to FDE Masterclass Syllabus
        </Link>

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EAF7FD] text-[#0088CC] border border-[#D8EEF7] mb-4">
            <Users className="w-4 h-4 text-[#0088CC]" />
            Strictly 20 Candidates Capped Per Batch
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight mb-4">
            Forward Deployed AI Engineer (FDE) <br />
            <span className="royal-gradient-text">Admissions & Diagnostic Qualification</span>
          </h1>
          <p className="text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
            Every application is evaluated by our admissions engineering desk. Upon submission, you will receive our full 60-page PDF syllabus via WhatsApp and instructions for your 1:1 Diagnostic Review.
          </p>
        </div>

        {/* ─── LEAD QUALIFICATION FORM ─── */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 royal-border shadow-xl">
          <Suspense
            fallback={
              <div className="p-8 text-center text-sm font-mono text-[#64748B]">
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

        {/* ─── TRUST & INTEGRITY BADGES ─── */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-4 rounded-xl bg-white border border-[#D8EEF7]">
            <ShieldCheck className="w-5 h-5 text-[#0088CC] mx-auto mb-2" />
            <p className="font-bold text-xs text-[#062B49]">Direct 1:1 Defense</p>
            <p className="text-[11px] text-[#64748B]">Defend your final capstone live with Soham Sharma</p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#D8EEF7]">
            <Award className="w-5 h-5 text-[#0088CC] mx-auto mb-2" />
            <p className="font-bold text-xs text-[#062B49]">0% Interest No-Cost EMI</p>
            <p className="text-[11px] text-[#64748B]">Starting from ₹5,000/month (Early Bird) via IDFC FIRST Bank</p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#D8EEF7]">
            <CheckCircle className="w-5 h-5 text-[#0088CC] mx-auto mb-2" />
            <p className="font-bold text-xs text-[#062B49]">Production Appliance IP</p>
            <p className="text-[11px] text-[#64748B]">Graduate with full Dockerized code in your private GitHub</p>
          </div>
        </div>
      </div>
    </div>
  )
}
