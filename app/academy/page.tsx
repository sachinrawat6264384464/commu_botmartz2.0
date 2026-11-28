import React, { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getFeaturedCourses } from '@/data/academy-courses';
import HeroVisual from '@/components/academy/HeroVisual';
import AppliancesShowcase from '@/components/academy/AppliancesShowcase';
import PathwayCardsMotion from '@/components/academy/PathwayCardsMotion';
import AdmissionsFunnelMotion from '@/components/academy/AdmissionsFunnelMotion';
import FAQAccordion from '@/components/academy/FAQAccordion';
import LeadForm from '@/components/academy/LeadForm';
import ValueComparison from '@/components/academy/ValueComparison';
import TestimonialsSection from '@/components/academy/TestimonialsSection';
import CareerTransitionMatrix from '@/components/academy/CareerTransitionMatrix';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Cpu, 
  Database, 
  Network, 
  ShieldCheck, 
  FileText, 
  Layers, 
  Building2, 
  Users2, 
  Code2, 
  Calendar,
  Check,
  ExternalLink
} from 'lucide-react';

import { Metadata } from 'next';

export const revalidate = 30;

export const metadata: Metadata = {
  title: {
    absolute: 'AI Engineering Academy 2027 | Botmartz Foundries',
  },
  description: 'Join the 2027 AI Engineering Academy: live weekend Foundries on RAG, deterministic LangGraph, and MCP. Strictly 20 seats.',
  keywords: [
    'forward deployed engineer',
    'forward deployed ai engineer course',
    'fde bootcamp',
    'enterprise ai engineering',
    'soham sharma',
    'botmartz academy',
    'langgraph multi agent workflows',
    'hybrid rag reciprocal rank fusion',
    'cross encoder neural reranking',
    'model context protocol mcp',
    'vllm low latency inference',
    'private vpc ai deployment'
  ],
  alternates: {
    canonical: 'https://www.botmartz.com/academy',
  },
  openGraph: {
    title: 'Forward Deployed AI Engineer (FDE) Foundry | Botmartz Academy',
    description: 'Stop building toy LLM wrappers. Master low-latency serving, hybrid RAG, deterministic LangGraph multi-agent systems, and private air-gapped VPC deployments. Strictly 20 seats.',
    url: 'https://www.botmartz.com/academy',
    siteName: 'Botmartz Academy',
    images: [
      {
        url: '/courses/fde-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Botmartz Academy - Forward Deployed AI Engineer (FDE) Foundry',
      },
    ],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forward Deployed AI Engineer (FDE) Foundry | Botmartz Academy',
    description: 'Live interactive engineering cohort capped at 20 learners. 100% verified GitHub enterprise appliances, direct 1:1 code defense with Soham Sharma & career referrals.',
    images: ['/courses/fde-hero.jpg'],
  },
};

