import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { experiences, education } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function ExperiencePage() {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-14">
      <Reveal>
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
            Work &amp; Academic History
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
            Experience &amp; Education
          </h1>
          <p className="text-[var(--ink-secondary)] text-base max-w-3xl leading-relaxed">
            Industry internships covering OT &amp; IT VAPT, threat modeling, live ERP vulnerability remediation, and machine-learning incident detection, paired with graduate specialization in cyber security.
          </p>
        </header>
      </Reveal>

      <section className="space-y-6">
        <h2 className="text-sm font-bold text-[var(--ink-muted)] uppercase tracking-wider">
          Industry Experience
        </h2>

        <div className="border-l-2 border-[var(--border-strong)] ml-2.5 pl-6 sm:pl-8 space-y-8">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.company} delay={idx * 80} className="relative">
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 ${
                  exp.current
                    ? "bg-[var(--success)] border-[var(--success)]"
                    : "bg-[var(--surface)] border-[var(--accent)]"
                }`}
              />

              <div className="clean-card clean-card-lift rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-[var(--ink)]">{exp.company}</h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[var(--success-soft)] text-[var(--success)] text-xs font-semibold">
                          Current Role
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[var(--accent)]">{exp.role}</p>
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] sm:text-right font-medium">
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {exp.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                  {exp.skillsUsed.map((s) => (
                    <span key={s} className="badge-neutral">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="space-y-6">
          <h2 className="text-sm font-bold text-[var(--ink-muted)] uppercase tracking-wider">
            Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="clean-card clean-card-lift rounded-2xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {edu.period}
                    </span>
                    <span className="badge-accent tabular-nums">
                      {edu.scoreLabel}: {edu.score}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--ink)]">{edu.degree}</h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                    {edu.institution}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border)] text-xs text-[var(--ink-muted)] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                  <span>Verified Academic Record</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <div className="clean-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[var(--ink)]">Print-Ready Resume</h3>
            <p className="text-xs text-[var(--ink-secondary)]">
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
      </Reveal>
    </div>
  );
}
