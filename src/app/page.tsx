import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  FolderGit2,
  Mail,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { HeroScreenshotCarousel } from "@/components/project/HeroScreenshotCarousel";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-20">
      {/* ── HERO SECTION: PLAIN CREDIBILITY + REAL SOFTWARE CAROUSEL ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2">
        <Reveal className="lg:col-span-6 space-y-6">
          <div className="text-xs font-medium text-sky-400 tracking-wide">
            Kartavya Joshi · Cybersecurity Intern at ABB · NFSU M.Tech
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]">
            Building practical security tools and securing enterprise &amp; OT systems.
          </h1>

          <p className="text-slate-300 text-base leading-relaxed max-w-xl">
            I am an M.Tech Cyber Security student at NFSU currently working on OT &amp; IT vulnerability assessment and threat modeling at ABB. I prefer building original security tools—from offline Windows auditors and scoped pentest harnesses to static malware triage and Rust password vaults—to understand threats from the ground up.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="btn-solid px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 group"
            >
              <span>Browse Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/resume"
              className="btn-secondary px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Resume</span>
            </Link>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4 text-sky-400" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          {/* Factual Credential Line (No KPI Box Cliché) */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
            <span>
              <strong className="text-white font-semibold">NFSU M.Tech</strong> · 8.95 CPI
            </span>
            <span>
              <strong className="text-amber-400 font-semibold">Odoo</strong> Security Hall of Fame
            </span>
            <span>
              <strong className="text-white font-semibold">IEEE DRAS 2026</strong> Accepted
            </span>
            <span>
              <strong className="text-white font-semibold">ISC2 CC</strong> · TryHackMe Top 1%
            </span>
          </div>
        </Reveal>

        {/* Right: Real Tool UI Screenshot Carousel */}
        <Reveal delay={100} className="lg:col-span-6">
          <HeroScreenshotCarousel />
        </Reveal>
      </section>

      {/* ── RECOGNITION CALLOUT (UNDERSTATED EDITORIAL) ── */}
      {hallOfFame && (
        <Reveal>
          <section className="clean-card rounded-xl p-6 border-l-2 border-l-amber-400 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="text-xs font-semibold text-amber-400">
                Coordinated Vulnerability Disclosure
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {hallOfFame.title} — {hallOfFame.organization}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {hallOfFame.description}
              </p>
            </div>
            <Link
              href="/achievements"
              className="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
            >
              <span>All Citations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </Reveal>
      )}

      {/* ── ALL 6 PROJECTS WITH REAL UI SCREENSHOTS ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Security Projects
              </h2>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                Real interface captures, plain-English summaries, and direct GitHub source repositories for all six tools.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 shrink-0"
            >
              <span>Filter All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => {
              const cover = p.screenshots[0];
              return (
                <Reveal key={p.slug} delay={idx * 55}>
                  <article className="clean-card clean-card-lift rounded-xl overflow-hidden h-full flex flex-col justify-between group">
                    <div>
                      <Link
                        href={`/projects/${p.slug}`}
                        className="block relative aspect-video overflow-hidden bg-[#050814] border-b border-white/10"
                      >
                        {cover && (
                          <Image
                            src={cover.url}
                            alt={cover.caption}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                      </Link>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-sky-400 font-semibold">{p.category}</span>
                          <span className="text-slate-400">
                            {p.screenshots.length} {p.screenshots.length === 1 ? "screen" : "screens"}
                          </span>
                        </div>

                        <div>
                          <Link href={`/projects/${p.slug}`}>
                            <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors inline-flex items-center gap-1.5">
                              <span>{p.title}</span>
                              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                            </h3>
                          </Link>
                          <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                            {p.generalSummary}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {p.technologies.core.slice(0, 3).map((tech) => (
                            <span key={tech} className="badge-neutral text-[11px]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between text-xs font-semibold bg-white/[0.02]">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                      >
                        <span>Details &amp; Gallery</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-300 hover:text-white inline-flex items-center gap-1.5"
                        >
                          <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3 h-3 text-slate-400" />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* ── OT ASSESSMENT & MITRE ATT&CK WORKBENCH ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                OT Assessment &amp; ATT&amp;CK Mapping
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Interactive reference for industrial Purdue Model assessments and MITRE ATT&amp;CK tooling coverage.
              </p>
            </div>
            <Link
              href="/skills"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 shrink-0"
            >
              <span>Skills Matrix</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <SecurityWorkbench />
        </section>
      </Reveal>

      {/* ── EXPERIENCE SNAPSHOT ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Experience
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                OT &amp; IT vulnerability assessments, live ERP hardening, and ML incident detection.
              </p>
            </div>
            <Link
              href="/experience"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 shrink-0"
            >
              <span>Full Timeline &amp; Education</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.company} delay={idx * 70}>
                <div className="clean-card clean-card-lift rounded-xl p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{exp.period}</span>
                      {exp.current && (
                        <span className="text-emerald-400 font-semibold">Current</span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                      <p className="text-xs font-semibold text-sky-400 mt-0.5">
                        {exp.role}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{exp.location}</p>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                      {exp.highlights.slice(0, 2).map((h, i) => (
                        <li key={i} className="leading-relaxed">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {exp.skillsUsed.slice(0, 4).map((s) => (
                      <span key={s} className="badge-neutral text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── CONTACT CTA ── */}
      <Reveal>
        <section className="clean-card rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Get in Touch
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Open to offensive security engineering, OT/IT VAPT engagements, vulnerability research, and full-time opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn-solid px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.email}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Contact Form</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
