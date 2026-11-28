'use client'

import Link from 'next/link'
import { Course } from '@/types/academy'
import { 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  Database, 
  Cpu, 
  Users2,
  BookOpen
} from 'lucide-react'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  const isEnrolling = course.enrollmentStatus === 'enrolling'
  const isWaitlist = course.enrollmentStatus === 'waitlist'
  const isUpcoming = course.enrollmentStatus === 'upcoming'

  const detailUrl = course.id === 'custom-ai-training' 
    ? '/academy/corporate-training' 
    : (course.id === 'workshop-weekend-rag-langgraph' || course.id === 'workshop' 
      ? '/academy/workshops' 
      : '/academy/fde')

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#CBD5E1] p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md">
      <div>
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7]">
              March 2027 Founding Residency
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            Strictly 20 Seats Capped
          </span>
        </div>

        {/* Visual Course Thumbnail */}
        {course.image && (
          <Link href={detailUrl} className="block relative w-full h-48 sm:h-56 rounded-xl overflow-hidden mb-6 border border-[#E2E8F0] group-hover:border-[#0284C7]/50 transition-all">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
              <span className="bg-[#0F172A]/90 backdrop-blur-md px-3 py-1 rounded-md border border-white/20">
                1:1 Architectural Code Defense
              </span>
              <span className="font-bold text-sky-300">
                {course.duration}
              </span>
            </div>
          </Link>
        )}

        {/* Course Title & Headline */}
        <h3 className="font-bold text-2xl text-[#0F172A] group-hover:text-[#0284C7] transition-colors tracking-tight leading-snug">
          <Link href={detailUrl} className="focus:outline-none focus:underline">
            {course.title}
          </Link>
        </h3>

        {course.headline && (
          <p className="text-xs font-mono font-semibold text-[#0284C7] mt-1.5 leading-snug">
            {course.headline}
          </p>
        )}

        <p className="text-sm text-[#475569] leading-relaxed mt-3">
          {course.shortDescription || course.description}
        </p>

        {/* Capstone Deliverable Callout */}
        {course.projects && course.projects.length > 0 && (
          <div className="mt-5 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B] block mb-1">
              Foundry Appliance 1 of 5:
            </span>
            <p className="font-bold text-[#0F172A] text-sm">
              {course.projects[0].title}
            </p>
            <p className="text-[#475569] mt-0.5 line-clamp-2">
              {course.projects[0].description}
            </p>
          </div>
        )}

        {/* Key Competencies Preview */}
        <div className="mt-5 space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B] block">
            Core Production Invariants:
          </span>
          {course.topics.slice(0, 4).map((topic) => (
            <div key={topic} className="flex items-start gap-2 text-xs text-[#334155]">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{topic}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-[#64748B] font-mono">
            <Clock size={13} className="text-[#0284C7]" />
            <span>{course.scheduleNote || 'Sat & Sun · 9 PM – 12 AM IST'}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#0F172A]">₹60,000 Early Bird</span>
            <span className="text-xs text-[#64748B] font-mono">($1,000 USD)</span>
            <span className="text-xs line-through text-slate-400">₹65,000</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
            <span>0% No-Cost EMI: ₹5,000/mo (IDFC FIRST Bank)</span>
          </div>
        </div>

        <Link
          href={detailUrl}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold px-6 py-3.5 rounded-xl shadow-sm hover:shadow transition-all whitespace-nowrap"
        >
          <span>Apply for Evaluation &rarr;</span>
        </Link>
      </div>
    </div>
  )
}
