import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Mail, CreditCard, RefreshCw, FileText, CheckCircle2, AlertCircle, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: {
    absolute: 'Admissions & Refund Policy | Botmartz Academy',
  },
  description: 'Transparent admissions policy, structured pre-batch cancellation terms, founder mentorship framework, and consumer-compliant refund guidelines for Botmartz Academy FDE Foundry cohorts.',
  alternates: {
    canonical: 'https://www.botmartz.com/academy/refund-policy',
  },
}

export default function RefundPolicyPage() {
  const lastUpdated = 'November 9, 2026'

  return (
    <div className="min-h-screen bg-white text-[#0F172A] pt-28 pb-20 selection:bg-[#0284C7]/15 selection:text-[#0F172A]">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <Link
            href="/academy"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:underline mb-2"
          >
            <ArrowLeft size={14} />
            <span>Return to Academy Hub</span>
          </Link>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7] block">
            Admissions Governance &amp; Consumer Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#0F172A] tracking-tight">
            Admissions, Cancellation &amp; Refund Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] font-mono">
            Compliant with Consumer Protection Act 2019 &amp; E-Commerce Rules &bull; Effective Date: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          {/* Executive Summary Card */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-[#0284C7] font-bold text-sm">
              <ShieldCheck size={20} />
              <span>Transparent 20-Seat Operational Governance</span>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Botmartz AI Solutions Private Limited operates rigorous, small-cohort engineering foundries capped at a maximum of 20 learners per batch with direct 1:1 architectural defense led by Founder &amp; Principal AI Systems Architect Soham Sharma. We believe in complete transparency, fair consumer practices, and unambiguous financial terms that protect both the learner and the integrity of the cohort.
            </p>
          </div>

          {/* Section 1: Pricing & Payment Transparency */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-lg">
              <CreditCard size={18} className="text-[#0284C7]" />
              <h2>1. Pricing Transparency, Currency &amp; GST Details</h2>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              <p>
                In compliance with the Consumer Protection (E-Commerce) Rules, all program fees are stated clearly with all applicable taxes disclosed prior to checkout:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-[#E2E8F0] text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-100 text-[#0F172A]">
                      <th className="p-3 border border-[#E2E8F0]">Program Offering</th>
                      <th className="p-3 border border-[#E2E8F0]">Tuition / Fee</th>
                      <th className="p-3 border border-[#E2E8F0]">GST Details</th>
                      <th className="p-3 border border-[#E2E8F0]">Financing Options</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-3 border border-[#E2E8F0] font-semibold text-[#0F172A]">Weekend Trial Masterclass (3 Hours)</td>
                      <td className="p-3 border border-[#E2E8F0] font-mono text-[#0284C7] font-bold">₹999 INR / $19 USD</td>
                      <td className="p-3 border border-[#E2E8F0] text-emerald-700 font-medium">Inclusive of 18% GST</td>
                      <td className="p-3 border border-[#E2E8F0]">UPI / Cards / NetBanking (100% credited to full cohort on admission)</td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-[#E2E8F0] font-semibold text-[#0F172A]">FDE Foundry (Early Bird — First 10 Seats)</td>
                      <td className="p-3 border border-[#E2E8F0] font-mono text-[#0284C7] font-bold">₹60,000 INR / $1,000 USD</td>
                      <td className="p-3 border border-[#E2E8F0] text-emerald-700 font-medium">Inclusive of 18% GST</td>
                      <td className="p-3 border border-[#E2E8F0]">0% No-Cost EMI via IDFC FIRST Bank (₹5,000/mo over 12 months)</td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-[#E2E8F0] font-semibold text-[#0F172A]">FDE Foundry (Standard Tuition — Seats 11–20)</td>
                      <td className="p-3 border border-[#E2E8F0] font-mono text-[#0284C7] font-bold">₹65,000 INR / $1,000 USD</td>
                      <td className="p-3 border border-[#E2E8F0] text-emerald-700 font-medium">Inclusive of 18% GST</td>
                      <td className="p-3 border border-[#E2E8F0]">0% No-Cost EMI via IDFC FIRST Bank (₹5,417/mo over 12 months)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#64748B] pt-1">
                All transactions are processed securely via Razorpay Payment Solutions (PCI-DSS Level 1 compliant). A valid GST Tax Invoice with SAC code 999293 (commercial training and coaching services) is automatically issued to your registered email immediately upon payment.
              </p>
            </div>
          </div>

          {/* Section 2: Cancellation & Refund Policy */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-lg">
              <RefreshCw size={18} className="text-[#0284C7]" />
              <h2>2. Candidate Cancellation &amp; Refund Windows</h2>
            </div>
            <div className="space-y-4 text-xs sm:text-sm text-[#475569] leading-relaxed">
              <p>
                In alignment with prevailing Indian consumer protection principles and judicial precedents regarding educational services, our refund terms depend strictly on when withdrawal is communicated relative to batch commencement:
              </p>

              {/* Tier A: Pre-Commencement (7+ days) */}
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <CheckCircle2 size={16} />
                  <span>Withdrawal 7 or More Calendar Days Before Day 1</span>
                </div>
                <p className="text-xs text-emerald-950">
                  If you request cancellation at least 7 days before the cohort kickoff date, you are entitled to:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-emerald-900">
                  <li><strong>Full Refund minus Processing Fee:</strong> Refund of 90% of the tuition paid (10% retained toward payment gateway processing, diagnostic evaluation, and onboarding admin costs); <em>OR</em></li>
                  <li><strong>Free Batch Rollover:</strong> 100% of your paid fee transferred to the immediate next scheduled cohort at zero additional charge.</li>
                </ul>
              </div>

              {/* Tier B: Pre-Commencement (Between 7 days and 48 hours) */}
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <Clock size={16} />
                  <span>Withdrawal Between 7 Days and 48 Hours Before Day 1</span>
                </div>
                <p className="text-xs text-amber-950">
                  If cancellation is requested within 7 days but at least 48 hours before Day 1:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-amber-900">
                  <li><strong>50% Refund:</strong> 50% refund to the original payment source; <em>OR</em></li>
                  <li><strong>Free Batch Rollover:</strong> 100% fee credit transferred to the subsequent cohort.</li>
                </ul>
              </div>

              {/* Tier C: Post-Commencement / Within 48 Hours */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-[#0F172A] font-bold text-sm">
                  <AlertCircle size={16} className="text-slate-600" />
                  <span>Within 48 Hours of Kickoff or Once Cohort Commences</span>
                </div>
                <p className="text-xs text-[#475569]">
                  Because each cohort is strictly capped at 20 candidates, reserving a seat permanently closes admission to other applicants on our waitlist. Once Day 1 commences and access to sovereign code repositories, sandbox environments, and 1:1 architectural review schedules has been activated, <strong>tuition fees are non-refundable</strong>. However, learners facing genuine medical or personal emergencies may request a batch deferral under Section 4.
                </p>
              </div>

              {/* Trial Class Terms */}
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1">
                <div className="text-[#0369A1] font-bold text-xs uppercase tracking-wide">
                  Weekend Trial Masterclasses (₹999)
                </div>
                <p className="text-xs text-sky-950">
                  Weekend trial class fees are non-refundable once the live video conference link and session code repository have been dispatched (typically 2 hours prior to start). 100% of the ₹999 fee is directly credited as a tuition deduction if you are subsequently admitted into the FDE Foundry.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Next Batch Seat Unavailability Protection */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-lg">
              <ShieldCheck size={18} className="text-[#0284C7]" />
              <h2>3. Waitlist &amp; Next Batch Availability Guarantee</h2>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              <p>
                If a candidate exercises their right to transfer to the next scheduled cohort before Day 1, but the subsequent cohort is already fully subscribed (all 20 seats filled), the learner will be provided their choice of:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#0F172A]">
                <li><strong>Option A (Immediate Refund):</strong> A prompt refund of the remaining balance back to the original payment source within 5 to 7 banking days; <em>OR</em></li>
                <li><strong>Option B (Guaranteed Priority Seat):</strong> A confirmed, guaranteed priority reservation in the batch immediately following, locking in their original tuition rate regardless of future fee revisions.</li>
              </ul>
            </div>
          </div>

          {/* Section 4: Cancellation or Postponement by Botmartz */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-lg">
              <FileText size={18} className="text-[#0284C7]" />
              <h2>4. Cancellation or Schedule Revisions by Botmartz</h2>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              <p>
                In the unlikely event that Botmartz cancels a scheduled cohort or postpones the start date by more than 14 calendar days from the announced schedule:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#0F172A]">
                <li>Learners are entitled to a <strong>100% full refund of all tuition fees paid</strong>, processed with zero administrative deductions within 5 to 7 business days; <em>OR</em></li>
                <li>A free, seamless transfer to the rescheduled start date or a future cohort of the learner&apos;s choice.</li>
              </ul>
              <p className="text-xs text-[#64748B]">
                As per Indian consumer e-commerce regulations, Botmartz will never retain learner funds when services cannot be delivered according to the agreed schedule.
              </p>
            </div>
          </div>

          {/* Section 5: Founder Mentorship & Code Defense Framework */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-lg">
              <ShieldCheck size={18} className="text-emerald-600" />
              <h2>5. Founder Mentorship &amp; Quality Accountability</h2>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              <p>
                Our 20-seat restriction exists solely to make deep, individual engineering mentorship possible:
              </p>
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <span className="font-bold text-xs uppercase text-emerald-800 block font-mono">
                  Ongoing 1:1 Architectural Code Defense
                </span>
                <p className="text-xs text-emerald-950 leading-relaxed">
                  Principal Architect Soham Sharma personally reviews your codebase and conducts your 1:1 architectural defense until all 5 enterprise software appliances meet production-grade acceptance criteria. If work or family commitments cause you to fall behind during the 12-week schedule, you are provided ongoing office hours access and code review until your appliances are containerized and defended.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                <strong>Career Mentorship Transparency:</strong> In adherence to CCPA and ASCI guidelines for education providers, Botmartz provides rigorous technical resume reviews, LinkedIn branding guidance, and algorithmic mock interview loops. We do <em>not</em> advertise false job placement guarantees or deceptive claims. Your career progression is the direct result of verifiable engineering competence and defended production code.
              </div>
            </div>
          </div>

          {/* Section 6: How to Submit a Request */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0F172A] font-bold text-lg">
              <Mail size={18} className="text-[#0284C7]" />
              <h2>6. How to Submit a Cancellation or Deferral Request</h2>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              <p>
                All cancellation, refund, or batch transfer requests must be formally submitted in writing from your registered email address to:
              </p>
              <div className="p-4 rounded-xl bg-slate-100 font-mono text-xs sm:text-sm text-[#0F172A] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>Email: <strong>admissions@botmartz.com</strong></span>
                <span className="text-[#64748B] text-xs">Subject: [REFUND / DEFERRAL REQUEST] — Full Name — Cohort Batch</span>
              </div>
              <p className="text-xs text-[#64748B]">
                Requests are acknowledged within 24 business hours. Approved refunds are credited directly to the original bank account, card, or UPI ID used during checkout within 5 to 7 banking days, accompanied by an updated credit note.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}
