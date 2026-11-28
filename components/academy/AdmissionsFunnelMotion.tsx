'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, ArrowRight, UserCheck, Code2, Award, Clock } from 'lucide-react';

export default function AdmissionsFunnelMotion() {
  const stages = [
    {
      step: '01',
      title: 'Technical Diagnostic & Screening',
      timeframe: 'Stage 1 • 48 Hours',
      description: 'Submit your GitHub profile and engineering background. Complete a 20-minute diagnostic testing core Python fundamentals, async concurrency, OOP principles, and data manipulation.',
      tag: 'Filters out non-programmers',
      icon: Code2,
      active: false
    },
    {
      step: '02',
      title: '1:1 Architectural Alignment Review',
      timeframe: 'Stage 2 • 20 Min Live Call',
      description: 'A 20-minute live 1:1 technical discussion directly with Principal AI Architect Soham Sharma to evaluate systems thinking, engineering discipline, and readiness for high-cadence production labs.',
      tag: 'Direct review by Lead Architect',
      icon: UserCheck,
      active: true
    },
    {
      step: '03',
      title: 'Formal Offer & Seat Allocation',
      timeframe: 'Stage 3 • 48h Lock Window',
      description: 'Qualified candidates receive an official Admission Letter with an enrollment token. You have 48 hours to lock your seat via direct payment or IDFC FIRST Bank 0% No-Cost EMI (from ₹5,000/mo).',
      tag: 'Strictly 20 Seats per Batch',
      icon: Award,
      active: false
    }
  ];

  return (
    <div className="relative max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {stages.map((stg, i) => {
          const Icon = stg.icon;
          return (
            <motion.div
              key={stg.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`p-6 sm:p-7 rounded-2xl flex flex-col justify-between space-y-4 transition-all shadow-md ${
                stg.active
                  ? 'bg-white border-2 border-[#0284C7] shadow-xl relative'
                  : 'bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-10 h-10 rounded-xl font-sans font-bold text-sm flex items-center justify-center ${
                      stg.active
                        ? 'bg-[#162774] text-white shadow-sm'
                        : 'bg-[#162774] text-white'
                    }`}
                  >
                    {stg.step}
                  </div>
                  <span
                    className={`text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      stg.active
                        ? 'bg-sky-50 text-sky-800 border border-sky-200'
                        : 'bg-slate-200/70 text-slate-700'
                    }`}
                  >
                    {stg.timeframe}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-base text-[#0F172A]">
                    {stg.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#162774] font-medium">
                    <Icon size={14} />
                    <span>Evaluation Checkpoint</span>
                  </div>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed">
                  {stg.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex items-center gap-1.5 text-[11px] font-sans font-semibold text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{stg.tag}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

