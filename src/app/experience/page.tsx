import React from "react";
import Link from "next/link";
import { Briefcase, GraduationCap, Terminal, ExternalLink, ArrowRight } from "lucide-react";
import { experiences, education } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* Header */}
      <div className="border border-neutral-800 bg-black p-4 space-y-2">
        <div className="text-neutral-500 text-[11px] flex items-center justify-between border-b border-neutral-900 pb-2">
          <span>AUDIT_LOG: /var/log/deployments.log</span>
          <span className="text-emerald-400">STATUS: VERIFIED_RECORDS ({experiences.length} POSTS)</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          EXPERIENCE & OPERATIONAL DEPLOYMENTS
        </h1>
        <p className="text-neutral-400 text-xs max-w-3xl leading-relaxed">
          Chronological record of offensive security internships, vulnerability assessments, 
          SOC operations, and master&apos;s level cyber defense training.
        </p>
      </div>

      {/* Work Deployments Table / Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
          <span className="text-white font-bold text-xs flex items-center gap-2">
            <span className="text-emerald-400">#</span>
            <span>INDUSTRY INTERNSHIPS & SECURITY ROLES</span>
          </span>
          <span className="text-neutral-500 text-[11px]">[{experiences.length} VERIFIED ENTRIES]</span>
        </div>

        <div className="border border-neutral-800 bg-black divide-y divide-neutral-900">
          {experiences.map((exp) => (
            <div key={exp.company} className="p-4 hover:bg-neutral-950/60 transition-colors space-y-3">
              {/* Row Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900 pb-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">[{exp.period}]</span>
                  <span className="text-white font-bold text-sm">{exp.company}</span>
                  <span className="text-neutral-600">|</span>
                  <span className="text-neutral-300">{exp.role}</span>
                </div>
                <div className="text-neutral-500">
                  LOCATION: {exp.location}
                </div>
              </div>

              {/* Highlights List */}
              <div className="space-y-1.5 text-xs">
                <div className="text-neutral-500 text-[11px] font-bold">OPERATIONAL DELIVERABLES:</div>
                <ul className="space-y-1 text-neutral-300 pl-3 border-l border-neutral-800">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 shrink-0 font-bold">&gt;</span>
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Flags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                <span className="text-neutral-600 font-bold">TOOLS & TECH:</span>
                {exp.skillsUsed.map((s) => (
                  <span
                    key={s}
                    className="px-1.5 py-0.2 bg-neutral-900 border border-neutral-800 text-neutral-400 text-[10px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Qualifications (/etc/academic_records) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
          <span className="text-white font-bold text-xs flex items-center gap-2">
            <span className="text-cyan-400">#</span>
            <span>ACADEMIC FOUNDATION & DEGREES</span>
          </span>
          <span className="text-neutral-500 text-[11px]">[NFSU & GTU]</span>
        </div>

        <div className="border border-neutral-800 bg-black divide-y divide-neutral-900">
          {education.map((edu) => (
            <div key={edu.institution} className="p-4 hover:bg-neutral-950/60 transition-colors space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900 pb-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400 font-bold">[{edu.period}]</span>
                  <span className="text-white font-bold text-sm">{edu.degree}</span>
                </div>
                <div className="text-emerald-400 font-bold">
                  {edu.scoreLabel}: {edu.score}
                </div>
              </div>

              <div className="text-neutral-300 text-xs">
                {edu.institution}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500">
        <Link href="/projects" className="text-neutral-400 hover:text-white underline">
          &lt;-- /projects (Verified Security Tools)
        </Link>
        <Link href="/achievements" className="text-emerald-400 hover:underline">
          /achievements (Odoo Hall of Fame & IEEE) --&gt;
        </Link>
      </div>
    </div>
  );
}
