import React from "react";
import Link from "next/link";
import { 
  Briefcase, 
  GraduationCap, 
  Terminal, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  ExternalLink 
} from "lucide-react";
import { experiences, education } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400">
          <Briefcase className="w-3.5 h-3.5" />
          <span>PROFESSIONAL TIMELINE & ACADEMIC BACKGROUND</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100 font-sans">
          Experience & Education
        </h1>
        <p className="text-base text-neutral-300 font-sans leading-relaxed">
          Hands-on penetration testing and vulnerability assessment in industrial and enterprise environments, 
          combined with master&apos;s level cybersecurity research at the National Forensic Sciences University.
        </p>
      </div>

      {/* Experience Section */}
      <div className="space-y-8">
        <div className="border-b border-[#1c273c] pb-3 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-neutral-100 font-sans flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span>Work Experience & Internships</span>
          </h2>
          <span className="text-xs font-mono text-neutral-400">
            {experiences.length} Positions Documented
          </span>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#1f2c42] before:hidden sm:before:block">
          {experiences.map((exp, idx) => (
            <div 
              key={exp.company}
              className="relative sm:pl-10 space-y-4"
            >
              {/* Bullet node for timeline */}
              <div className="hidden sm:flex absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-[#080b12] border-2 border-cyan-400 items-center justify-center -translate-x-1/2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
              </div>

              <div className="bg-[#0c111e] border border-[#1e2a40] hover:border-cyan-500/40 rounded-xl p-6 sm:p-7 space-y-4 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#182337] pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-100 font-sans">
                      {exp.role}
                    </h3>
                    <div className="font-mono text-sm text-cyan-400 font-semibold mt-0.5">
                      {exp.company} <span className="text-neutral-500 font-normal">• {exp.location}</span>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-neutral-400">
                    <span className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-700 text-neutral-300">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
                    Key Accomplishments & Impact:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                    Skills Applied:
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {exp.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded bg-[#070b13] text-neutral-300 border border-neutral-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="space-y-6 pt-4 border-t border-[#1c273c]">
        <div className="border-b border-[#1c273c] pb-3 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-neutral-100 font-sans flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span>Academic Background</span>
          </h2>
          <span className="text-xs font-mono text-neutral-400">
            NFSU & GTU
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.degree}
              className="bg-[#0c111e] border border-[#1e2a40] p-6 rounded-xl space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-lg bg-emerald-950/70 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-neutral-100 font-sans">
                  {edu.degree}
                </h3>
                <p className="text-xs font-mono text-neutral-400">
                  {edu.institution}
                </p>
              </div>

              <div className="pt-3 border-t border-[#182337] flex items-center justify-between font-mono text-xs">
                <span className="text-neutral-400">{edu.period}</span>
                <span className="px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 font-semibold">
                  {edu.scoreLabel}: {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
