import React from "react";
import Link from "next/link";
import { Briefcase, GraduationCap, ArrowRight, ExternalLink, Cpu, FileText, CheckCircle2 } from "lucide-react";
import { experiences, education } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-12">
      
      {/* ── 1. HEADER ── */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400 twinkle"></span>
          <span>FLIGHT LOG // {experiences.length} OPERATIONAL POSTS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          Flight Log & Deployments
        </h1>
        <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
          Chronological record of offensive security engineering roles, industrial VAPT operations, threat modeling, and advanced master&apos;s level cyber defense studies.
        </p>
      </div>

      {/* ── 2. WORK EXPERIENCE TIMELINE ── */}
      <div className="space-y-8">
        <div className="flex items-center gap-2 border-b border-purple-500/15 pb-3">
          <Briefcase className="w-4 h-4 text-purple-400" />
          <h2 className="text-lg font-bold text-white tracking-tight font-sans uppercase">
            Operational Deployments
          </h2>
        </div>

        <div className="relative border-l-2 border-purple-500/20 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.company} className="relative group">
              {/* Glowing Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-[#030014] border-2 border-purple-400 group-hover:border-cyan-400 group-hover:scale-125 transition-all">
                {exp.current && (
                  <span className="absolute inset-0 rounded-full bg-purple-400 animate-ping opacity-75"></span>
                )}
              </div>

              {/* Viewport Card */}
              <div className="viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-5 group-hover:border-purple-400/40 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-500/10 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-white font-sans">{exp.company}</h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                          ACTIVE ORBIT
                        </span>
                      )}
                    </div>
                    <p className="text-purple-300 font-mono text-sm">{exp.role}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs font-mono text-slate-400 block">{exp.period}</span>
                    <span className="text-[11px] text-slate-500 block">{exp.location}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                    Key Deliverables & Responsibilities
                  </span>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0"></span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Used */}
                <div className="pt-2 border-t border-purple-500/10">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                    Tools & Standards Applied
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skillsUsed.map((s) => (
                      <span key={s} className="space-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3. ACADEMIC AERONAUTICS (EDUCATION) ── */}
      <div className="space-y-6 pt-6">
        <div className="flex items-center gap-2 border-b border-purple-500/15 pb-3">
          <GraduationCap className="w-4 h-4 text-cyan-400" />
          <h2 className="text-lg font-bold text-white tracking-tight font-sans uppercase">
            Flight Academy & Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="viewport rounded-2xl p-6 sm:p-7 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-purple-300">{edu.period}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/50 border border-cyan-800/50 text-cyan-300 font-mono text-xs font-semibold">
                    {edu.scoreLabel}: {edu.score}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white font-sans">{edu.degree}</h3>
                <p className="text-slate-400 text-xs sm:text-sm">{edu.institution}</p>
              </div>

              <div className="pt-3 border-t border-purple-500/10 text-xs text-slate-500 font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                <span>Verified Academic Record</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 4. RESUME CALLOUT ── */}
      <div className="viewport rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white font-sans">Need the comprehensive personnel dossier?</h3>
          <p className="text-xs text-slate-400">View or print the verified ATS-optimized resume directly.</p>
        </div>
        <Link
          href="/resume"
          className="btn-glow px-5 py-2.5 rounded-xl text-xs font-mono flex items-center gap-2 shrink-0"
        >
          <FileText className="w-4 h-4" />
          <span>Open Personnel File</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </div>
  );
}
