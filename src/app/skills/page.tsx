import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function SkillsPage() {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <Reveal>
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
            Technical Matrix · {skillCategories.length} Domains
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
            Skills &amp; Security Toolchain
          </h1>
          <p className="text-[var(--ink-secondary)] text-base max-w-3xl leading-relaxed">
            Practical experience across VAPT, OT/ICS assessments, Windows configuration auditing, PE binary inspection, OSINT reconnaissance, and Python/PowerShell automation.
          </p>
        </header>
      </Reveal>

      <div className="space-y-8">
        {skillCategories.map((cat, idx) => (
          <Reveal key={cat.id} delay={idx * 70}>
            <section className="clean-card rounded-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-[var(--border)] bg-[var(--surface-subtle)]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start sm:items-center gap-3.5">
                  <span className="w-7 h-7 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center font-bold text-xs shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--ink)]">{cat.title}</h2>
                    <p className="text-xs text-[var(--ink-secondary)] mt-0.5">{cat.description}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[var(--ink-muted)] shrink-0">
                  {cat.skills.length} Areas
                </span>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                        {skill.name}
                      </h3>
                      <span className="badge-accent">{skill.depth}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {skill.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {skill.technologiesOrTools.map((t) => (
                        <span key={t} className="badge-neutral text-[11px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="clean-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[var(--ink)]">Projects Built With These Skills</h3>
            <p className="text-xs text-[var(--ink-secondary)]">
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
      </Reveal>
    </div>
  );
}
