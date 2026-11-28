'use client'

import Link from 'next/link'
import { Course } from '@/types/academy'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  const detailUrl = course.id === 'custom-ai-training'
    ? '/academy/corporate-training'
    : (course.id === 'workshop-weekend-rag-langgraph' || course.id === 'workshop'
      ? '/academy/workshops'
      : '/academy/fde')

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-[#162774]/40 p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md font-sans">
      <div>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9F83B] ring-2 ring-[#162774]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#162774]">
              {course.badge || 'Founding Residency'}
            </span>
          </div>
          <span className="inline-flex items-center text-xs font-extrabold px-3 py-1 rounded-full bg-[#F4F6FB] text-[#162774] border border-slate-200">
            {course.duration}
          </span>
        </div>

        {/* Visual Course Thumbnail */}
        {course.image && (
          <Link href={detailUrl} className="block relative w-full h-48 sm:h-56 rounded-xl overflow-hidden mb-6 border border-slate-200 bg-[#F4F6FB] transition-all">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#162774]/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-bold">
              <span className="bg-[#162774]/90 backdrop-blur-md px-3 py-1 rounded-md border border-white/20">
                1:1 Architectural Code Defense
              </span>
              <span className="font-extrabold text-[#D9F83B]">
                {course.duration}
              </span>
            </div>
          </Link>
        )}

        {/* Course Title & Headline */}
        <h3 className="font-extrabold text-2xl text-[#162774] group-hover:text-[#1D3189] transition-colors tracking-tight leading-snug">
          <Link href={detailUrl} className="focus:outline-none focus:underline">
            {course.title}
          </Link>
        </h3>

        {course.headline && (
          <p className="text-xs font-bold text-[#1D3189] mt-1.5 leading-snug">
            {course.headline}
          </p>
        )}

        <p className="text-sm text-slate-600 leading-relaxed mt-3">
          {course.shortDescription || course.description}
        </p>

        {/* Capstone Deliverable Callout */}
        {course.projects && course.projects.length > 0 && (
          <div className="mt-5 p-4 rounded-xl bg-[#F4F6FB] border border-slate-200 text-xs">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#162774] block mb-1">
              Featured Appliance:
            </span>
            <p className="font-bold text-slate-900 text-sm">
              {course.projects[0].title}
            </p>
            <p className="text-slate-600 mt-0.5 line-clamp-2">
              {course.projects[0].description}
            </p>
          </div>
        )}

        {/* Key Competencies Preview */}
        <div className="mt-5 space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">
            Core Competencies:
          </span>
          {course.topics.slice(0, 4).map((topic, idx) => (
            <div key={topic} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
              <span className="w-5 h-5 rounded-full bg-[#162774] text-[#D9F83B] text-[10px] font-extrabold flex items-center justify-center shrink-0">
                0{idx + 1}
              </span>
              <span className="line-clamp-1 pt-0.5">{topic}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 font-semibold">
            {course.scheduleNote || course.format || 'Live Mentored Program'}
          </div>
          {course.priceINR && course.priceINR > 0 ? (
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-[#162774]">
                ₹{course.priceINR.toLocaleString('en-IN')}
              </span>
              {course.priceUSD ? (
                <span className="text-xs text-slate-500 font-semibold">(${course.priceUSD} USD)</span>
              ) : null}
            </div>
          ) : (
            <div className="text-sm font-extrabold text-[#162774]">
              Custom Enterprise Pricing
            </div>
          )}
        </div>

        <Link
          href={detailUrl}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#162774] hover:bg-[#1D3189] text-white text-xs font-extrabold px-6 py-3.5 rounded-xl shadow-sm hover:shadow transition-all whitespace-nowrap"
        >
          <span>Explore Program &rarr;</span>
        </Link>
      </div>
    </div>
  )
}
