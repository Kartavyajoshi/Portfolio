import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function AboutPage() {
  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <Reveal>
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
            Background &amp; Approach
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
            About {siteConfig.name}
          </h1>
          <p className="text-sm font-semibold text-[var(--ink-secondary)]">
            {siteConfig.role}
          </p>
          <p className="text-xs text-[var(--ink-muted)]">
            {siteConfig.location} · TryHackMe {siteConfig.tryhackme}
          </p>
        </header>
      </Reveal>

      <Reveal delay={60}>
        <article className="clean-card rounded-2xl p-6 sm:p-10 space-y-6 text-[var(--ink-secondary)] leading-relaxed text-sm sm:text-base">
          <h2 className="text-lg font-bold text-[var(--ink)] pb-3 border-b border-[var(--border)]">
            Background &amp; Tooling Philosophy
          </h2>

          <p>
            I am pursuing an M.Tech in Cyber Security at the{" "}
            <strong className="text-[var(--ink)]">National Forensic Sciences University (NFSU)</strong> in Gandhinagar (8.95 CPI) and currently work as a{" "}
            <strong className="text-[var(--ink)]">Cybersecurity Intern (OT &amp; IT Assessment) at ABB</strong>. My work centers on vulnerability assessment, penetration testing, industrial and enterprise threat modeling, and building practical security software.
          </p>

          <p>
            Rather than relying solely on automated scanners without understanding their internals, I build custom tools so I know how checks, signatures, and exploits work at the system and protocol level:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs">
            {projects.slice(0, 4).map((p) => (
              <div
                key={p.slug}
                className="rounded-xl overflow-hidden bg-[var(--surface-subtle)]/50 border border-[var(--border)] flex flex-col justify-between group"
              >
                <div>
                  {p.screenshots[0] && (
                    <Link
                      href={`/projects/${p.slug}`}
                      className="block relative aspect-video overflow-hidden bg-[#050814] border-b border-white/10"
                    >
                      <Image
                        src={p.screenshots[0].url}
                        alt={p.screenshots[0].caption}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                  )}
                  <div className="p-4 space-y-1.5">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="text-sm font-bold text-[var(--ink)] hover:text-[var(--accent)] transition-colors block"
                    >
                      {p.title}
                    </Link>
                    <span className="text-[var(--ink-secondary)] block leading-relaxed">
                      {p.generalSummary}
                    </span>
                  </div>
                </div>
                {p.githubUrl && (
                  <div className="px-4 pb-4">
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--accent)] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p>
            Previously at <strong className="text-[var(--ink)]">Bitsware</strong>, I performed VAPT on a live ASP.NET/C# ERP platform, fixed code-level vulnerabilities, and strengthened Single Sign-On (SSO) session handling. Outside industry internships, I am listed in the{" "}
            <strong className="text-[var(--gold)]">Odoo Security Hall of Fame</strong> for coordinated vulnerability disclosure, co-authored cyber-physical forensic research accepted at{" "}
            <strong className="text-[var(--ink)]">IEEE DRAS 2026</strong>, and hold both <strong className="text-[var(--ink)]">ISC2 CC</strong> and the Google Cybersecurity certificate.
          </p>
        </article>
      </Reveal>

      <Reveal delay={100}>
        <section className="space-y-5">
          <h2 className="text-sm font-bold text-[var(--ink-muted)] uppercase tracking-wider">
            Core Engineering Principles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siteConfig.corePrinciples.map((cp, idx) => (
              <div key={idx} className="clean-card clean-card-lift rounded-xl p-5 space-y-2">
                <span className="text-xs font-bold text-[var(--accent)] block">
                  0{idx + 1}
                </span>
                <h3 className="text-sm font-bold text-[var(--ink)]">{cp.title}</h3>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {cp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal delay={140}>
        <div className="clean-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[var(--ink)]">Next Steps</h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Print the ATS-ready resume or reach out directly via email.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/resume"
              className="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </Link>
            <Link
              href="/contact"
              className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact →</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
