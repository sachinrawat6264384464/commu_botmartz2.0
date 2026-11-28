'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Zap, Building2, Terminal } from 'lucide-react';

export default function PathwayCardsMotion() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {/* ─────────────────────────────────────────────────────────────
          Pathway 1: Flagship FDE Foundry (Highlighted)
      ───────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6, transition: { duration: 0.25 } }}
        className="relative bg-white rounded-2xl border-2 border-[#0F172A] p-7 flex flex-col justify-between shadow-xl overflow-hidden group"
      >
        {/* Glowing top border indicator */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sky-500 via-[#0284C7] to-indigo-600" />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-[#0F172A] text-white uppercase tracking-wider">
              Solitary Flagship
            </span>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Strictly 20 Seats</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
              Forward Deployed AI Engineer (FDE) Foundry
            </h3>
            <p className="text-xs text-[#0284C7] font-mono font-bold mt-1">
              March 2027 Founding Online Cohort
            </p>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            12-week comprehensive engineering residency. Architect 5 production appliances, master the 6-layer Enterprise Knowledge Platform, and defend code 1:1 with Soham Sharma.
          </p>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Residency Schedule:</span>
              <span className="font-semibold text-[#0F172A]">Sat &amp; Sun &bull; 9 PM – 12 AM IST</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Early Bird Tuition:</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[11px] line-through text-slate-400">₹65,000</span>
                <span className="font-bold text-[#0284C7]">₹60,000 / $1,000 USD</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">IDFC 0% Financing:</span>
              <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                ₹5,000/mo (No-Cost EMI)
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <Link
            href="/academy/fde"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold py-3.5 rounded-xl transition-all shadow-md group-hover:shadow-lg"
          >
            <span>Explore FDE Foundry &amp; Apply</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          Pathway 2: Weekly Masterclasses
      ───────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6, transition: { duration: 0.25 } }}
        className="bg-white rounded-2xl border border-[#CBD5E1] hover:border-[#0284C7] p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-sky-50 text-[#0284C7] border border-sky-200 uppercase tracking-wider">
              Weekly Test Drive
            </span>
            <span className="text-xs font-mono font-bold text-[#0284C7]">
              Every Weekend
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
              Weekly Live Weekend Masterclasses
            </h3>
            <p className="text-xs text-[#0284C7] font-mono font-bold mt-1">
              ₹999 INR / $19 USD (100% Tuition Credit)
            </p>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            3-hour live tactical coding labs on Saturdays or Sundays (09:00 PM – 12:00 AM IST). Build a complete production RAG or LangGraph state machine slice and experience our pedagogy firsthand.
          </p>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Live Lab Format:</span>
              <span className="font-semibold text-[#0F172A]">3 Hours Interactive Coding</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Tactical Rigor:</span>
              <span className="font-semibold text-[#0F172A]">100% Code-First, Zero Slides</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Foundry Guarantee:</span>
              <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                100% Fee Credited to Cohort
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <Link
            href="/academy/workshops"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] text-xs font-bold py-3.5 rounded-xl transition-all shadow-xs group-hover:border-[#0284C7]"
          >
            <span>Register for ₹999 Session</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-[#0284C7]" />
          </Link>
        </div>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          Pathway 3: Corporate Training & HTD
      ───────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6, transition: { duration: 0.25 } }}
        className="bg-white rounded-2xl border border-[#CBD5E1] hover:border-purple-400 p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all group"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-purple-50 text-purple-900 border border-purple-200 uppercase tracking-wider">
              Enterprise GCCs
            </span>
            <span className="text-xs font-mono font-bold text-purple-800">
              Bespoke Cohorts
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-purple-700 transition-colors">
              Corporate Training &amp; Hire-Train-Deploy
            </h3>
            <p className="text-xs text-purple-900 font-mono font-bold mt-1">
              In-House Teams &amp; Scaleup Pods
            </p>
          </div>

          <p className="text-xs text-[#475569] leading-relaxed">
            Transform traditional software engineers into Forward Deployed AI Engineers. We upskill your internal backend teams or recruit, vet, and train dedicated AI pods deployed into your private VPC.
          </p>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Deployment:</span>
              <span className="font-semibold text-[#0F172A]">In-House or Air-Gapped Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Target Pod Size:</span>
              <span className="font-semibold text-[#0F172A]">10 to 25 Engineers</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Investment:</span>
              <span className="font-bold text-[#0F172A]">₹6L – ₹8L INR per Cohort</span>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <Link
            href="/academy/corporate-training"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] text-xs font-bold py-3.5 rounded-xl transition-all shadow-xs group-hover:border-purple-400"
          >
            <span>Inquire for Corporate Pod</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-purple-600" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

