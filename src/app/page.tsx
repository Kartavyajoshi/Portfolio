import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  FileText,
  FolderGit2,
  Mail,
  ShieldCheck,
  Image as ImageIcon,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { FlagshipWinSecureShowcase } from "@/components/project/FlagshipWinSecureShowcase";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import { Reveal, AnimatedCounter } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-24">
      {/* ── HERO SECTION ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-2">
        <Reveal className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs font-semibold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            <span>Cybersecurity Intern at ABB · OT &amp; IT Assessment</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              Securing enterprise &amp; industrial systems from first principles.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              I am <strong className="text-white font-semibold">Kartavya Joshi</strong>, an M.Tech Cyber Security student at NFSU and Cybersecurity Intern at ABB. I specialize in penetration testing, OT/IT security assessment, malware analysis, and building open-source security tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="btn-solid px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 group"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/resume"
              className="btn-secondary px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Resume</span>
            </Link>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-4 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4 text-sky-400" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          {/* Key Verified Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-slate-400 font-medium">M.Tech CPI (NFSU)</div>
              <div className="text-xl font-bold text-white mt-1">
                <AnimatedCounter target={8.95} decimals={2} suffix=" / 10" />
              </div>
            </div>
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-slate-400 font-medium">Security Projects</div>
              <div className="text-xl font-bold text-sky-400 mt-1">
                <AnimatedCounter target={6} suffix=" Tools" />
              </div>
            </div>
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-slate-400 font-medium">Hall of Fame</div>
              <div className="text-base font-bold text-amber-400 mt-1">Odoo Security</div>
            </div>
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-slate-400 font-medium">TryHackMe Rank</div>
              <div className="text-xl font-bold text-emerald-400 mt-1">Top 1%</div>
            </div>
          </div>
        </Reveal>

        {/* Right: Cosmic Profile Card */}
        <Reveal delay={120} className="lg:col-span-5">
          <div className="clean-card rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="relative h-44 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-sky-400/35 animate-orbit-slow">
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                </div>
                <div className="absolute inset-4 rounded-full border border-white/20 animate-orbit-reverse">
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                </div>
                <div className="w-14 h-14 rounded-full bg-[#0d1322] border border-white/20 shadow-lg flex items-center justify-center animate-float-gentle">
                  <ShieldCheck className="w-6 h-6 text-sky-400" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 text-[11px] font-medium text-slate-400">
                OT · IT · Malware · OSINT
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-slate-400">Current Role</span>
                <span className="font-semibold text-white text-right">
                  Cybersecurity Intern, ABB
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-slate-400">Focus Areas</span>
                <span className="font-semibold text-white text-right">
                  OT/IT VAPT &amp; Threat Modeling
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-slate-400">Publication</span>
                <span className="font-semibold text-white text-right">
                  IEEE DRAS 2026 (Accepted)
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-400">Certifications</span>
                <span className="font-semibold text-white text-right">
                  ISC2 CC · Google Cybersec
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── ODOO HALL OF FAME RECOGNITION ── */}
      {hallOfFame && (
        <Reveal>
          <section className="clean-card rounded-2xl p-6 sm:p-8 border-amber-400/30 bg-amber-500/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Award className="w-4 h-4" />
                <span>Responsible Vulnerability Disclosure</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {hallOfFame.title} — {hallOfFame.organization}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {hallOfFame.description}
              </p>
            </div>
            <Link
              href="/achievements"
              className="btn-secondary px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 shrink-0"
            >
              <span>View All Recognition</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </Reveal>
      )}

      {/* ── CONSISTENT 6-PROJECT VISUAL GALLERY ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-sky-400">
                Verified Portfolio &amp; GitHub Repositories
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                All Security Projects
              </h2>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                Every project includes a plain-English explanation, consistent UI/visual preview, technical specs, and direct GitHub link.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
            >
              <span>Filter All {projects.length} Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => {
              const cover = p.screenshots[0];
              return (
                <Reveal key={p.slug} delay={idx * 60}>
                  <article className="clean-card clean-card-lift rounded-2xl overflow-hidden h-full flex flex-col justify-between group">
                    <div>
                      {/* Consistent 16:9 Visual Header on Every Card */}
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
                        <div className="absolute inset-0 bg-gradient-to-t from-[#030612]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="badge-accent text-[11px]">{p.category}</span>
                          {p.screenshots.length > 1 && (
                            <span className="px-2 py-0.5 rounded-full bg-black/60 border border-white/15 text-[10px] font-medium text-slate-200 inline-flex items-center gap-1">
                              <ImageIcon className="w-3 h-3 text-sky-400" />
                              <span>{p.screenshots.length}</span>
                            </span>
                          )}
                        </div>
                      </Link>

                      {/* Card Body */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <Link href={`/projects/${p.slug}`}>
                            <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors inline-flex items-center gap-1.5">
                              <span>{p.title}</span>
                              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                            </h3>
                          </Link>
                          <span className="text-[11px] font-medium text-slate-400 shrink-0">
                            {p.status}
                          </span>
                        </div>

                        <p className="text-sm font-medium text-slate-100 leading-relaxed line-clamp-3">
                          {p.generalSummary}
                        </p>

                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {p.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {p.technologies.core.slice(0, 3).map((tech) => (
                            <span key={tech} className="badge-neutral text-[11px]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Consistent Action Bar */}
                    <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold bg-white/[0.02]">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                      >
                        <span>Project Details</span>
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
                          <span>GitHub Repo</span>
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

      {/* ── INTERACTIVE MULTI-CAPTURE SHOWCASE (WINSECURE & HEURESIS) ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-sky-400">
                Live Interface Captures
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                WinSecure &amp; Heuresis — UI Walkthrough
              </h2>
            </div>
          </div>

          <FlagshipWinSecureShowcase />
        </section>
      </Reveal>

      {/* ── INTERACTIVE OT ASSESSMENT & MITRE WORKBENCH ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-sky-400">
                Interactive Methodology Explorer
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                Industrial OT Assessment &amp; ATT&amp;CK Mapping
              </h2>
            </div>
            <Link
              href="/skills"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
            >
              <span>Full Skills Matrix</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <SecurityWorkbench />
        </section>
      </Reveal>

      {/* ── EXPERIENCE SNAPSHOT ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-sky-400">
                Work &amp; Research Experience
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                Professional Trajectory
              </h2>
            </div>
            <Link
              href="/experience"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
            >
              <span>Full Timeline &amp; Education</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.company} delay={idx * 80}>
                <div className="clean-card clean-card-lift rounded-2xl p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-400">
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px] font-semibold">
                          Current
                        </span>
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
        <section className="clean-card rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Open to Offensive Security, OT/IT VAPT &amp; Engineering Roles
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Reach out directly via email for security assessments, research collaboration, or technical roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn-solid px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.email}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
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