export default async function AcademyHubPage() {
  const courses = await getFeaturedCourses();
  const fdeCourse = courses[0];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Botmartz Academy',
    legalName: 'Botmartz AI Solutions Private Limited',
    url: 'https://www.botmartz.com/academy',
    logo: 'https://www.botmartz.com/Logo-removebg-preview.png',
    image: 'https://www.botmartz.com/courses/fde-hero.jpg',
    description: 'Premier live cohort technical education institution specializing in Forward Deployed AI Engineering, Systems Architecture, and Enterprise Production AI.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
      addressRegion: 'Delhi NCR',
      addressLocality: 'Delhi',
    },
    founder: {
      '@type': 'Person',
      name: 'Soham Sharma',
      jobTitle: 'Principal AI Architect & Research Engineer',
      sameAs: 'https://www.linkedin.com/in/soham-sharma/',
    },
  };

  const courseListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: {
          '@type': 'Course',
          name: 'Forward Deployed AI Engineer (FDE) Foundry',
          description: 'Master the complete Forward Deployed AI Engineer stack: PyTorch low-latency inference, hybrid RAG with RRF & Cross-Encoders, LangGraph multi-agent loops, MCP enterprise servers, and private VPC deployment.',
          provider: {
            '@type': 'EducationalOrganization',
            name: 'Botmartz Academy',
            url: 'https://www.botmartz.com/academy',
          },
          instructor: {
            '@type': 'Person',
            name: 'Soham Sharma',
            jobTitle: 'Principal AI Architect',
            url: 'https://www.linkedin.com/in/soham-sharma/',
          },
          hasCourseInstance: [
            {
              '@type': 'CourseInstance',
              courseMode: 'online',
              courseWorkload: '12 Weeks: Weekend Golden Hours (Sat & Sun 09:00 PM – 12:00 AM IST) + 1:1 capstone defense',
              startDate: '2027-03-06',
              offers: [
                {
                  '@type': 'Offer',
                  price: 60000,
                  priceCurrency: 'INR',
                  category: 'Early Bird Tuition (Founding Cohort · 20 Seats)',
                  availability: 'https://schema.org/InStock',
                  url: 'https://www.botmartz.com/academy/fde',
                },
                {
                  '@type': 'Offer',
                  price: 65000,
                  priceCurrency: 'INR',
                  category: 'Standard Tuition (India)',
                  availability: 'https://schema.org/InStock',
                  url: 'https://www.botmartz.com/academy/fde',
                },
                {
                  '@type': 'Offer',
                  price: 1000,
                  priceCurrency: 'USD',
                  category: 'Global / US Tuition',
                  availability: 'https://schema.org/InStock',
                  url: 'https://www.botmartz.com/academy/fde',
                },
              ],
            },
          ],
        },
      },
    ],
  };

  const faqs = [
    {
      id: '1',
      question: 'What is a Forward Deployed AI Engineer (FDE) and why are top companies racing to hire them?',
      answer: 'Popularized by Palantir, OpenAI, Anthropic, and enterprise GCCs, a Forward Deployed Engineer is an elite hybrid engineer who bridges frontier foundation models with high-consequence enterprise infrastructure. Instead of just prompt engineering or writing simple wrappers, an FDE architects layout-aware document ingestion, Neo4j GraphRAG, hybrid retrieval with ColBERTv2, deterministic LangGraph multi-agent state machines, and private VPC software appliances with strict zero-hallucination guarantees.'
    },
    {
      id: '2',
      question: 'What is the tuition fee, Early Bird discount & 0% EMI financing for the March 2027 Foundry?',
      answer: 'Standard tuition is ₹65,000 INR in India ($1,000 USD internationally) inclusive of 18% GST for the 12-week residency. We offer an Early Bird Tuition of ₹60,000 INR (inclusive of 18% GST) strictly for the first 10 confirmed seats. Through our official banking partners (IDFC FIRST Bank & Propelld), candidates can avail 0% Interest No-Cost EMI starting at just ₹5,000/month across a 12-month tenure with paperless digital approval.'
    },
    {
      id: '3',
      question: 'Can I test drive the curriculum in a live workshop before applying for the cohort?',
      answer: 'Yes! We host weekly 3-hour live weekend masterclasses (Saturday or Sunday, 09:00 PM – 12:00 AM IST) priced at ₹999 INR / $19 USD (inclusive of 18% GST). You code live with Founder Soham Sharma, build a complete grounded RAG or LangGraph state machine slice, and test our pedagogy firsthand. Your full ₹999 workshop fee is credited directly toward your March 2027 cohort tuition upon admission.'
    },
    {
      id: '4',
      question: 'What is the admissions evaluation process? Can anyone simply pay and join?',
      answer: 'No. To ensure world-class cohort caliber, every applicant undergoes a strict 3-stage evaluation: (1) Technical Diagnostic assessing Python concurrency, OOP, and systems intuition, (2) 1:1 Live Architectural Alignment Review (20 mins) directly with Principal Architect Soham Sharma, and (3) Formal Admission Offer. Only 20 qualified candidates receive an admission offer per batch.'
    },
    {
      id: '5',
      question: 'What is the cancellation and refund policy?',
      answer: 'We provide fair, structured cancellation options prior to batch kickoff: If you withdraw 7 or more days before Day 1, you receive a 90% refund (10% retained for payment gateway and admin costs) or a free rollover to the next batch. Between 7 days and 48 hours before Day 1, you receive a 50% refund or free rollover. Within 48 hours of kickoff or once the cohort commences, tuition is non-refundable because each batch is strictly capped at 20 seats and cannot be backfilled. In the rare event of cancellation or postponement by Botmartz, learners receive an immediate full refund.'
    },
    {
      id: '6',
      question: 'What tangible portfolio deliverables will I graduate with?',
      answer: 'You build and deploy five production-grade GitHub appliances: (1) Enterprise Omnichannel Customer Service & Support Triage Engine, (2) Healthcare & Insurance Claims Policy Auditor, (3) Enterprise Internal Knowledge Base & Legal Document Search, (4) FinTech Bank Statement Extractor with Math Reconciliation, and (5) Production Cloud Packaging with Prometheus/Grafana Telemetry.'
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.botmartz.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Academy',
        item: 'https://www.botmartz.com/academy',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-[#0284C7]/15 selection:text-[#0F172A]">

      {/* ═══════════════════════════════════════════
          CHAPTER 1: HERO SECTION
      ═══════════════════════════════════════════ */}
      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E2E8F0] overflow-hidden bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>March 2027 Founding Online Cohort &bull; Strictly 20 Seats &bull; ₹60k Early Bird</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-xs font-mono font-semibold">
                  AI Engineering Academy &bull; 100% Python
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-mono font-semibold">
                  Docker Deployment &bull; UI Templates
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#0F172A] tracking-tight leading-[1.1]">
                AI Engineering Academy 2027.<br />
                <span className="text-[#0284C7]">Forward Deployed AI Engineering.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Join India&apos;s premier <strong>AI Engineering Academy</strong>. Stop building toy wrappers. Master deterministic multi-agent state machines, Neo4j GraphRAG, and air-gapped private VPC software appliances in <strong>100% Python</strong>. Live online weekend residency strictly capped at 20 engineers.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  href="/academy/fde#apply"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-sm hover:shadow transition-all"
                >
                  <span>Apply for March 2027 Cohort</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/academy/workshops"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0F172A] border border-[#E2E8F0] font-bold text-sm px-6 py-3.5 rounded-xl shadow-xs transition-all"
                >
                  <span>Attend Weekly ₹999 Masterclass &rarr;</span>
                </Link>
              </div>

              {/* Trust Signals */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs font-semibold text-[#0F172A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Strictly 20 Engineers / Batch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>5 Verified Production Appliances</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Direct Mentorship by Soham Sharma</span>
                </div>
              </div>
            </div>

            {/* Right Architectural Card */}
            <div className="lg:col-span-5">
              <HeroVisual />
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 2: SOCIAL PROOF STRIP & COHORT ACTION GALLERY
      ═══════════════════════════════════════════ */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] text-center pb-8 border-b border-[#E2E8F0]">
            <div>
              <div className="font-bold text-3xl text-[#0F172A]">1,400+</div>
              <div className="text-[11px] font-mono font-bold text-[#64748B] mt-1 uppercase tracking-wider">
                Engineers Mentored
              </div>
            </div>

            <div className="pt-3 md:pt-0">
              <div className="font-bold text-3xl text-[#0F172A]">Strictly 20</div>
              <div className="text-[11px] font-mono font-bold text-[#64748B] mt-1 uppercase tracking-wider">
                Max Engineers / Batch
              </div>
            </div>

            <div className="pt-3 md:pt-0">
              <div className="font-bold text-3xl text-[#0F172A]">100% Live</div>
              <div className="text-[11px] font-mono font-bold text-[#64748B] mt-1 uppercase tracking-wider">
                Weekend Golden Hours
              </div>
            </div>

            <div className="pt-3 md:pt-0">
              <div className="font-bold text-3xl text-[#0F172A]">1:1 Defense</div>
              <div className="text-[11px] font-mono font-bold text-[#64748B] mt-1 uppercase tracking-wider">
                Direct Code Review
              </div>
            </div>
          </div>

          {/* 4-Image Live Action Gallery Strip */}
          <div className="pt-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7] flex items-center gap-1.5">
                <Sparkles size={13} />
                <span>Foundry in Action: Live Architecture Sprints &amp; Code Defense</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">100% Live Engineering Lab</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#CBD5E1] shadow-sm group">
                <Image
                  src="/courses/fde-hero.jpg"
                  alt="Foundry Live Systems Sprint"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-2 right-2 text-[10px] font-mono text-white truncate drop-shadow">
                  Live Systems Sprint
                </span>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#CBD5E1] shadow-sm group">
                <Image
                  src="/gallery/gallery-2.jpg"
                  alt="Multi-Agent Systems Build Lab"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-2 right-2 text-[10px] font-mono text-white truncate drop-shadow">
                  LangGraph Multi-Agent Lab
                </span>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#CBD5E1] shadow-sm group">
                <Image
                  src="/gallery/gallery-4.jpg"
                  alt="Hybrid RAG & Vector Index Optimization"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-2 right-2 text-[10px] font-mono text-white truncate drop-shadow">
                  Hybrid RAG &amp; Vector Indexing
                </span>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#CBD5E1] shadow-sm group">
                <Image
                  src="/gallery/gallery-7.jpg"
                  alt="1:1 Code Defense & Architecture Review"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-2 right-2 text-[10px] font-mono text-white truncate drop-shadow">
                  1:1 Live Code Defense
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 3: OFFICIAL BANKING PARTNER (IDFC FIRST BANK)
      ═══════════════════════════════════════════ */}
      <section className="bg-white border-b border-[#E2E8F0] py-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-[#F8FAFC] p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-sm">
            <div className="flex items-center gap-5">
              <div className="bg-[#982229] p-3 rounded-xl shrink-0 shadow-xs">
                <img
                  src="/idfc-first-bank.svg"
                  alt="IDFC FIRST Bank Official Financing Partner"
                  width={140}
                  height={28}
                  loading="lazy"
                  className="h-7 w-auto"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#982229] bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                    Official Banking Partner
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    0% Interest No-Cost EMI
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[#0F172A]">
                  Learn Now, Pay Later with IDFC FIRST Bank
                </h3>
                <p className="text-xs text-[#475569] max-w-xl">
                  100% paperless digital approval in under 10 minutes. Zero down payment, zero hidden processing charges.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 text-xs font-mono">
              <div className="px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-center shadow-xs">
                <span className="block text-[10px] text-emerald-700 font-bold">12 MONTHS (EARLY BIRD)</span>
                <span className="font-bold text-[#0F172A] text-sm">₹5,000/mo</span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-center shadow-xs">
                <span className="block text-[10px] text-[#64748B] font-bold">6 MONTHS</span>
                <span className="font-bold text-[#0F172A] text-sm">₹10,000/mo</span>
              </div>
              <a
                href="/academy/fde#apply"
                className="px-5 py-3 rounded-xl bg-[#982229] hover:bg-[#7e1c22] text-white font-bold text-xs shadow-xs transition-colors whitespace-nowrap"
              >
                Check EMI Eligibility &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 3.5: THE GREAT AI CAREER MIGRATION MATRIX
      ═══════════════════════════════════════════ */}
      <CareerTransitionMatrix />

      {/* ═══════════════════════════════════════════
          CHAPTER 4: THE THREE PATHWAYS (HUB OVERVIEW)
      ═══════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>02 / SELECT YOUR ENGAGEMENT PATHWAY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Three Proven Routes to Production AI Mastery
            </h2>
            <p className="text-base text-[#475569]">
              Whether you are an individual engineer preparing for FDE roles, a developer test-driving our pedagogy, or an enterprise scaling internal engineering teams.
            </p>
          </div>

          <PathwayCardsMotion />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 5: THE 5 PRODUCTION APPLIANCES YOU BUILD
      ═══════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>03 / PORTFOLIO DELIVERABLES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Five Enterprise Software Appliances. Zero Toy Prototypes.
            </h2>
            <p className="text-base text-[#475569]">
              You will not build chat with PDF widgets or generic summarizers. Every candidate ships five audited, containerized software appliances adhering to strict enterprise acceptance criteria.
            </p>
          </div>

          {/* Interactive Framer Motion Appliance Showcase */}
          <AppliancesShowcase />

          <div className="text-center mt-10">
            <Link
              href="/academy/fde#curriculum"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:underline"
            >
              <span>View 12-Week Syllabus Breakdown &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 6: INDUSTRY PARADIGM SHIFT (WHY FDES?)
      ═══════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>04 / THE INDUSTRY DEMAND</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Why Elite Tech Companies Are Racing to Hire FDEs
            </h2>
            <p className="text-base text-[#475569]">
              Prompt engineering is dead. Fortune 500 enterprises and frontier labs do not hire toy builders—they hire <strong>Forward Deployed Engineers</strong> who embed directly into mission-critical infrastructure to architect, harden, and deploy production AI appliances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Palantir */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0284C7] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-[#0F172A] tracking-wider">PALANTIR</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Role Creator
                </span>
              </div>
              <p className="text-xs font-bold text-[#0284C7]">Forward Deployed Software Engineer (FDSE)</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Pioneered the forward-deployed paradigm. Engineers deploy into defense, healthcare, and finance client networks to integrate enterprise data ontologies and real-time AI workflows.
              </p>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono">
                <span className="text-[#64748B]">Compensation:</span>
                <span className="font-bold text-[#0F172A]">$170k – $240k / ₹45L – ₹90L</span>
              </div>
            </div>

            {/* OpenAI */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0284C7] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-[#0F172A] tracking-wider">OPENAI</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
                  Frontier Lab
                </span>
              </div>
              <p className="text-xs font-bold text-[#0284C7]">Forward Deployed AI Engineer</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Works directly with OpenAI&apos;s largest enterprise and sovereign customers to design custom fine-tuned model pipelines, low-latency API infrastructure, and secure retrieval systems.
              </p>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono">
                <span className="text-[#64748B]">Compensation:</span>
                <span className="font-bold text-[#0F172A]">$220k – $320k + Equity</span>
              </div>
            </div>

            {/* Anthropic */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0284C7] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-[#0F172A] tracking-wider">ANTHROPIC</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200">
                  Claude Enterprise
                </span>
              </div>
              <p className="text-xs font-bold text-[#0284C7]">Forward Deployed Systems Engineer</p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Architects high-consequence Claude integrations, custom Model Context Protocol (MCP) servers, and air-gapped deployments for enterprise legal and technical teams.
              </p>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono">
                <span className="text-[#64748B]">Compensation:</span>
                <span className="font-bold text-[#0F172A]">$190k – $280k + Equity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 7: ADMISSIONS EVALUATION PROCESS
      ═══════════════════════════════════════════ */}
      <section id="admissions" className="py-14 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>05 / RIGOROUS EVALUATION GATES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              The 3-Stage Candidate Screening Funnel
            </h2>
            <p className="text-base text-[#475569]">
              We do not accept everyone who applies. Every cohort is capped to strictly 20 qualified software engineers who clear our evaluation loop.
            </p>
          </div>

          <AdmissionsFunnelMotion />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 8: INSTRUCTOR SPOTLIGHT
      ═══════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 max-w-4xl mx-auto shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
              
              <div className="sm:col-span-4 flex justify-center">
                <div className="relative">
                  <img
                    src="/soham-sharma.png"
                    alt="Soham Sharma - Principal AI Architect & Instructor"
                    width={192}
                    height={192}
                    loading="lazy"
                    className="w-44 h-44 sm:w-48 sm:h-48 object-cover rounded-2xl border border-[#E2E8F0] shadow-sm"
                  />
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white text-[10px] font-mono font-semibold px-3 py-0.5 rounded-full shadow whitespace-nowrap">
                    Lead Mentor &amp; Architect
                  </div>
                </div>
              </div>

              <div className="sm:col-span-8 space-y-3 text-center sm:text-left">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7] block">
                  Direct Principal Mentorship
                </span>
                <h3 className="font-bold text-2xl text-[#0F172A]">
                  Led by Soham Sharma
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Founder &amp; Principal AI Systems Architect at <strong>Botmartz AI Solutions Private Limited</strong> (DIN: 11710782) and AI Architect at IntelliPaaS Inc (US) with 11+ years of systems engineering experience. Author &amp; lead instructor for sovereign Defence AI training initiatives and high-security enterprise systems. Dual-certified by <strong>LangChain Academy</strong> (Credential IDs: <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono text-[11px]">k3bti8ic2x</code> &bull; <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono text-[11px]">mbpwcljvcz</code>), with an academic foundation in Aircraft Maintenance Engineering and Applied Statistics (PGDAST, IGNOU).
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono font-medium text-[#0F172A]">
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">LangChain Academy Certified</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">Defence AI Systems Trainer</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">B.Sc. AME + PGDAST Statistics</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">0 Junior TAs · 1:1 Code Defense</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-4 items-center">
                  <a
                    href="https://www.linkedin.com/in/soham-sharma/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] hover:text-[#0284C7] transition-colors"
                  >
                    <span>View LinkedIn Profile &rarr;</span>
                  </a>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] hover:underline"
                  >
                    <span>About Botmartz &rarr;</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 9: VERIFIED TESTIMONIALS
      ═══════════════════════════════════════════ */}
      <TestimonialsSection />

      {/* ═══════════════════════════════════════════
          CHAPTER 10: CLEAR VALUE COMPARISON
      ═══════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>06 / HONEST VALUE BENCHMARKING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              High-Touch Mentorship. Honest Pricing.
            </h2>
            <p className="text-sm text-[#475569]">
              How Botmartz compares against inflated mass-market courses and passive video platforms.
            </p>
          </div>
          <ValueComparison courseId="forward-deployed-engineer" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 11: FREQUENTLY ASKED QUESTIONS
      ═══════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>07 / FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Clarity &amp; Transparency
            </h2>
          </div>

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CHAPTER 12: APPLICATION & LEAD FORM
      ═══════════════════════════════════════════ */}
      <section id="enroll" className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
            <div className="font-mono text-xs font-semibold tracking-wider text-[#0284C7] uppercase flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>08 / ADMISSIONS DESK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Apply for Evaluation or Attend Masterclass
            </h2>
            <p className="text-sm text-[#475569]">
              March 2027 Founding Online Cohort &bull; Strictly capped at 20 engineers. 1:1 review directly with Soham Sharma.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 shadow-sm">
            <Suspense fallback={<div className="text-center py-10 font-mono text-xs text-[#64748B]">Loading admissions form...</div>}>
              <LeadForm 
                courseId="forward-deployed-engineer" 
                courseName="Forward Deployed AI Engineer (FDE) Foundry" 
              />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Structured SEO, AEO & GEO JSON-LD Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

    </div>
  );
}
