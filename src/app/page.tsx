import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, FileText, FolderGit2, ImageIcon, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { HeroScreenshotCarousel } from "@/components/project/HeroScreenshotCarousel";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const ieeePaper = achievements.find((a) => a.id === "ieee-dras-2026");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-24 space-y-24">
      {/* ═══════════════════════════════════════════════════
          1. ARCHITECTURAL EDITORIAL HERO + APP STAGE
          Rendered at opacity: 1 immediately above the fold
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-10">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-slate-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>ABB Cybersecurity Intern · OT &amp; IT Assessment · NFSU M.Tech</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08]">
            Security Software, VAPT &amp;{" "}
            <span className="text-sky-400">Industrial OT Assessment.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            I&apos;m <strong className="text-white font-semibold">{siteConfig.name}</strong>.
            I assess operational technology and enterprise IT environments, uncover real-world
            vulnerabilities, and build original offensive and defensive tools from scratch.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="btn-solid px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Explore Security Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resume"
              className="btn-secondary px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Resume</span>
            </Link>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <FolderGit2 className="w-4 h-4 text-sky-400" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="px-3 py-2.5 text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{siteConfig.primaryEmail}</span>
            </a>
          </div>
        </div>

        {/* Hairline Recognition & Academic Baseline Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-5 border-y border-white/10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Current Practice
            </div>
            <div className="text-sm font-semibold text-white mt-1">
              ABB · OT &amp; IT VAPT
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Vendor Disclosure
            </div>
            <div className="text-sm font-semibold text-amber-300 mt-1">
              {hallOfFame?.title || "Odoo Security Hall of Fame"}
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Peer-Reviewed Research
            </div>
            <div className="text-sm font-semibold text-white mt-1">
              {ieeePaper?.organization || "IEEE DRAS 2026"} · SAFER
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Credentials &amp; Labs
            </div>
            <div className="text-sm font-semibold text-white mt-1">
              ISC2 CC · TryHackMe Top 1%
            </div>
          </div>
        </div>

        {/* Wide Interactive Application Stage */}
        <div className="pt-2">
          <HeroScreenshotCarousel />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          2. 2-COLUMN SPOTLIGHT SHOWCASE OF REAL PROJECTS
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
                01 / Engineered Tools &amp; Platforms
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Six Original Security Applications
              </h2>
              <p className="text-sm text-slate-400 max-w-xl">
                Every tool below uses authentic captures from its live software interface, explained
                plainly with full GitHub source links.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Filter All Repositories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, idx) => {
            const cover = p.screenshots[0];
            return (
              <Reveal key={p.slug} delay={(idx % 2) * 80}>
                <SpotlightCard className="rounded-2xl clean-card-lift h-full group">
                  <div>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="block relative aspect-[16/9] overflow-hidden bg-[#040712] border-b border-white/10"
                    >
                      {cover && (
                        <Image
                          src={cover.url}
                          alt={cover.caption}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030612]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="badge-accent text-[11px]">{p.category}</span>
                        {p.screenshots.length > 1 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 text-[11px] font-medium text-slate-200 inline-flex items-center gap-1">
                            <ImageIcon className="w-3 h-3 text-sky-400" />
                            <span>{p.screenshots.length} screens</span>
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="p-6 space-y-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <Link href={`/projects/${p.slug}`}>
                          <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors inline-flex items-center gap-1.5">
                            <span>{p.title}</span>
                            <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </h3>
                        </Link>
                        <span className="font-mono text-xs text-slate-400 shrink-0">
                          {p.version} · {p.date}
                        </span>
                      </div>

                      <p className="text-sm text-slate-200 leading-relaxed">
                        {p.generalSummary}
                      </p>

                      <div className="pt-1 font-mono text-xs text-slate-400">
                        {p.technologies.core.slice(0, 3).join(" · ")}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-white/[0.08] bg-white/[0.015] flex items-center justify-between gap-3 text-xs font-semibold">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Case Study &amp; Gallery</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3 h-3 text-slate-400" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          3. INTERACTIVE OT ASSESSMENT & THREAT WORKBENCH
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-6">
        <Reveal>
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
              02 / Assessment Methodology
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              OT Purdue Model &amp; Adversarial Mapping
            </h2>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <SecurityWorkbench />
        </Reveal>
      </section>

      {/* ═══════════════════════════════════════════════════
          4. EXPERIENCE LEDGER (EDITORIAL TIMELINE)
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
                03 / Industry Experience
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                OT Assessment, ERP Security &amp; AI Engineering
              </h2>
            </div>
            <Link
              href="/experience"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Full Career &amp; Academics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="clean-card rounded-2xl divide-y divide-white/[0.08] overflow-hidden">
            {experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 hover:bg-white/[0.02] transition-colors"
              >
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                    {exp.current && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-semibold text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                  <div className="text-sm font-medium text-sky-400">{exp.role}</div>
                  <div className="text-xs text-slate-400">{exp.location}</div>
                </div>

                <div className="md:col-span-8 space-y-3 flex flex-col justify-center">
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {exp.highlights[0]}
                  </p>
                  {exp.highlights[1] && (
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {exp.highlights[1]}
                    </p>
                  )}
                  <div className="font-mono text-[11px] text-slate-400 pt-1">
                    {exp.skillsUsed.slice(0, 5).join(" · ")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ═══════════════════════════════════════════════════
          5. DIRECT CONTACT CTA
         ═══════════════════════════════════════════════════ */}
      <Reveal>
        <section className="clean-card rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/10">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-400">
              04 / Collaboration &amp; Security Roles
            </div>
            <h2 className="text-2xl font-bold text-white">
              Open for VAPT, OT Security &amp; Security Tooling Discussions
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Reach out directly via email for offensive security engineering, vulnerability
              research, or industrial security collaboration.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="btn-solid px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.primaryEmail}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <span>Contact Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
