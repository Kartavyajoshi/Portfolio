import React from "react";
import Link from "next/link";
import { 
  Shield, 
  Terminal, 
  Cpu, 
  Lock, 
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { skillCategories } from "@/data/skills";

export default function SkillsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs font-mono text-emerald-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>TECHNICAL COMPETENCIES & TOOLCHAINS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100 font-sans">
          Technical Skills
        </h1>
        <p className="text-base text-neutral-300 font-sans leading-relaxed">
          Comprehensive overview of offensive security methodologies, malware analysis procedures, 
          SOC monitoring tools, and OSINT frameworks grounded in hands-on VAPT experience.
        </p>
      </div>

      {/* Skills Categories Grid */}
      <div className="space-y-12">
        {skillCategories.map((cat) => (
          <div key={cat.id} className="space-y-6">
            <div className="border-b border-[#1b2537] pb-3">
              <h2 className="text-2xl font-bold text-neutral-100 font-sans flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span>{cat.title}</span>
              </h2>
              <p className="text-xs text-neutral-400 font-sans mt-1">
                {cat.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-[#0c111e] border border-[#1e2a40] hover:border-[#2d3e5e] p-6 rounded-xl flex flex-col justify-between space-y-4 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-neutral-100 text-base font-sans">
                        {skill.name}
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono shrink-0 font-semibold ${
                        skill.depth === "Core Expertise"
                          ? "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30"
                          : skill.depth === "Applied in Production"
                          ? "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30"
                          : "bg-neutral-900 text-neutral-300 border border-neutral-700"
                      }`}>
                        {skill.depth}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#182337] space-y-2">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                      Technologies & Tools:
                    </div>
                    <div className="flex flex-wrap gap-1 font-mono text-[10px]">
                      {skill.technologiesOrTools.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Skills to Projects Link CTA */}
      <div className="bg-[#0b101c] border border-[#1b263b] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-neutral-100 font-sans">
            Inspect the tools built with these technologies
          </h3>
          <p className="text-xs text-neutral-400 font-sans">
            Explore WinSecure, IntelCore OSINT, Agneyastra, and MalwareScope.
          </p>
        </div>
        <Link
          href="/projects"
          className="px-5 py-2.5 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors font-mono text-xs flex items-center gap-2 shrink-0"
        >
          <span>View Projects</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
