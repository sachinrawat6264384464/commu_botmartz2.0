import { getCourses, getCourseById } from '@/data/academy-courses'
import CourseDetailClient from '@/components/academy/CourseDetailClient'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Suspense } from 'react'

interface CoursePageProps {
  params: Promise<{
    id: string
  }>
}

export const revalidate = 30;

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({
    id: course.id,
  }))
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const course = await getCourseById(resolvedParams.id);
  if (!course) return {}

  const canonicalUrl = `https://www.botmartz.com/academy/courses/${course.id}`
  const pageTitle = `${course.title} — Live Cohort | Botmartz Academy`
  const ogDescription = course.headline 
    ? `${course.headline} — ${course.shortDescription || course.description}`
    : course.description

  return {
    title: pageTitle,
    description: course.description,
    keywords: [
      course.title,
      course.category,
      'Botmartz Academy',
      'Soham Sharma',
      'live cohort tech education',
      'job search assistance',
      'linkedin profile optimization',
      'ai engineering bootcamp'
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: 'Botmartz Academy',
      images: [
        {
          url: course.image ? `https://www.botmartz.com/academy${course.image}` : 'https://www.botmartz.com/academy/og-image.jpg',
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: ogDescription,
      images: [course.image ? `https://www.botmartz.com/academy${course.image}` : 'https://www.botmartz.com/academy/og-image.jpg'],
    },
  }
}

export default async function CoursePage({ params }: CoursePageProps) {
  const resolvedParams = await params;
  const course = await getCourseById(resolvedParams.id);

  if (!course) {
    notFound()
  }

  const isGenAI = course.id === 'gen-ai-bootcamp'

  // Comprehensive JSON-LD Schemas: Course + EducationalOccupationalCredential + FAQPage + Provider Organization
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: 'Botmartz AI Solutions Private Limited',
      url: 'https://www.botmartz.com/academy',
      logo: 'https://www.botmartz.com/academy/favicon.png',
      sameAs: [
        'https://www.linkedin.com/company/botmartz/',
        'https://www.botmartz.com/academy'
      ]
    },
    instructor: {
      '@type': 'Person',
      name: course.instructor || 'Soham Sharma',
      jobTitle: course.instructorTitle || 'Principal Architect & Algorithmic Mentor',
      url: course.instructorLinkedin || 'https://www.linkedin.com/in/soham-sharma/'
    },
    educationalCredentialAwarded: 'Certificate of Engineering Rigor and Live System Defense',
    timeRequired: course.duration,
    hasCourseInstance: [
      {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: `${course.totalHours}+ guided hours`,
        instructor: course.instructor || 'Soham Sharma',
        startDate: '2026-10-20',
        offers: [
          {
            '@type': 'Offer',
            price: 65000,
            priceCurrency: 'INR',
            category: 'Tuition Fee (India · Batch 1 Capped)',
            availability: 'https://schema.org/InStock',
            validFrom: '2026-10-01',
            url: `https://www.botmartz.com/academy/courses/${course.id}`
          },
          ...(isGenAI ? [{
            '@type': 'Offer',
            price: 1000,
            priceCurrency: 'USD',
            category: 'Tuition Fee (Global / US)',
            availability: 'https://schema.org/InStock',
            validFrom: '2026-10-01',
            url: `https://www.botmartz.com/academy/us`
          }] : [])
        ]
      }
    ]
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: isGenAI ? [
      {
        '@type': 'Question',
        name: 'What is the schedule and guided time commitment for the 3 + 1 Week Masterclass?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The cohort consists of 3 weeks of intensive study followed by a 1-week dedicated capstone defense (+1). Weeks 1 to 3 run daily 2-hour live engineering lectures Monday through Friday (8:00 PM – 10:00 PM IST / 9:30 AM – 11:30 AM EST) alongside daily project lab work. Week 4 (+1) is dedicated entirely to Docker containerization, private VPC deployment, automated Ragas CI/CD regressions, and 1:1 live architectural defense with Soham Sharma.'
        }
      },
      {
        '@type': 'Question',
        name: 'Does the program guarantee a job?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, we do not promise guaranteed jobs. We provide comprehensive job search assistance, LinkedIn profile optimization, personal technical branding, resume reviews, and three live technical mock interview rounds. Success is driven by verified technical skills and project defense.'
        }
      },
      {
        '@type': 'Question',
        name: 'What are the tuition fees and batch sizes?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tuition is ₹65,000 INR in India (with IDFC FIRST Bank 0% No-Cost EMI starting from ₹5,416/mo) and $1,000 USD globally. Admissions are strictly selective and capped to 20 qualified candidates upon passing our 3-stage technical evaluation loop.'
        }
      }
    ] : [
      {
        '@type': 'Question',
        name: `What is the expected weekly time commitment for ${course.title}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Learners should budget approximately 6 to 8 hours each week, covering live sessions, problem-solving labs, and algorithmic drills.`
        }
      },
      {
        '@type': 'Question',
        name: 'What is the cohort size and batch capacity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Each batch is strictly capped at 20 candidates maximum to ensure direct 1:1 code reviews, personalized algorithmic feedback, and live mock interview rounds with Soham Sharma.'
        }
      },
      {
        '@type': 'Question',
        name: 'What career assistance is included?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Students receive technical resume reviews, algorithmic interview mock preparation, and LinkedIn optimization guidance. We provide job search assistance without job guarantees.'
        }
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-xs">Loading course...</div>}>
        <CourseDetailClient course={course} />
      </Suspense>
    </>
  )
}
