import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function AboutPage() {
  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <Reveal>
        <header className="space-y-3 border-b border-white/[0.08] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
            <span>Background &amp; Approach</span>
          </div>
          <h1 className="linear-heading text-3xl sm:text-5xl font-bold tracking-tight">
            About {siteConfig.name}
          </h1>
          <p className="text-sm font-semibold text-slate-200">
            {siteConfig.role}
          </p>
          <p className="text-xs font-mono text-slate-400">
            {siteConfig.location} · TryHackMe {siteConfig.tryhackme}
          </p>
        </header>
      </Reveal>

      <Reveal delay={60}>
        <SpotlightCard className="rounded-2xl p-6 sm:p-10">
          <article className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
            <h2 className="text-lg font-semibold text-white pb-3 border-b border-white/[0.08]">
              Background &amp; Tooling Philosophy
            </h2>

            <p>
              I am pursuing an M.Tech in Cyber Security at the{" "}
              <strong className="text-white">National Forensic Sciences University (NFSU)</strong> in Gandhinagar (8.95 CPI) and currently work as a{" "}
              <strong className="text-white">Cybersecurity Intern (OT &amp; IT Assessment) at ABB</strong>. My work centers on vulnerability assessment, penetration testing, industrial and enterprise threat modeling, and building practical security software.
            </p>

            <p>
              Rather than relying solely on automated scanners without understanding their internals, I build custom tools so I know how checks, signatures, and exploits work at the system and protocol level:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs">
              {projects.slice(0, 4).map((p) => (
                <div
                  key={p.slug}
                  className="rounded-xl overflow-hidden bg-[#060913]/90 border border-white/[0.08] hover:border-white/20 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-8 px-3.5 border-b border-white/[0.07] bg-white/[0.02] flex items-center gap-2.5">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                        <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                        <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 truncate">
                        {p.title}
                      </span>
                    </div>
                    {p.screenshots[0] && (
                      <Link
                        href={`/projects/${p.slug}`}
                        className="block relative aspect-video overflow-hidden bg-[#050814] border-b border-white/[0.07]"
                      >
                        <Image
                          src={p.screenshots[0].url}
                          alt={p.screenshots[0].caption}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </Link>
                    )}
                    <div className="p-4 space-y-1.5">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="text-sm font-semibold text-white hover:text-slate-200 transition-colors block"
                      >
                        {p.title}
                      </Link>
                      <span className="text-slate-400 block leading-relaxed">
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
                        className="text-slate-200 hover:text-white font-medium hover:underline inline-flex items-center gap-1 transition-colors"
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
              Previously at <strong className="text-white">Bitsware</strong>, I performed VAPT on a live ASP.NET/C# ERP platform, fixed code-level vulnerabilities, and strengthened Single Sign-On (SSO) session handling. Outside industry internships, I am listed in the{" "}
              <strong className="text-[var(--gold)]">Odoo Security Hall of Fame</strong> for coordinated vulnerability disclosure, co-authored cyber-physical forensic research accepted at{" "}
              <strong className="text-white">IEEE DRAS 2026</strong>, and hold both <strong className="text-white">ISC2 CC</strong> and the Google Cybersecurity certificate.
            </p>
          </article>
        </SpotlightCard>
      </Reveal>

      <Reveal delay={100}>
        <section className="space-y-5">
          <h2 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
            Core Engineering Principles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siteConfig.corePrinciples.map((cp, idx) => (
              <SpotlightCard key={idx} className="clean-card-lift rounded-xl p-5">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-semibold text-slate-400 block">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-white">{cp.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cp.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal delay={140}>
        <SpotlightCard className="rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-white">Next Steps</h3>
              <p className="text-xs text-slate-400">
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
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
