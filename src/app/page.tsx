import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, FolderGit2, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { HeroScreenshotCarousel } from "@/components/project/HeroScreenshotCarousel";
import { InteractiveProjectCard } from "@/components/project/InteractiveProjectCard";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const ieeePaper = achievements.find((a) => a.id === "ieee-dras-2026");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 lg:pt-14 pb-24 space-y-24">
      {/* ═══════════════════════════════════════════════════
          1. SPLIT EDITORIAL HERO + LIVE APPLICATION STAGE
          Fully framed above the fold at opacity: 1
         ═══════════════════════════════════════════════════ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
            Kartavya Joshi · Security Portfolio
          </div>

          <h1 className="text-3xl sm:text-4xl xl:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.1]">
            Security Software, VAPT &amp; OT Systems Assessment.
          </h1>

          <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
            Cybersecurity Intern at <strong className="text-white font-medium">ABB</strong>{" "}
            focused on OT and IT vulnerability assessment and threat modeling, alongside M.Tech
            Cyber Security studies at NFSU. I build open-source offensive and defensive security
            tools tested against real workflows.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="btn-solid px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resume"
              className="btn-secondary px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-slate-300" />
              <span>Resume</span>
            </Link>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1 transition-colors"
            >
              <FolderGit2 className="w-4 h-4 text-slate-400" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-5 border-t border-white/10">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Current Role
              </div>
              <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                ABB · OT &amp; IT Assessment
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Vendor Disclosure
              </div>
              <div className="text-xs sm:text-sm font-medium text-amber-300 mt-0.5">
                {hallOfFame?.title || "Odoo Security Hall of Fame"}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Published Research
              </div>
              <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                {ieeePaper?.organization || "IEEE DRAS 2026"} · SAFER
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Credentials &amp; Labs
              </div>
              <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                ISC2 CC · TryHackMe Top 1%
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <HeroScreenshotCarousel />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          2. INTERACTIVE MULTI-SCREEN PROJECT GRID
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                01 / Original Security Engineering
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Six Built Tools with Interactive Screen Previews
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                Flip through real captures inside any card, inspect plain-English summaries, or
                jump directly to the architecture and GitHub source repository.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs sm:text-sm font-medium text-white hover:text-sky-300 inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Filter All Repositories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <Reveal key={p.slug} delay={(idx % 2) * 70}>
              <InteractiveProjectCard project={p} index={idx} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          3. INTERACTIVE OT ASSESSMENT & THREAT WORKBENCH
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-6">
        <Reveal>
          <div className="border-b border-white/10 pb-5 space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
              02 / Assessment Methodology
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              OT Purdue Model &amp; MITRE ATT&amp;CK Mapping
            </h2>
          </div>
        </Reveal>
        <Reveal delay={70}>
          <SecurityWorkbench />
        </Reveal>
      </section>

      {/* ═══════════════════════════════════════════════════
          4. EXPERIENCE & RECOGNITION DOSSIER
         ═══════════════════════════════════════════════════ */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                03 / Practice &amp; Recognition
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Experience, Disclosures &amp; Research
              </h2>
            </div>
            <Link
              href="/experience"
              className="text-xs sm:text-sm font-medium text-white hover:text-sky-300 inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Full Career &amp; Academics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Hairline Experience Ledger */}
          <Reveal delay={50} className="lg:col-span-7">
            <div className="clean-card rounded-xl divide-y divide-white/[0.08] overflow-hidden">
              {experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="p-6 space-y-2.5 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-white">{exp.company}</h3>
                      <div className="text-xs sm:text-sm text-sky-300 font-medium">
                        {exp.role}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-slate-400 block">{exp.period}</span>
                      {exp.current && (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded border border-emerald-400/30 bg-emerald-500/10 text-[10px] font-mono uppercase text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {exp.highlights[0]}
                  </p>
                  <div className="font-mono text-[11px] text-slate-400 pt-1">
                    {exp.skillsUsed.slice(0, 5).join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Compact Honors & Publications Ledger */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="clean-card rounded-xl divide-y divide-white/[0.08] overflow-hidden">
              {achievements.map((item) => (
                <div key={item.id} className="p-5 space-y-1.5 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.organization}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                        item.category === "Hall of Fame"
                          ? "border-amber-400/30 bg-amber-500/10 text-amber-300"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      {item.highlightBadge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              ))}
              <div className="px-5 py-3.5 bg-white/[0.015] flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Verified Credentials</span>
                <Link
                  href="/achievements"
                  className="text-white hover:text-sky-300 font-medium inline-flex items-center gap-1"
                >
                  <span>View All Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          5. QUIET CONTACT STRIP
         ═══════════════════════════════════════════════════ */}
      <Reveal>
        <section className="clean-card rounded-xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
              04 / Direct Contact
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Available for Offensive Security, OT Assessment &amp; Tooling Roles
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Reach out by email for security engineering opportunities, VAPT discussions, or
              vulnerability research collaboration.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="btn-solid px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.primaryEmail}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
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
