import { getCourseById } from '@/data/academy-courses'
import CourseDetailClient from '@/components/academy/CourseDetailClient'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: {
    absolute: 'Forward Deployed AI Engineer US & Global | Botmartz Academy',
  },
  description: '3 + 1 Week intensive Forward Deployed AI Engineer (FDE) Masterclass for US and global developers. $1,000 USD all-inclusive tuition, live interactive concept sessions, 3 mock technical interviews. Strictly 20 seats.',
  keywords: [
    'forward deployed engineer course us',
    'fde bootcamp global',
    'enterprise ai engineering',
    'silicon valley ai masterclass',
    'langgraph multi agent',
    'hybrid rag rrf',
    'botmartz academy'
  ],
  alternates: {
    canonical: 'https://www.botmartz.com/academy/us',
  },
  openGraph: {
    title: 'Forward Deployed AI Engineer Masterclass (US & Global) | Botmartz Academy',
    description: 'Strictly limited to 20 seats. 3 + 1 weeks of intensive production Forward Deployed AI engineering: 3 weeks of daily 2-hour live lectures + 1 week dedicated capstone defense. $1,000 USD all-inclusive.',
    url: 'https://www.botmartz.com/academy/us',
    siteName: 'Botmartz Academy',
    type: 'website',
  },
}

export const revalidate = 30

export default async function USCoursePage() {
  const course = await getCourseById('forward-deployed-engineer')

  if (!course) {
    notFound()
  }

  const usSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Forward Deployed AI Engineer (FDE) Masterclass (US / Global Edition)',
    description: 'Master the complete Forward Deployed AI Engineer stack: low-latency PyTorch serving, hybrid RAG with RRF & neural reranking, deterministic LangGraph agent state machines, and private VPC deployment.',
    provider: {
      '@type': 'Organization',
      name: 'Botmartz AI Solutions Private Limited',
      url: 'https://www.botmartz.com',
    },
    offers: {
      '@type': 'Offer',
      price: 1000,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: 'https://www.botmartz.com/academy/us',
    },
  }

  return (
    <div className="pt-20">
      <h1 className="sr-only">Forward Deployed AI Engineer Masterclass (US & Global Edition) — Botmartz Academy</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(usSchema) }}
      />
      {/* Regional Top Notification Strip */}
      <div className="bg-[#062B49] text-white text-xs py-2 px-4 text-center font-mono font-medium flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>US &amp; Global Cohort Admissions: Live concept sessions scheduled in US Eastern (EST) / Pacific (PST) friendly time blocks. Full curriculum access &amp; Stripe payment active ($1,000 USD).</span>
      </div>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-xs text-[#64748B]">Loading cohort admissions...</div>}>
        <CourseDetailClient course={course} initialRegion="us" />
      </Suspense>
    </div>
  )
}

