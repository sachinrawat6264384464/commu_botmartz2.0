import React from 'react'
import { getCourses } from '@/data/academy-courses'
import CourseCard from '@/components/academy/CourseCard'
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
    <div className="bg-white min-h-screen text-slate-900 pt-24 pb-20 font-sans">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white to-[#F4F6FB] border-b border-slate-200 py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-wider text-white bg-[#162774] px-4 py-1.5 rounded-full inline-block mb-4">
            Elite Flagship Curriculum
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#162774] tracking-tight">
            Programs Built for Real Production.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-2xl mx-auto">
            Move beyond superficial tutorials. We focus 100% of our architectural mentorship into high-impact programs: the Forward Deployed AI Engineer (FDE) Masterclass and bespoke Corporate Training.
          </p>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Active Flagship Cohort */}
          <div>
            <div className="mb-8 pb-4 border-b border-slate-200">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#162774] block mb-1">
                Live Cohorts &amp; Programs
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162774]">
                Active Flagship Cohort (Batch 1 &middot; Strictly 20 Seats)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Intensive, mentor-led engineering track with test-driven deliverables, live mock architectural defenses, and production deployments.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>

          {/* Corporate Upskilling Track */}
          <div className="bg-[#162774] text-white rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white border border-white/25 text-xs font-extrabold uppercase tracking-wider">
                Enterprise &amp; GCC Training
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                Looking to Train Your Engineering Division?
              </h3>
              <p className="text-sm text-blue-100/90 leading-relaxed">
                We conduct private 2-to-4 week enterprise corporate bootcamps for engineering teams (LangGraph, Hybrid RAG, vLLM private VPC serving) and executive teams (AI Strategy, Governance, Unit Economics).
              </p>
            </div>
            <Link
              href="/academy/corporate-training"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-[#162774] font-extrabold text-sm shadow-sm transition-all shrink-0 whitespace-nowrap"
            >
              Explore Enterprise Corporate Training &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
