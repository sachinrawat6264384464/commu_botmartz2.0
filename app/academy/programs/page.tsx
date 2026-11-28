import React from 'react'
import { getCourses } from '@/data/academy-courses'
import CourseCard from '@/components/academy/CourseCard'
import { Sparkles, ArrowRight, ShieldCheck, Award } from 'lucide-react'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: {
    absolute: 'AI Engineering Programs & Cohorts | Botmartz',
  },
  description: 'Explore the flagship Forward Deployed AI Engineer Masterclass and specialized enterprise AI programs: low-latency PyTorch serving, hybrid RAG with RRF & neural reranking, deterministic LangGraph agent state machines, and private VPC deployment.',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/programs',
  },
}

export const revalidate = 30

export default async function ProgramsPage() {
  const courses = await getCourses()

  return (
    <div className="bg-[#F8FCFE] min-h-screen text-[#062B49] pt-28 pb-20">
      {/* Header Banner */}
      <section className="bg-white border-b border-[#D8EEF7] py-14 sm:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0088CC] bg-[#EAF7FD] px-3.5 py-1.5 rounded-full border border-[#D8EEF7] inline-block mb-4">
            Elite Flagship Curriculum
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#062B49] tracking-tight">
            Programs Built for Real Production.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] mt-4 leading-relaxed max-w-2xl mx-auto">
            Move beyond superficial tutorials. We focus 100% of our architectural mentorship into one single high-impact program: the Forward Deployed AI Engineer (FDE) Masterclass and bespoke Corporate Training.
          </p>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Active Flagship Cohort */}
          <div>
            <div className="flex items-center gap-3 mb-8 pb-3 border-b border-[#D8EEF7] max-w-3xl mx-auto">
              <Sparkles className="text-[#0088CC]" size={24} />
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062B49]">
                  Active Flagship Cohort (Batch 1 · Strictly 20 Seats)
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B]">
                  Intensive, mentor-led engineering track with test-driven deliverables, live mock architectural defenses, and guaranteed production deployments.
                </p>
              </div>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>

          {/* Corporate Upskilling Track */}
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 royal-border shadow-lg space-y-6">
            <div className="flex items-center gap-3">
              <Award className="text-[#0088CC]" size={24} />
              <h3 className="text-2xl font-extrabold text-[#062B49]">Looking to Train Your Engineering Division?</h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              We conduct private 2-to-4 week enterprise corporate bootcamps for engineering teams (LangGraph, Hybrid RAG, vLLM private VPC serving) and executive C-suite teams (AI Strategy, Governance, Unit Economics).
            </p>
            <Link
              href="/academy/corporate-training"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-royal-primary text-white font-bold text-sm shadow hover:shadow-md transition-all"
            >
              Explore Enterprise Corporate Training <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

