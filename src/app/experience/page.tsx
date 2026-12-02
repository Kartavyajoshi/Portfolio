import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { experiences, education } from "@/data/experience";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function ExperiencePage() {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-14">
      <Reveal>
        <header className="space-y-4 border-b border-white/[0.08] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
            <span>Work &amp; Academic History</span>
          </div>
          <h1 className="linear-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Experience &amp; Education
          </h1>
          <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
            Industry internships covering OT &amp; IT VAPT, threat modeling, live ERP vulnerability remediation, and machine-learning incident detection, paired with graduate specialization in cyber security.
          </p>
        </header>
      </Reveal>

      <section className="space-y-6">
        <h2 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
          Industry Experience
        </h2>

        <div className="border-l border-white/[0.08] ml-2.5 pl-6 sm:pl-8 space-y-8">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.company} delay={idx * 80} className="relative">
              <div
                className={`absolute -left-[30px] sm:-left-[38px] top-7 w-2.5 h-2.5 rounded-full border ${
                  exp.current
                    ? "bg-emerald-400 border-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.45)]"
                    : "bg-[#070a12] border-white/30"
                }`}
              />

              <SpotlightCard className="rounded-2xl clean-card-lift p-6 sm:p-8">
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full bg-white text-[#030612] border border-white text-xs font-semibold">
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-slate-200">{exp.role}</p>
                    </div>
                    <div className="text-xs font-mono text-slate-400 sm:text-right">
                      <div>{exp.period}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                    {exp.skillsUsed.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="space-y-6">
          <h2 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
            Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <SpotlightCard
                key={edu.institution}
                className="rounded-2xl clean-card-lift p-6 h-full"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-slate-400">
                      {edu.period}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#030612] border border-white text-xs font-semibold tabular-nums">
                      {edu.scoreLabel}: {edu.score}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {edu.institution}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.08] text-xs text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Verified Academic Record</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <SpotlightCard className="rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Print-Ready Resume</h3>
              <p className="text-xs text-slate-300">
                View or save the ATS-formatted resume directly as a PDF.
              </p>
            </div>
            <Link
              href="/resume"
              className="btn-solid px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>Open Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
