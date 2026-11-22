import React from "react";
import Link from "next/link";
import { Cpu, Shield, Terminal, ArrowRight, CheckCircle2 } from "lucide-react";
import { skillCategories } from "@/data/skills";

export default function SkillsPage() {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-12">
      
      {/* ── 1. HEADER ── */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 twinkle"></span>
          <span>SYSTEMS MATRIX // {skillCategories.length} CORE DOMAINS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          Systems & Technical Capabilities
        </h1>
        <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
          Grounded competencies across web application penetration testing, industrial threat modeling, Windows internals auditing, PE binary inspection, passive intelligence, and secure systems engineering.
        </p>
      </div>

      {/* ── 2. SUBSYSTEMS LIST ── */}
      <div className="space-y-10">
        {skillCategories.map((cat, idx) => (
          <div
            key={cat.id}
            className="viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-6"
          >
            {/* Category Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-500/15 pb-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300 font-mono text-xs font-bold">
                  0{idx + 1}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white font-sans">{cat.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{cat.description}</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 tracking-wider uppercase">
                {cat.skills.length} MODULES OPERATIONAL
              </span>
            </div>

            {/* Skills Sub-Cards */}
            <div className="grid grid-cols-1 gap-4">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="viewport rounded-xl p-4 sm:p-5 space-y-3 bg-white/[0.015] border border-white/5 hover:border-purple-500/25 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-white font-sans">{skill.name}</h3>
                    <span className="text-[11px] font-mono text-purple-300 bg-purple-950/40 border border-purple-800/40 px-2.5 py-0.5 rounded-full">
                      {skill.depth}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {skill.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skill.technologiesOrTools.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── 3. BOTTOM LINK ── */}
      <div className="viewport rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white font-sans">See these capabilities in action?</h3>
          <p className="text-xs text-slate-400">Explore the 6 mission tools developed using this technical stack.</p>
        </div>
        <Link
          href="/projects"
          className="btn-glow px-5 py-2.5 rounded-xl text-xs font-mono flex items-center gap-2 shrink-0"
        >
          <span>Explore Missions</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </div>
  );
}
