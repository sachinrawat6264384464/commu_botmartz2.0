'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, CheckCircle, Loader2, ShieldAlert } from 'lucide-react';
import { clarityEvent, clarityIdentify, clarityTag } from '@/lib/clarity';

interface LeadFormProps {
  courseId: string;
  courseName: string;
  region?: 'india' | 'global' | 'us';
  currency?: 'INR' | 'USD';
  amount?: number;
}

function LeadFormInner({
  courseId,
  courseName,
  region = 'india',
  currency = 'INR',
  amount,
}: LeadFormProps) {
  const searchParams = useSearchParams();
  const sourceParam = searchParams.get('utm_source') || searchParams.get('source') || 'academy_direct';

  const [step, setStep] = useState<1 | 2>(1);
  const [partialLeadId, setPartialLeadId] = useState<string | null>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');

  const [pythonBase, setPythonBase] = useState<'yes' | 'no'>('yes');
  const [statisticsBase, setStatisticsBase] = useState<'yes' | 'no'>('yes');
  const [codingExperience, setCodingExperience] = useState('');
  const [professionStatus, setProfessionStatus] = useState<'student' | 'professional' | 'entrepreneur' | 'other'>('student');
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('');
  const [city, setCity] = useState('');
  const [gradYear, setGradYear] = useState('');
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [otherDetails, setOtherDetails] = useState('');
  const [consent, setConsent] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleStep1Continue = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !email.includes('@') || phone.trim().length < 7) {
      setError('Please enter valid First Name, Last Name, Email, and Phone Number.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/academy/leads/partial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          courseId,
          courseName,
          source: sourceParam,
        }),
      });
      const data = await res.json();
      if (data.leadId) setPartialLeadId(data.leadId);
      clarityIdentify(email.trim().toLowerCase(), undefined, undefined, `${firstName} ${lastName}`);
      clarityTag('academy_course', courseId);
      clarityEvent('academy_step1_complete');
      setStep(2);
    } catch {
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!consent) {
      setError('Please agree to the terms and privacy policy to continue.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/academy/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: partialLeadId,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          github: github.trim(),
          linkedin: linkedin.trim(),
          courseId,
          courseName,
          source: sourceParam,
          region,
          currency,
          amount,
          pythonBase,
          statisticsBase,
          codingExperience: codingExperience.trim(),
          professionStatus,
          college: college.trim(),
          branch: branch.trim(),
          city: city.trim(),
          gradYear: gradYear.trim(),
          company: company.trim(),
          position: position.trim(),
          otherDetails: otherDetails.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Failed to submit application. Please try again.');
      } else {
        clarityEvent('academy_application_submitted');
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while submitting.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
        <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
        <h3 className="text-lg font-extrabold text-slate-900">Application Received!</h3>
        <p className="text-sm text-slate-700">
          Thank you, <strong>{firstName}</strong>. Your application for <strong>{courseName}</strong> has been saved and our admissions team will reach out to <strong>{email}</strong> shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 pb-2 border-b border-slate-100">
        <span>Step {step} of 2</span>
        <span className="text-[#162774]">{courseName}</span>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
          <AlertCircle size={15} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleStep1Continue} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">First Name *</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Rahul"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Last Name *</label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9876543210"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white font-extrabold text-sm cursor-pointer transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            <span>Continue to Background Details &rarr;</span>
          </button>
        </form>
      ) : (
        <form onSubmit={handleFinalSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Current Status</label>
              <select
                value={professionStatus}
                onChange={(e) => setProfessionStatus(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
              >
                <option value="student">Student / Final Year</option>
                <option value="professional">Working Professional</option>
                <option value="entrepreneur">Founder / Entrepreneur</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Indore / Bengaluru"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
              />
            </div>
          </div>

          {professionStatus === 'student' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="College / University"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
              />
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="Branch (CS / IT)"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
              />
              <input
                type="text"
                value={gradYear}
                onChange={(e) => setGradYear(e.target.value)}
                placeholder="Grad Year (2026)"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company Name"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
              />
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="Current Role"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="block font-bold text-slate-700 mb-1">Python Basics?</span>
              <div className="flex gap-3">
                <label className="flex items-center gap-1 cursor-pointer">
                  <input type="radio" checked={pythonBase === 'yes'} onChange={() => setPythonBase('yes')} /> Yes
                </label>
                <label className="flex items-center gap-1 cursor-pointer">
                  <input type="radio" checked={pythonBase === 'no'} onChange={() => setPythonBase('no')} /> No
                </label>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="block font-bold text-slate-700 mb-1">Stats / Math Basics?</span>
              <div className="flex gap-3">
                <label className="flex items-center gap-1 cursor-pointer">
                  <input type="radio" checked={statisticsBase === 'yes'} onChange={() => setStatisticsBase('yes')} /> Yes
                </label>
                <label className="flex items-center gap-1 cursor-pointer">
                  <input type="radio" checked={statisticsBase === 'no'} onChange={() => setStatisticsBase('no')} /> No
                </label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="GitHub URL (Optional)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
            />
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="LinkedIn URL (Optional)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
            />
          </div>

          <div>
            <textarea
              rows={2}
              value={otherDetails || codingExperience}
              onChange={(e) => {
                setOtherDetails(e.target.value);
                setCodingExperience(e.target.value);
              }}
              placeholder="Tell us about your coding experience or goals (Optional)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
            />
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              I agree to Botmartz Academy contacting me regarding cohort admissions and accept the{' '}
              <Link href="/refund-policy" className="text-[#162774] underline font-bold">
                Refund Policy
              </Link>.
            </span>
          </label>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
            >
              &larr; Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white font-extrabold text-sm cursor-pointer transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ShieldAlert size={15} />}
              <span>Submit Application</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function LeadForm(props: LeadFormProps) {
  return (
    <Suspense fallback={<div className="p-6 text-center text-xs text-slate-500">Loading form...</div>}>
      <LeadFormInner {...props} />
    </Suspense>
  );
}
