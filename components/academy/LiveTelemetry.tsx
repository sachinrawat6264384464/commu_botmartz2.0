'use client';

import React, { useState, useEffect } from 'react';
import { Flame, X, ShieldCheck } from 'lucide-react';

interface TelemetryEvent {
  role: string;
  location: string;
  program: string;
  timeAgo: string;
}

const RECENT_ENROLLMENTS: TelemetryEvent[] = [
  { role: 'Senior Backend Engineer', location: 'Bengaluru', program: 'Gen AI Bootcamp', timeAgo: '6m ago' },
  { role: 'Python Developer', location: 'Hyderabad', program: 'DSA with Python', timeAgo: '14m ago' },
  { role: 'AI / ML Engineer', location: 'San Francisco, CA', program: 'Gen AI Bootcamp', timeAgo: '28m ago' },
  { role: 'Full Stack Engineer', location: 'Pune', program: 'Gen AI Bootcamp', timeAgo: '42m ago' },
  { role: 'Systems Engineer', location: 'Seattle, WA', program: 'Gen AI Bootcamp', timeAgo: '1h ago' },
  { role: 'Data Engineer', location: 'Delhi NCR', program: 'DSA with Python', timeAgo: '1h ago' }
];

export function LiveSeatPill({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-brand-primary/10 border border-rose-300/60 shadow-xs backdrop-blur-xs ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600" />
      </span>
      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-brand-navy">
        <Flame size={13} className="text-rose-500 shrink-0" />
        <span className="text-rose-600 font-extrabold uppercase tracking-tight">Batch 1:</span>
        <span className="text-slate-900 font-bold">Only 4 of 20 Seats Remaining</span>
      </div>
    </div>
  );
}

export function LiveEnrollmentToast() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Show first toast after 3 seconds
    const initialTimer = setTimeout(() => {
      if (!isDismissed) setIsVisible(true);
    }, 3200);

    // Rotate toast every 11 seconds
    const interval = setInterval(() => {
      if (isDismissed) return;
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % RECENT_ENROLLMENTS.length);
        setIsVisible(true);
      }, 600);
    }, 11000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isDismissed]);

  if (isDismissed) return null;

  const current = RECENT_ENROLLMENTS[currentIndex];

  return (
    <aside 
      aria-label="Verified Application Activity"
      className={`fixed bottom-5 left-5 z-40 max-w-sm transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-6 opacity-0 pointer-events-none scale-95'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-[0_12px_36px_rgba(6,43,73,0.16)] border border-brand-primary/20 flex items-start gap-3 relative group">
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="absolute top-2 right-2 text-slate-400 hover:text-slate-700 p-0.5 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Dismiss toast"
        >
          <X size={12} />
        </button>

        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-navy to-brand-primary flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm">
          <ShieldCheck size={16} className="text-emerald-400" />
        </div>

        <div className="pr-4 space-y-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200/60">
              Verified Application
            </span>
            <span className="text-[10px] text-slate-400 font-mono">· {current.timeAgo}</span>
          </div>

          <p className="text-xs font-bold text-brand-navy leading-tight">
            A {current.role} from <span className="text-brand-primary font-semibold">{current.location}</span> enrolled in
          </p>
          <p className="text-[11px] font-mono font-medium text-slate-600">
            {current.program} · Batch 1
          </p>
        </div>
      </div>
    </aside>
  );
}
