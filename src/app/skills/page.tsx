import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function SkillsPage() {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <Reveal>
        <header className="space-y-4 border-b border-white/[0.08] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
            <span>Technical Matrix · {skillCategories.length} Domains</span>
          </div>
          <h1 className="linear-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Skills &amp; Security Toolchain
          </h1>
          <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
            Practical experience across VAPT, OT/ICS assessments, Windows configuration auditing, PE binary inspection, OSINT reconnaissance, and Python/PowerShell automation.
          </p>
        </header>
      </Reveal>

      <div className="space-y-8">
        {skillCategories.map((cat, idx) => (
          <Reveal key={cat.id} delay={idx * 70}>
            <SpotlightCard className="rounded-2xl">
              <div className="px-6 py-5 border-b border-white/[0.08] bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start sm:items-center gap-3.5">
                  <span className="w-7 h-7 rounded-lg bg-white text-[#030612] border border-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-white">{cat.title}</h2>
                    <p className="text-xs text-slate-300 mt-0.5">{cat.description}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-400 shrink-0">
                  {cat.skills.length} Areas
                </span>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {cat.skills.map((skill) => {
                  const isCore = skill.depth === "Core Expertise";
                  return (
                    <div key={skill.name} className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-white">
                          {skill.name}
                        </h3>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs border ${
                            isCore
                              ? "bg-white text-[#030612] border-white font-semibold"
                              : "bg-white/[0.04] border-white/[0.08] text-slate-200 font-medium"
                          }`}
                        >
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
                            className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-[11px] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <SpotlightCard className="rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Projects Built With These Skills</h3>
              <p className="text-xs text-slate-300">
                Explore all 6 original security projects and their GitHub repositories.
              </p>
            </div>
            <Link
              href="/projects"
              className="btn-solid px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 shrink-0"
            >
              <span>Browse Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
