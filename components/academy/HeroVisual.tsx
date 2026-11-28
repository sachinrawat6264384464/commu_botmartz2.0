'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Network,
  ShieldCheck,
  Sparkles,
  Activity,
  Terminal,
  Zap,
  Lock
} from 'lucide-react';

export default function HeroVisual() {
  const [activePillar, setActivePillar] = useState<number>(0);

  const pillars = [
    {
      title: 'Docling AST Parser',
      metric: '99.8% Table Cell Fidelity',
      sub: 'Multimodal coordinate bounding boxes',
      icon: Cpu,
      color: 'text-sky-400',
    },
    {
      title: 'Neo4j GraphRAG',
      metric: '3-Hop Cypher Traversal in 42ms',
      sub: 'Entity-relationship triples',
      icon: Database,
      color: 'text-emerald-400',
    },
    {
      title: 'LangGraph State DAG',
      metric: 'PostgreSQL WAL Checkpoint',
      sub: 'Deterministic cyclical loops + HITL',
      icon: Network,
      color: 'text-purple-400',
    },
    {
      title: 'Air-Gapped Private VPC',
      metric: '0.00 KB Internet Egress',
      sub: 'Docker multi-stage + Prometheus traces',
      icon: ShieldCheck,
      color: 'text-amber-400',
    },
  ];

  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      {/* Ambient background glow with floating animation */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-12 -right-12 w-80 h-80 bg-[#0284C7]/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Architectural Dark Glass HUD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative rounded-2xl bg-[#090D16] border border-slate-800 p-6 sm:p-7 shadow-2xl text-white space-y-5 overflow-hidden"
      >
        {/* Subtle top accent gradient line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-500 via-emerald-400 to-sky-500" />

        {/* Telemetry Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
              March 2027 Founding Batch
            </span>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono font-bold"
          >
            <Sparkles size={12} className="text-emerald-400" />
            <span>Strictly 20 Seats</span>
          </motion.div>
        </div>

        {/* Master Flagship Showcase */}
        <motion.div whileHover={{ y: -2, transition: { duration: 0.2 } }}>
          <Link
            href="/academy/fde"
            className="block p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/60 transition-all shadow-lg group relative overflow-hidden"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-sky-500 text-slate-950 uppercase tracking-wider">
                  Flagship Foundry
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  100% Python Core
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">
                  12-Week Residency
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  UI Templates + Docker
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold font-mono text-white group-hover:text-sky-300 transition-colors">
                    Forward Deployed AI Engineer (FDE)
                  </h3>
                  <ArrowRight size={18} className="text-sky-400 group-hover:translate-x-1.5 transition-transform" />
                </div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                  Architect and deploy five production appliances: Docling AST layout parsing, Neo4j GraphRAG, hybrid retrieval with ColBERTv2, deterministic LangGraph multi-agent loops, and air-gapped private VPC packaging.
                </p>
              </div>

              {/* Interactive 4 Pillars Strip */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono">
                {pillars.map((p, idx) => {
                  const Icon = p.icon;
                  const isHovered = activePillar === idx;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setActivePillar(idx)}
                      className={`flex items-center gap-1.5 p-2 rounded-lg border transition-all cursor-pointer ${
                        isHovered
                          ? 'bg-slate-800/90 border-sky-500/60 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400'
                      }`}
                    >
                      <Icon size={13} className={`${p.color} shrink-0`} />
                      <span className="truncate">{p.title}</span>
                    </div>
                  );
                })}
              </div>

              {/* Live Pillar Inspector Callout */}
              <div className="p-2.5 rounded-lg bg-[#05070B] border border-slate-800/90 text-xs font-mono flex items-center justify-between">
                <div className="truncate">
                  <span className="text-slate-500 block text-[10px] uppercase">Telemetry Metric:</span>
                  <span className="text-emerald-400 font-bold truncate block">{pillars[activePillar].metric}</span>
                </div>
                <div className="text-right text-[10px] text-slate-500 shrink-0">
                  {pillars[activePillar].sub}
                </div>
              </div>

              {/* Schedule & Pricing Bar */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-xs font-mono">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-slate-500 uppercase block">Residency Schedule</span>
                  <span className="font-bold text-slate-200">Sat &amp; Sun &bull; 07:30 PM – 10:30 PM IST</span>
                </div>
                <div className="text-right space-y-0.5">
                  <span className="text-[10px] text-slate-500 uppercase block">Early Bird Tuition</span>
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span className="text-xs line-through text-slate-500">₹65,000</span>
                    <span className="text-sm font-bold text-sky-400">₹60,000 / $1,000 USD</span>
                  </div>
                </div>
              </div>

              {/* IDFC FIRST Bank 0% EMI */}
              <div className="p-2.5 rounded-lg bg-slate-950 border border-amber-500/30 flex items-center justify-between text-xs font-mono shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="font-semibold text-amber-200">0% No-Cost EMI</span>
                </div>
                <span className="font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  ₹5,000/mo (12 Mos)
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Mentorship & Guarantee Strip */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
            <span>Direct 1:1 code defense with <strong className="text-white">Soham Sharma</strong></span>
          </div>
          <Link
            href="/academy/fde"
            className="text-sky-400 hover:text-sky-300 font-bold text-xs flex items-center gap-1 group"
          >
            <span>Curriculum Specs</span>
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
