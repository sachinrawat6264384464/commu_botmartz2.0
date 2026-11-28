import { getCourseById } from '@/data/academy-courses'
import CourseDetailClient from '@/components/academy/CourseDetailClient'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: {
    absolute: 'Forward Deployed AI Engineer India | Botmartz Academy',
  },
  description: '3 + 1 Week intensive Forward Deployed AI Engineer (FDE) Masterclass in India. ₹65,000 all-inclusive tuition (or ₹5,416/mo with IDFC FIRST Bank 0% No-Cost EMI), live architectural defense, 1:1 code reviews. Strictly 20 seats.',
  keywords: [
    'forward deployed engineer course india',
    'fde bootcamp india',
    'enterprise ai engineering',
    'idfc first bank emi',
    'rag langchain qdrant course india',
    'razorpay upi ai bootcamp',
    'botmartz academy'
  ],
  alternates: {
    canonical: 'https://www.botmartz.com/academy/in',
  },
  openGraph: {
    title: 'Forward Deployed AI Engineer Masterclass India — Live Cohort | Botmartz Academy',
    description: 'Strictly limited to 20 seats. 3 + 1 weeks of intensive production Forward Deployed AI engineering: 3 weeks of daily 2-hour live lectures + 1 week dedicated capstone defense. ₹65,000 INR all-inclusive (IDFC No-Cost EMI available).',
    url: 'https://www.botmartz.com/academy/in',
    siteName: 'Botmartz Academy',
    type: 'website',
  },
}

export const revalidate = 30

export default async function IndiaCoursePage() {
  const course = await getCourseById('forward-deployed-engineer')

  if (!course) {
    notFound()
  }

  const indiaSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Forward Deployed AI Engineer (FDE) Masterclass (India Cohort)',
    description: 'Master the complete Forward Deployed AI Engineer stack: low-latency PyTorch serving, hybrid RAG with RRF & neural reranking, deterministic LangGraph agent state machines, and private VPC deployment.',
    provider: {
      '@type': 'Organization',
      name: 'Botmartz AI Solutions Private Limited',
      url: 'https://www.botmartz.com',
    },
    offers: {
      '@type': 'Offer',
      price: 65000,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: 'https://www.botmartz.com/academy/in',
    },
  }

  return (
    <div className="pt-20">
      <h1 className="sr-only">Forward Deployed AI Engineer Masterclass (India Cohort) — Botmartz Academy</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(indiaSchema) }}
      />
      {/* Regional Top Notification Strip */}
      <div className="bg-[#062B49] text-white text-xs py-2 px-4 text-center font-mono font-medium flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>India Cohort Admissions: Live weekday evening sessions (9:30 PM IST) + flexible weekend labs. Official IDFC FIRST Bank 0% No-Cost EMI (from ₹5,416/mo) &amp; Razorpay active.</span>
      </div>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-xs text-[#64748B]">Loading cohort admissions...</div>}>
        <CourseDetailClient course={course} initialRegion="india" />
      </Suspense>
    </div>
  )
}

