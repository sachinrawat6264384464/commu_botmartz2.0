'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  ShieldCheck,
  Linkedin,
  GitBranch,
  Terminal,
  Code2,
  Award,
  Cpu
} from 'lucide-react'
import { clarityEvent, clarityTag } from '@/lib/clarity'
import LeadForm from '@/components/academy/LeadForm'
import FAQAccordion from '@/components/academy/FAQAccordion'
import ValueComparison from '@/components/academy/ValueComparison'
import AppliancesShowcase from '@/components/academy/AppliancesShowcase'
import { Course } from '@/types/academy'

interface CourseDetailClientProps {
  course: Course
  initialRegion?: 'india' | 'us'
}

export default function CourseDetailClient({ course, initialRegion = 'india' }: CourseDetailClientProps) {
  const isEnrolling = course.enrollmentStatus === 'enrolling'
  const isWaitlist = course.enrollmentStatus === 'waitlist'
  const isGenAI = course.id === 'forward-deployed-engineer' || course.id === 'gen-ai-bootcamp'

  const [region, setRegion] = useState<'india' | 'us'>(initialRegion)
  const [activeTab, setActiveTab] = useState<'curriculum' | 'projects' | 'outcomes' | 'prerequisites'>('curriculum')
  const [openSectionId, setOpenSectionId] = useState<string | null>(course.sections[0]?.id || null)

  const activeCurrency = region === 'us' ? '$' : '₹'
  const activePrice = region === 'us'
    ? (course.usdPrice || 1000)
    : (course.totalPrice || 65000)

  useEffect(() => {
    clarityTag('course_id', course.id)
    clarityTag('course_title', course.title)
    clarityTag('user_region', region)
    clarityEvent('course_page_view', course.id)

    if (typeof window !== 'undefined' && (window as any).gtag) {
      try {
        ;(window as any).gtag('event', 'view_item', {
          items: [{
            item_id: course.id,
            item_name: course.title,
            item_category: course.category,
            price: activePrice,
            currency: region === 'us' ? 'USD' : 'INR'
          }],
          content_type: 'course',
        })
      } catch (e) {}
    }
  }, [course.id, course.title, course.category, activePrice, region])

  const toggleSection = (id: string) => {
    setOpenSectionId(openSectionId === id ? null : id)
  }

  // Course specific FAQs
  const courseFaqs = isGenAI ? [
    {
      id: 'f1',
      question: 'What is the schedule and timezone format of the March 2027 Foundry?',
      answer: 'The program is a 12-week comprehensive online weekend residency designed specifically for working software professionals. Live interactive lectures run every Saturday and Sunday from 07:30 PM to 10:30 PM IST (02:00 PM – 05:00 PM London/GMT | 09:00 AM – 12:00 PM New York/EST). This Global Golden Hour slot allows engineers from India, Europe, and North America to collaborate seamlessly without taking leave from their current jobs.'
    },
    {
      id: 'f2',
      question: 'What are the tuition fees, Early Bird discount, and 0% No-Cost EMI options?',
      answer: 'Standard tuition is ₹65,000 INR all-inclusive for India, and $1,000 USD for international candidates. We offer an Early Bird Tuition of ₹60,000 INR strictly for the first 10 confirmed seats. In India, candidates can avail 0% Interest No-Cost EMI through our official banking partners (IDFC FIRST Bank & Propelld) starting at just ₹5,000/month across a 12-month tenure with 100% paperless digital approval. 6-month and 3-month split options are also supported.'
    },
    {
      id: 'f3',
      question: 'Can I attend a live workshop before committing to the full 12-week foundry?',
      answer: 'Yes! We host weekly 3-hour live weekend workshops (Saturday or Sunday, 09:00 PM – 12:00 AM IST / 11:30 AM – 02:30 PM EST) priced at ₹999 INR / $19 USD (inclusive of 18% GST). You code live with Founder Soham Sharma, build a complete grounded RAG or LangGraph state machine slice, and test our pedagogy firsthand. Your full ₹999 workshop fee is credited directly toward your March 2027 cohort tuition upon admission.'
    },
    {
      id: 'f4',
      question: 'What is your cancellation and refund policy, and how do you guarantee quality?',
      answer: 'We provide clear, fair cancellation options prior to batch kickoff: If you withdraw 7 or more days before Day 1, you receive a 90% refund (10% retained for payment gateway and administrative costs) or a free batch rollover. Between 7 days and 48 hours before Day 1, you receive a 50% refund or free rollover. Within 48 hours of kickoff or once the cohort commences, tuition is non-refundable because each batch is strictly capped at 20 seats and cannot be backfilled. In exchange, Founder Soham Sharma works with you 1:1 during office hours and live labs until all 5 of your enterprise software appliances meet production acceptance criteria.'
    },
    {
      id: 'f5',
      question: 'How is Botmartz structured compared to large-scale edtech courses and academic programs?',
      answer: 'Unlike large-scale mass courses that rely on pre-recorded lectures and automated grading, Botmartz is an intimate, 20-seat production engineering foundry. Instruction and 1:1 architectural defense are conducted directly by Founder Soham Sharma, guiding you to engineer the 6-layer Enterprise Knowledge Intelligence Platform (Docling, Neo4j GraphRAG, pgvector hybrid search, LangGraph state machines, DeBERTa evidence assurance, and Prometheus/Grafana observability).'
    },
    {
      id: 'f6',
      question: 'What are the technical prerequisites? Can freshers or beginners enroll?',
      answer: 'This is an intermediate-to-advanced engineering residency. Prerequisites include Python 3.10+ proficiency (asyncio concurrency, OOP classes, Pydantic data schemas), basic relational SQL querying, and familiarity with Git and Docker. We do NOT teach basic coding syntax or web dev 101. Final-year CS students with solid Python fundamentals and working developers looking to become Forward Deployed AI Engineers are ideal fits.'
    }
  ] : [
    {
      id: 'f1',
      question: `What is the expected weekly time commitment for ${course.title}?`,
      answer: `Learners should budget approximately 6 to 8 hours each week. This includes live interactive sessions, guided coding labs, and weekly problem-solving sets with flexible practice pacing.`
    },
    {
      id: 'f2',
      question: 'What career and interview assistance is provided?',
      answer: 'Includes algorithmic mock interviews, technical resume review, and LinkedIn positioning assistance to showcase your problem-solving patterns. Please note this is structured skill mentorship and interview readiness assistance, not a job placement guarantee.'
    },
    {
      id: 'f3',
      question: 'What if I have to miss a live session?',
      answer: 'Every live session is recorded in full high-definition and uploaded to your student portal within 2 hours alongside documented code notebooks, solution walkthroughs, and assignment links. You retain lifetime access.'
    },
    {
      id: 'f4',
      question: 'How do doubts and code reviews work?',
      answer: 'Beyond the live lecture blocks, we conduct dedicated office hours and provide async community review rooms where instructors and peers give line-by-line feedback on your implementations.'
    },
    {
      id: 'f5',
      question: isEnrolling ? 'What is the enrollment fee and payment method?' : 'How does the waitlist work?',
      answer: isEnrolling
        ? `The total tuition is ₹${course.totalPrice?.toLocaleString('en-IN') || '1,999'} all-inclusive. Enrollment is confirmed via secure Razorpay checkout.`
        : 'Joining the waitlist reserves your priority access and locks in early-registration privileges when the next cohort launch schedule is finalized.'
    }
  ]

  return (
    <div className="bg-[#F8FCFE] min-h-screen text-brand-body selection:bg-brand-primary selection:text-white">
      
      {/* Course Hero Header */}
      <section className="bg-white border-b border-brand-border py-14 sm:py-20 relative overflow-hidden">
        {/* Subtle dot matrix and radial ambient light */}
        <div className="absolute inset-0 tech-dot-grid opacity-60 pointer-events-none" />
        <div className="absolute -top-24 right-0 w-[500px] h-[500px] bg-gradient-to-b from-brand-lightBlue/70 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-6">
            
            {/* Badges + Region Switcher Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-brand-lightBlue text-brand-primary border border-brand-border">
                  {course.category}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-brand-border text-brand-navy">
                  Level: {course.level}
                </span>
                {isEnrolling && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>
                      {region === 'india' 
                        ? `Early Bird: ₹60,000 · 0% EMI ₹5,000/mo` 
                        : `Global: $1,000 USD`}
                    </span>
                  </span>
                )}
              </div>

              {/* Seamless Currency & Region Switcher */}
              {isGenAI && (
                <div className="inline-flex items-center p-1 rounded-xl bg-brand-bgUltra border border-brand-border shadow-xs">
                  <button
                    type="button"
                    onClick={() => setRegion('india')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      region === 'india'
                        ? 'bg-white text-brand-navy shadow-xs border border-brand-border'
                        : 'text-brand-muted hover:text-brand-navy'
                    }`}
                  >
                    India (Early Bird ₹60k)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegion('us')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      region === 'us'
                        ? 'bg-white text-brand-navy shadow-xs border border-brand-border'
                        : 'text-brand-muted hover:text-brand-navy'
                    }`}
                  >
                    Global / US ($1,000)
                  </button>
                </div>
              )}
            </div>

            {/* Course Title */}
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-brand-navy tracking-tight leading-[1.06]">
              {course.title}
            </h2>

            {/* Editorial Headline */}
            {course.headline && (
              <p className="text-lg sm:text-2xl font-bold royal-gradient-text">
                &ldquo;{course.headline}&rdquo;
              </p>
            )}

            {/* Visual Course Hero Banner */}
            {course.image && (
              <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-3xl overflow-hidden border-2 border-brand-border shadow-lg my-3">
                <img
                  src={course.image}
                  alt={course.title}
                  width={1200}
                  height={630}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-white">
                  <div className="bg-brand-navy/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 text-xs font-mono font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{isGenAI ? 'Batch 1 · Strictly 20 Seats Maximum' : 'Batch 1 · Strictly 20 Seats Maximum'}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-cyan bg-brand-navy/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20">
                    Live Video Sessions + 1:1 Reviews
                  </span>
                </div>
              </div>
            )}

            {/* Description */}
            <p className="text-base sm:text-lg text-brand-body leading-relaxed max-w-3xl font-normal">
              {course.description}
            </p>

            {/* Career Assistance & LinkedIn Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50/80 to-white border border-blue-200/80 shadow-xs flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0077b5]/10 text-[#0077b5] flex items-center justify-center shrink-0">
                  <Linkedin size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-navy">
                    LinkedIn Postings &amp; Profile Optimization
                  </h4>
                  <p className="text-xs text-brand-body mt-1 leading-relaxed">
                    Personal branding masterclass: craft viral technical breakdowns, publish verified GitHub benchmark deliverables, and get discovered by tech founders and hiring managers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-white border border-emerald-200/80 shadow-xs flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-600/10 text-emerald-700 flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-navy">
                    Dedicated Job Search Assistance
                  </h4>
                  <p className="text-xs text-brand-body mt-1 leading-relaxed">
                    End-to-end guidance: resume teardowns, personalized portfolio reviews, interview role-playing, and referral outreach playbooks.
                  </p>
                </div>
              </div>
            </div>

            {/* Clear Legal & Value Disclaimer */}
            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/70 text-[11px] text-amber-900 flex items-start gap-2.5">
              <span className="font-bold uppercase tracking-wider bg-amber-200/80 px-2 py-0.5 rounded text-[10px] shrink-0">
                Transparent Policy
              </span>
              <p className="leading-relaxed">
                <strong>Career Assistance Notice:</strong> We provide rigorous, hands-on job search assistance, LinkedIn profile positioning, and mock technical loops. This is authentic skills mentorship — <em>we do not offer a guaranteed job or placement gimmick</em>. Your success depends on your dedication to building and mastering the material.
              </p>
            </div>

            {/* Metadata Pills */}
            <div className="pt-2 flex flex-wrap gap-3.5 text-xs font-semibold text-brand-navy">
              <div className="flex items-center gap-1.5 bg-brand-bgUltra border border-brand-border px-3.5 py-2 rounded-xl shadow-xs">
                <Clock size={16} className="text-brand-primary" />
                <span>Duration: {course.duration} ({course.totalHours}+ guided hours)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-brand-bgUltra border border-brand-border px-3.5 py-2 rounded-xl shadow-xs">
                <Users size={16} className="text-brand-primary" />
                <span>Cohort Limit: Strictly 20 Candidates / Batch</span>
              </div>
              <div className="flex items-center gap-1.5 bg-brand-bgUltra border border-brand-border px-3.5 py-2 rounded-xl shadow-xs">
                <ShieldCheck size={16} className="text-brand-primary" />
                <span>Format: Live Concept Sessions + Flexible Weekend Practice Labs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Details & Enrollment */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-10">
              
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl border border-brand-border shadow-sm">
                {[
                  { key: 'curriculum', label: 'Curriculum & Schedule' },
                  { key: 'projects', label: 'Projects You Will Build' },
                  { key: 'outcomes', label: 'Learning Outcomes' },
                  { key: 'prerequisites', label: 'Prerequisites' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all text-center ${
                      activeTab === tab.key
                        ? 'bg-brand-primary text-white shadow-sm'
                        : 'text-brand-body hover:text-brand-navy hover:bg-brand-bgUltra'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content: Curriculum */}
              {activeTab === 'curriculum' && (
                <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                    <h3 className="font-display font-extrabold text-xl text-brand-navy">
                      Syllabus Breakdown
                    </h3>
                    <span className="text-xs text-brand-muted font-mono">
                      {course.sections.length} Comprehensive Modules
                    </span>
                  </div>

                  <div className="space-y-3 pt-2">
                    {course.sections.map((section, idx) => {
                      const sectionKey = section.id || `section-${idx}`;
                      const isOpen = openSectionId === sectionKey;
                      return (
                        <div
                          key={sectionKey}
                          className="rounded-2xl border border-brand-border overflow-hidden bg-brand-bgUltra/50"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSection(sectionKey)}
                            className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-white transition-colors"
                          >
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-mono font-bold text-brand-primary uppercase">
                                  Section {idx + 1}
                                </span>
                                <span className="text-[10px] text-brand-muted font-mono">· {section.duration}</span>
                              </div>
                              <h4 className="font-display font-bold text-sm sm:text-base text-brand-navy">
                                {section.title}
                              </h4>
                            </div>
                            <div className="w-7 h-7 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0">
                              {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </div>
                          </button>

                          {isOpen && (
                            <div className="p-4 sm:p-5 pt-0 bg-white border-t border-brand-border/60 text-xs sm:text-sm text-brand-body space-y-3">
                              <p className="text-brand-body leading-relaxed pt-3">
                                {section.description}
                              </p>
                              <div>
                                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-muted block mb-2">
                                  Topics &amp; Hands-on Drills:
                                </span>
                                <div className="space-y-1.5">
                                  {(section.lectures || section.topics || []).map((lec, lIdx) => (
                                    <div key={lIdx} className="flex items-start gap-2 text-xs text-brand-navy font-medium">
                                      <CheckCircle2 size={14} className="text-brand-primary shrink-0 mt-0.5" />
                                      <span>{lec}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Code Deliverable & Architecture Snapshot */}
                              {(section.deliverableRepo || section.codeArtifact) && (
                                <div className="pt-3 border-t border-brand-border/70 space-y-3">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand-navy">
                                      <GitBranch size={14} className="text-brand-primary" />
                                      <span>Delivered Engineering Artifact:</span>
                                    </div>
                                    {section.architectureBadge && (
                                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-brand-lightBlue text-brand-primary border border-brand-primary/20">
                                        {section.architectureBadge}
                                      </span>
                                    )}
                                  </div>

                                  {section.deliverableRepo && (
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 text-white text-xs font-mono">
                                      <div className="flex items-center gap-2 truncate">
                                        <Code2 size={14} className="text-brand-cyan shrink-0" />
                                        <span className="text-slate-300 truncate">{section.deliverableRepo}</span>
                                      </div>
                                      <span className="text-[10px] text-emerald-400 font-bold uppercase shrink-0">
                                        Production Verified
                                      </span>
                                    </div>
                                  )}

                                  {section.codeArtifact && (
                                    <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-white font-mono text-xs overflow-x-auto">
                                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
                                        <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                                          <Terminal size={12} className="text-brand-cyan" /> {section.codeArtifact.filename}
                                        </span>
                                        <span className="text-emerald-400">Live Code Artifact</span>
                                      </div>
                                      <pre className="text-slate-300 text-[11px] leading-relaxed">
                                        <code>{section.codeArtifact.code}</code>
                                      </pre>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Tab Content: Projects */}
              {activeTab === 'projects' && (
                <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-6">
                  {isGenAI ? (
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h3 className="font-display font-extrabold text-xl text-brand-navy">
                          Five Enterprise Software Appliances
                        </h3>
                        <p className="text-xs text-brand-body">
                          Every candidate ships five audited, containerized software appliances adhering to strict enterprise acceptance criteria. Explore the live interactive architecture and code specs below:
                        </p>
                      </div>
                      <AppliancesShowcase />
                    </div>
                  ) : (
                    <>
                      <h3 className="font-display font-extrabold text-xl text-brand-navy">
                        Deliverables &amp; Deployed Projects
                      </h3>
                      <div className="space-y-6">
                        {(course.projects && course.projects.length > 0) ? (
                          course.projects.map((proj, pIdx) => (
                            <div key={pIdx} className="p-6 rounded-2xl bg-brand-bgUltra border border-brand-border space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="font-display font-bold text-base text-brand-navy">
                                  {proj.title}
                                </h4>
                                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white border border-brand-border text-brand-primary">
                                  Project {pIdx + 1}
                                </span>
                              </div>
                              <p className="text-xs text-brand-body leading-relaxed">
                                {proj.description}
                              </p>
                              <div className="p-3 rounded-xl bg-white border border-brand-border text-xs">
                                <span className="text-[10px] font-mono font-bold uppercase text-brand-muted block mb-0.5">
                                  Verified Outcome:
                                </span>
                                <span className="font-semibold text-brand-navy">{proj.outcome}</span>
                              </div>
                              <div className="flex flex-wrap gap-2 pt-1">
                                {(proj.technologies || proj.techStack || []).map(t => (
                                  <span key={t} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white border border-brand-border text-brand-navy">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-brand-body">
                            Comprehensive hands-on projects are integrated into each module of this curriculum.
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Tab Content: Outcomes */}
              {activeTab === 'outcomes' && (
                <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-4">
                  <h3 className="font-display font-extrabold text-xl text-brand-navy">
                    What You Will Master
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {course.whatYouWillLearn.map((outcome, oIdx) => (
                      <div key={oIdx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-brand-bgUltra border border-brand-border/70 text-xs">
                        <CheckCircle2 size={16} className="text-brand-primary shrink-0 mt-0.5" />
                        <span className="font-medium text-brand-navy">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab Content: Prerequisites */}
              {activeTab === 'prerequisites' && (
                <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-4">
                  <h3 className="font-display font-extrabold text-xl text-brand-navy">
                    Prerequisites &amp; Technical Requirements
                  </h3>
                  <div className="space-y-3 pt-2">
                    {course.requirements.map((req, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2.5 p-4 rounded-xl bg-brand-bgUltra border border-brand-border text-xs">
                        <CheckCircle2 size={16} className="text-brand-primary shrink-0 mt-0.5" />
                        <span className="font-medium text-brand-navy leading-relaxed">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Instructor Card with Verifiable Credentials */}
              <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-display font-bold uppercase tracking-wider text-brand-primary">
                    Your Lead Mentor &amp; Principal Architect
                  </span>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Direct 1:1 Reviews · No Junior TAs
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                  <img
                    src={course.instructorImage || '/soham-sharma.png'}
                    alt={course.instructor}
                    width={112}
                    height={112}
                    loading="lazy"
                    className="w-28 h-28 object-cover rounded-2xl border-2 border-brand-border shadow-md shrink-0"
                  />
                  <div className="space-y-3 flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-display font-bold text-xl text-brand-navy">
                          {course.instructor}
                        </h4>
                        <p className="text-xs text-brand-primary font-bold">
                          {course.instructorTitle || 'Founder & Principal AI Systems Architect'}
                        </p>
                      </div>
                      {course.instructorLinkedin && (
                        <a
                          href={course.instructorLinkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#0077b5] hover:bg-[#005f93] px-3.5 py-1.5 rounded-xl transition-all shadow-xs self-center sm:self-auto"
                        >
                          <Linkedin size={13} />
                          <span>LinkedIn Profile</span>
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-brand-body leading-relaxed">
                      {course.instructorBio}
                    </p>

                    {/* Verifiable Credentials Pill Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                      <div className="p-2 rounded-xl bg-brand-bgUltra border border-brand-border flex items-center gap-2">
                        <Award size={14} className="text-amber-600 shrink-0" />
                        <span className="font-mono text-brand-navy font-semibold truncate">
                          LangChain Academy (k3bti8ic2x)
                        </span>
                      </div>
                      <div className="p-2 rounded-xl bg-brand-bgUltra border border-brand-border flex items-center gap-2">
                        <ShieldCheck size={14} className="text-brand-primary shrink-0" />
                        <span className="font-mono text-brand-navy font-semibold truncate">
                          Defence AI Systems Trainer
                        </span>
                      </div>
                      <div className="p-2 rounded-xl bg-brand-bgUltra border border-brand-border flex items-center gap-2">
                        <Cpu size={14} className="text-brand-primary shrink-0" />
                        <span className="font-mono text-brand-navy font-semibold truncate">
                          B.Sc. AME + PGDAST Statistics
                        </span>
                      </div>
                      <div className="p-2 rounded-xl bg-brand-bgUltra border border-brand-border flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                        <span className="font-mono text-brand-navy font-semibold truncate">
                          2,500+ Engineers Mentored
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 italic">
                      &ldquo;I do not outsource your code reviews to junior teaching assistants. In this cohort, you defend your production appliances, latency budgets, and agent state machines directly with me line by line.&rdquo;
                    </div>
                  </div>
                </div>
              </div>

              {/* Transparent Market Comparison */}
              <ValueComparison courseId={course.id} />

              {/* FAQ Section */}
              <div className="bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-sm space-y-6">
                <h3 className="font-display font-extrabold text-xl text-brand-navy">
                  Frequently Asked Questions
                </h3>
                <FAQAccordion items={courseFaqs} />
              </div>

            </div>

            {/* Right Sticky Enrollment Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              
              {/* Enrollment Container */}
              <div id="enroll" className="bg-white rounded-3xl border-2 border-brand-primary/30 p-6 sm:p-8 shadow-xl">
                <div className="pb-4 mb-4 border-b border-brand-border">
                  <span className="text-xs font-display font-bold uppercase tracking-wider text-brand-primary block mb-1">
                    {isEnrolling ? 'Join Active Cohort' : isWaitlist ? 'Priority Waitlist' : 'Program Registration'}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-brand-navy">
                    {isEnrolling ? 'Apply for Cohort' : 'Reserve Your Place'}
                  </h3>
                  
                  {isEnrolling && (
                    <div className="mt-3 p-3.5 rounded-xl bg-brand-lightBlue/70 border border-brand-primary/20 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[11px] text-brand-muted font-bold block uppercase">
                            Tuition Fee ({region === 'us' ? 'Global / US' : 'India · Batch 1 Capped'})
                          </span>
                          <span className="font-display font-extrabold text-2xl text-brand-navy">
                            {activeCurrency}{activePrice.toLocaleString('en-US')}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                          Strictly 20 Seats / Batch
                        </span>
                      </div>

                      {region === 'india' && (
                        <div className="pt-2 border-t border-brand-border/60 flex items-center justify-between text-[11px]">
                          <div className="flex items-center gap-1.5">
                            <img
                              src="/idfc-first-bank.svg"
                              alt="IDFC FIRST Bank"
                              width={80}
                              height={14}
                              loading="lazy"
                              className="h-3.5 w-auto rounded"
                            />
                            <span className="font-semibold text-amber-950">IDFC 0% No-Cost EMI</span>
                          </div>
                          <span className="font-mono font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                            from ₹5,416/mo
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {isWaitlist && (
                    <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
                      This specialized program is currently accepting applications via waitlist. No fees are collected until registration opens.
                    </div>
                  )}
                </div>

                {/* Form */}
                <LeadForm 
                  courseId={course.id} 
                  courseName={course.title}
                  region={region}
                  currency={region === 'us' ? 'USD' : 'INR'}
                  amount={activePrice}
                />

                <div className="mt-4 pt-4 border-t border-brand-border/60 flex items-center justify-center gap-2 text-[11px] text-brand-muted text-center">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>Secure Razorpay Checkout · Verified Admissions</span>
                </div>
              </div>

              {/* Related Programs Card */}
              <div className="bg-white rounded-2xl border border-brand-border p-5 shadow-sm space-y-3">
                <span className="text-xs font-display font-bold uppercase tracking-wider text-brand-muted block">
                  Enterprise Solutions
                </span>
                <a
                  href="https://www.botmartz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs font-bold text-brand-primary hover:underline"
                >
                  <span>Explore Botmartz Enterprise Production AI Deployments</span>
                  <ArrowRight size={14} />
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  )
}
