import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, FolderGit2, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { EditorialProjectRow } from "@/components/project/EditorialProjectRow";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const ieeePaper = achievements.find((a) => a.id === "ieee-dras-2026");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* ═══════════════════════════════════════════════════
          1. COSMIC EDITORIAL HERO
          Open sky lets the spiral galaxy breathe cleanly
         ═══════════════════════════════════════════════════ */}
      <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-between py-10 lg:py-16 gap-12">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
          <span>Kartavya Joshi · M.Tech Cyber Security (NFSU)</span>
          <span>ABB Intern · OT &amp; IT VAPT</span>
        </div>

        <div className="max-w-4xl space-y-8 my-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-[4.35rem] font-medium tracking-[-0.028em] text-white leading-[1.06]">
            Securing systems from{" "}
            <span className="font-serif italic font-normal text-sky-200">
              enterprise software
            </span>{" "}
            to{" "}
            <span className="font-serif italic font-normal text-amber-200">
              industrial control.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300/95 leading-relaxed max-w-2xl font-normal">
            Cybersecurity Intern at <strong className="text-white font-medium">ABB</strong>{" "}
            assessing OT and IT architectures and threat models. Outside assessments, I build
            original offensive and defensive software—spanning Windows hardening, scoped
            pentesting harnesses, OSINT, and static malware inspection.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#selected-work"
              className="btn-solid px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Inspect Selected Work</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              href="/resume"
              className="btn-secondary px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-slate-300" />
              <span>Resume</span>
            </Link>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <FolderGit2 className="w-4 h-4 text-slate-400" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
            </a>
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="px-3 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{siteConfig.primaryEmail}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-white/[0.1]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Current Practice
            </div>
            <div className="text-sm font-medium text-white mt-1">
              ABB · OT &amp; IT Assessment
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Vendor Disclosure
            </div>
            <div className="text-sm font-medium text-amber-200 mt-1">
              {hallOfFame?.title || "Odoo Security Hall of Fame"}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Published Research
            </div>
            <div className="text-sm font-medium text-white mt-1">
              {ieeePaper?.organization || "IEEE DRAS 2026"} · SAFER
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Credentials &amp; Rank
            </div>
            <div className="text-sm font-medium text-white mt-1">
              ISC2 CC · TryHackMe Top 1%
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          2. ALTERNATING LARGE-FORMAT PROJECT SHOWCASE
         ═══════════════════════════════════════════════════ */}
      <section id="selected-work" className="pt-8 pb-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                01 / Selected Security Engineering
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
                Six built tools,{" "}
                <span className="font-serif italic font-normal text-sky-200">
                  screen by screen.
                </span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Filter All 6 Repositories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div>
          {projects.map((p, idx) => (
            <Reveal key={p.slug}>
              <EditorialProjectRow project={p} index={idx} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          3. INTERACTIVE OT ASSESSMENT & THREAT WORKBENCH
         ═══════════════════════════════════════════════════ */}
      <section className="py-16 border-t border-white/[0.08] space-y-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                02 / Industrial Assessment Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
                OT Purdue Model &amp;{" "}
                <span className="font-serif italic font-normal text-sky-200">
                  adversarial mapping.
                </span>
              </h2>
            </div>
          </div>
        </Reveal>
        <Reveal delay={70}>
          <SecurityWorkbench />
        </Reveal>
      </section>

      {/* ═══════════════════════════════════════════════════
          4. OPEN EXPERIENCE & RECOGNITION LEDGER
         ═══════════════════════════════════════════════════ */}
      <section className="py-16 border-t border-white/[0.08] space-y-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                03 / Practice &amp; Disclosures
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
                Experience, research &amp;{" "}
                <span className="font-serif italic font-normal text-amber-200">
                  credentials.
                </span>
              </h2>
            </div>
            <Link
              href="/experience"
              className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Full Career Timeline</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Open Experience Ledger */}
          <Reveal delay={40} className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {experiences.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="py-6 px-3 -mx-3 rounded-xl space-y-2.5 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-lg font-medium text-white">{exp.company}</h3>
                    <span className="text-sm text-sky-300">{exp.role}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {exp.current && (
                      <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                        Current
                      </span>
                    )}
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{exp.highlights[0]}</p>
                <div className="font-mono text-[11px] text-slate-400 pt-0.5">
                  {exp.skillsUsed.slice(0, 5).join(" · ")}
                </div>
              </div>
            ))}
          </Reveal>

          {/* Open Honors & Research Ledger */}
          <Reveal delay={90} className="lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="py-5 px-3 -mx-3 rounded-xl space-y-1.5 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {item.organization}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      item.category === "Hall of Fame" ? "text-amber-200" : "text-slate-300"
                    }`}
                  >
                    {item.highlightBadge}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            ))}
            <div className="py-4 px-1 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">Disclosures &amp; Certs</span>
              <Link
                href="/achievements"
                className="text-white hover:text-sky-200 font-medium inline-flex items-center gap-1"
              >
                <span>Inspect Recognition Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          5. EDITORIAL CLOSING INVITATION
         ═══════════════════════════════════════════════════ */}
      <Reveal>
        <section className="py-20 border-t border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
              04 / Direct Inquiries
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-[1.08]">
              Available for offensive security, OT assessment &amp;{" "}
              <span className="font-serif italic font-normal text-sky-200">
                tooling roles.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="btn-solid px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.primaryEmail}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5"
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
