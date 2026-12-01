import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  FileText,
  FolderGit2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { FlagshipWinSecureShowcase } from "@/components/project/FlagshipWinSecureShowcase";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import { Reveal, AnimatedCounter } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const indexTools = projects.filter((p) => p.slug !== "winsecure");
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-24">
      {/* ── HERO SECTION ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-2">
        <Reveal className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--success-soft)] border border-[var(--success)]/20 text-xs font-semibold text-[var(--success)]">
            <span className="w-2 h-2 rounded-full bg-[var(--success)] inline-block" />
            <span>Cybersecurity Intern at ABB · OT &amp; IT Assessment</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.08]">
              Securing enterprise &amp; industrial systems from first principles.
            </h1>

            <p className="text-[var(--ink-secondary)] text-base sm:text-lg max-w-2xl leading-relaxed">
              I am <strong className="text-[var(--ink)] font-semibold">Kartavya Joshi</strong>, an M.Tech Cyber Security student at NFSU and Cybersecurity Intern at ABB. I specialize in penetration testing, OT/IT security assessment, malware analysis, and building open-source security tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="btn-solid px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 group"
            >
              <span>View Security Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/resume"
              className="btn-secondary px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-[var(--accent)]" />
              <span>Resume</span>
            </Link>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-4 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4 text-[var(--accent)]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
            </a>
          </div>

          {/* Key Verified Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-[var(--ink-muted)] font-medium">M.Tech CPI (NFSU)</div>
              <div className="text-xl font-bold text-[var(--ink)] mt-1">
                <AnimatedCounter target={8.95} decimals={2} suffix=" / 10" />
              </div>
            </div>
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-[var(--ink-muted)] font-medium">Public Security Tools</div>
              <div className="text-xl font-bold text-[var(--accent)] mt-1">
                <AnimatedCounter target={5} suffix=" Repos" />
              </div>
            </div>
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-[var(--ink-muted)] font-medium">Hall of Fame</div>
              <div className="text-base font-bold text-[var(--gold)] mt-1">Odoo Security</div>
            </div>
            <div className="clean-card rounded-xl p-4">
              <div className="text-xs text-[var(--ink-muted)] font-medium">TryHackMe Rank</div>
              <div className="text-xl font-bold text-[var(--success)] mt-1">Top 1%</div>
            </div>
          </div>
        </Reveal>

        {/* Right: Clean Animated Orbital Profile Card */}
        <Reveal delay={120} className="lg:col-span-5">
          <div className="clean-card rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
            {/* Calm animated celestial orbit illustration */}
            <div className="relative h-44 flex items-center justify-center rounded-xl bg-[var(--surface-subtle)]/70 border border-[var(--border)] overflow-hidden">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-[var(--accent)]/25 animate-orbit-slow">
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--accent)]" />
                </div>
                <div className="absolute inset-4 rounded-full border border-[var(--border-strong)] animate-orbit-reverse">
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--gold)]" />
                </div>
                <div className="w-14 h-14 rounded-full bg-[var(--surface)] border border-[var(--border-strong)] shadow-sm flex items-center justify-center animate-float-gentle">
                  <ShieldCheck className="w-6 h-6 text-[var(--accent)]" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 text-[11px] font-medium text-[var(--ink-muted)]">
                OT · IT · Malware · OSINT
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
                <span className="text-[var(--ink-muted)]">Current Role</span>
                <span className="font-semibold text-[var(--ink)] text-right">
                  Cybersecurity Intern, ABB
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
                <span className="text-[var(--ink-muted)]">Focus Areas</span>
                <span className="font-semibold text-[var(--ink)] text-right">
                  OT/IT VAPT &amp; Threat Modeling
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
                <span className="text-[var(--ink-muted)]">Publication</span>
                <span className="font-semibold text-[var(--ink)] text-right">
                  IEEE DRAS 2026 (Accepted)
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[var(--ink-muted)]">Certifications</span>
                <span className="font-semibold text-[var(--ink)] text-right">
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
          <section className="clean-card rounded-2xl p-6 sm:p-8 border-[var(--gold-border)] bg-[var(--gold-soft)]/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--gold)]">
                <Award className="w-4 h-4" />
                <span>Responsible Vulnerability Disclosure</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">
                {hallOfFame.title} — {hallOfFame.organization}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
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

      {/* ── FLAGSHIP PROJECT: WINSECURE ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[var(--accent)]">
                Featured Security Platform
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight mt-1">
                WinSecure — Windows Auditing &amp; Hardening
              </h2>
            </div>
            <Link
              href="/projects/winsecure"
              className="text-sm font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              <span>Read Full Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <FlagshipWinSecureShowcase />
        </section>
      </Reveal>

      {/* ── ALL SECURITY PROJECTS GRID (PLAIN SUMMARY + GITHUB LINKS) ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[var(--accent)]">
                Open-Source Repositories &amp; Lab Tooling
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight mt-1">
                Additional Security Projects
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-1 max-w-2xl">
                Each project includes a clear plain-language overview, architecture breakdown, and direct GitHub link.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              <span>Browse All {projects.length} Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {indexTools.map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 70}>
                <article className="clean-card clean-card-lift rounded-2xl p-6 h-full flex flex-col justify-between space-y-5 group">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="badge-accent">{p.category}</span>
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {p.status}
                      </span>
                    </div>

                    <div>
                      <Link href={`/projects/${p.slug}`}>
                        <h3 className="text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5">
                          <span>{p.title}</span>
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </h3>
                      </Link>
                      {/* General plain-English description */}
                      <p className="text-sm font-medium text-[var(--ink)] mt-2 leading-relaxed">
                        {p.generalSummary}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)] mt-2 leading-relaxed line-clamp-3">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.technologies.core.map((tech) => (
                        <span key={tech} className="badge-neutral text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[var(--border)] text-xs font-semibold">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--ink-secondary)] hover:text-[var(--ink)] inline-flex items-center gap-1.5"
                      >
                        <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>{p.isPrivateRepo ? "GitHub Profile" : "GitHub Repo"}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── INTERACTIVE OT ASSESSMENT & MITRE WORKBENCH ── */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[var(--accent)]">
                Interactive Methodology Explorer
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight mt-1">
                Industrial OT Assessment &amp; ATT&amp;CK Mapping
              </h2>
            </div>
            <Link
              href="/skills"
              className="text-sm font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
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
              <span className="text-xs font-semibold text-[var(--accent)]">
                Work &amp; Research Experience
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight mt-1">
                Professional Trajectory
              </h2>
            </div>
            <Link
              href="/experience"
              className="text-sm font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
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
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--success-soft)] text-[var(--success)] text-[11px] font-semibold">
                          Current
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--ink)]">{exp.company}</h3>
                      <p className="text-xs font-semibold text-[var(--accent)] mt-0.5">
                        {exp.role}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">{exp.location}</p>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
                      {exp.highlights.slice(0, 2).map((h, i) => (
                        <li key={i} className="leading-relaxed">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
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
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
              Open to Offensive Security, OT/IT VAPT &amp; Engineering Roles
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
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
