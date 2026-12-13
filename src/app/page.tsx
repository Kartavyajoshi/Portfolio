import React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  FileText,
  FolderGit2,
  Mail,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { experiences, education } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { HeroScreenshotCarousel } from "@/components/project/HeroScreenshotCarousel";
import { ProjectsBentoShowcase } from "@/components/project/ProjectsBentoShowcase";
import { SecurityWorkbench } from "@/components/cyber/SecurityWorkbench";
import {
  AnimatedCounter,
  ParallaxStage,
  Reveal,
  ScrollProgress,
  SpotlightCard,
} from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  const abbRole = experiences.find((e) => e.company === "ABB");
  const hallOfFame = achievements.find((a) => a.id === "odoo-hall-of-fame");
  const ieeePaper = achievements.find((a) => a.id === "ieee-dras-2026");
  const isc2Cert = achievements.find((a) => a.id === "isc2-cc");

  const baselineItems = [
    { label: "ABB · OT & IT Assessment", accent: "text-emerald-300" },
    { label: "Odoo · Security Hall of Fame", accent: "text-amber-300" },
    { label: "IEEE DRAS 2026 · SAFER", accent: "text-sky-300" },
    { label: "ISC2 CC · TryHackMe Top 1%", accent: "text-slate-200" },
  ];

  return (
    <>
      <ScrollProgress />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-28 lg:space-y-36 pb-28">
        {/* ═══════════════════════════════════════════════════
            FULL-SCREEN ATMOSPHERIC SPACE HERO
            Immediate opacity: 1 (zero hiding wrapper)
           ═══════════════════════════════════════════════════ */}
        <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-12 pb-10">
          {/* Top Quiet Coordinate Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            <span className="text-slate-200">KARTAVYA JOSHI</span>
            <span>ABB OT &amp; IT ASSESSMENT · NFSU M.TECH CYBER SECURITY</span>
          </div>

          {/* Centerpiece Generous Breathing Hero */}
          <div className="max-w-5xl mx-auto text-center space-y-7 my-auto py-12">
            <h1 className="linear-heading text-5xl sm:text-6xl lg:text-[4.75rem] font-semibold tracking-[-0.035em] leading-[1.03]">
              Security Engineering &amp; Offensive Assessment.
            </h1>

            <p className="text-base sm:text-xl text-slate-300/95 max-w-2xl mx-auto leading-relaxed">
              Conducting OT and IT vulnerability assessments and threat modeling at ABB while
              pursuing an M.Tech in Cyber Security at NFSU. Built six original security tools
              spanning Windows hardening, authorized VAPT, OSINT, malware triage, log analysis,
              and encrypted vaults.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#space-stage"
                className="btn-solid px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Explore Showcase</span>
                <ArrowDown className="w-4 h-4" />
              </a>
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
                className="btn-secondary px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5"
              >
                <FolderGit2 className="w-4 h-4 text-slate-300" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
              <a
                href={`mailto:${siteConfig.primaryEmail}`}
                className="px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{siteConfig.primaryEmail}</span>
              </a>
            </div>
          </div>

          {/* Bottom Anchored Scroll Prompt + Compact 4-Item Hairline Baseline Strip */}
          <div className="space-y-6">
            <div className="flex justify-center">
              <a
                href="#space-stage"
                aria-label="Scroll to interactive security showcase"
                className="inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-white transition-colors group"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                  Floating Stage
                </span>
                <ChevronDown className="w-4 h-4 animate-float-cue text-sky-300/80 group-hover:text-white transition-colors" />
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] pt-4 gap-3 sm:gap-4">
              {baselineItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-center lg:justify-start gap-2 font-mono text-[11px] text-slate-300"
                >
                  <span className={`w-1.5 h-1.5 rounded-full bg-current shrink-0 ${item.accent}`} />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 01: FLOATING SPACE STAGE
           ═══════════════════════════════════════════════════ */}
        <section id="space-stage" className="py-20 scroll-mt-16 space-y-8">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                01 / Interactive Space Stage
              </div>
              <h2 className="linear-heading text-2xl sm:text-3xl font-semibold tracking-tight">
                Original Security Tooling Dock
              </h2>
            </div>
          </Reveal>

          <ParallaxStage>
            <HeroScreenshotCarousel />
          </ParallaxStage>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 02: EXECUTIVE SNAPSHOT
           ═══════════════════════════════════════════════════ */}
        <section className="space-y-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  02 / Verified Credentials &amp; Practice
                </div>
                <h2 className="linear-heading text-2xl sm:text-3xl font-semibold tracking-tight">
                  Executive Snapshot
                </h2>
              </div>
              <Link
                href="/achievements"
                className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <span>All Credentials</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Reveal delay={0} className="h-full">
              <SpotlightCard className="rounded-xl p-5 clean-card-lift h-full">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Current Role
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    ABB OT &amp; IT Assessment
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {abbRole?.role || "Cybersecurity Intern (OT & IT Assessment)"} — ICS threat
                    modeling, VAPT &amp; Python audit automation.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-emerald-300">{abbRole?.period || "Jul 2026 – Present"}</span>
                  <span className="text-slate-500">Industrial OT/IT</span>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={60} className="h-full">
              <SpotlightCard className="rounded-xl p-5 clean-card-lift h-full">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Vendor Disclosure
                    </span>
                    <Award className="w-4 h-4 text-amber-300 shrink-0" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    {hallOfFame?.title || "Odoo Security Hall of Fame"}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Acknowledged by the {hallOfFame?.organization || "Odoo Security Team"} for
                    responsible vulnerability discovery and triage.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-amber-300">
                    {hallOfFame?.highlightBadge || "Responsible Disclosure"}
                  </span>
                  <span className="text-slate-500">ERP Security</span>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={120} className="h-full">
              <SpotlightCard className="rounded-xl p-5 clean-card-lift h-full">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Published Research
                    </span>
                    <BookOpen className="w-4 h-4 text-sky-300 shrink-0" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    {ieeePaper?.organization || "IEEE DRAS 2026"} · SAFER
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Evidence-based forensic framework for cyber-physical and industrial control
                    systems.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-sky-300">{ieeePaper?.date || "Accepted (2026)"}</span>
                  <span className="text-slate-500">CPS Forensics</span>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={180} className="h-full">
              <SpotlightCard className="rounded-xl p-5 clean-card-lift h-full">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Labs &amp; Credentials
                    </span>
                    <Terminal className="w-4 h-4 text-slate-200 shrink-0" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    TryHackMe Top <AnimatedCounter target={1} suffix="%" /> &amp; ISC2 CC
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Top <AnimatedCounter target={1} suffix="%" /> Worldwide offensive labs alongside{" "}
                    {isc2Cert?.title || "ISC2 CC"} and Google Cybersecurity Certificate.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-200">{isc2Cert?.date || "Aug 2024 – Aug 2027"}</span>
                  <span className="text-slate-500">Verified</span>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <SpotlightCard className="rounded-xl overflow-hidden">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
                <div className="px-6 py-5 space-y-1">
                  <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    <AnimatedCounter target={36} suffix="+" />
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    WinSecure OS Subsystems
                  </div>
                </div>
                <div className="px-6 py-5 space-y-1">
                  <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    <AnimatedCounter target={62} suffix="+" />
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    CIS &amp; NIST Assertions
                  </div>
                </div>
                <div className="px-6 py-5 space-y-1">
                  <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    Top <AnimatedCounter target={1} suffix="%" />
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    TryHackMe Global Labs
                  </div>
                </div>
                <div className="px-6 py-5 space-y-1">
                  <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    <AnimatedCounter target={8.95} decimals={2} />
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    NFSU M.Tech CPI / 10.0
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 03: SIX ORIGINAL SECURITY APPLICATIONS
           ═══════════════════════════════════════════════════ */}
        <section className="space-y-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  03 / Original Security Engineering
                </div>
                <h2 className="linear-heading text-2xl sm:text-3xl font-semibold tracking-tight">
                  Six Original Security Applications
                </h2>
                <p className="text-sm text-slate-400 max-w-2xl">
                  Filter by security domain, flip through real captures inside each Minimalist Dark
                  App Frame, or open the full architecture breakdown and GitHub repository.
                </p>
              </div>
              <Link
                href="/projects"
                className="text-xs sm:text-sm font-medium text-white hover:text-sky-300 inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <span>Open Full Archive</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <ProjectsBentoShowcase />
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 04: OT PURDUE MODEL & MITRE ATT&CK WORKBENCH
           ═══════════════════════════════════════════════════ */}
        <section className="space-y-8">
          <Reveal>
            <div className="border-b border-white/[0.08] pb-5 space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                04 / Assessment Methodology
              </div>
              <h2 className="linear-heading text-2xl sm:text-3xl font-semibold tracking-tight">
                OT Purdue Model &amp; MITRE ATT&amp;CK Mapping
              </h2>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <SecurityWorkbench />
          </Reveal>
        </section>

        {/* ═══════════════════════════════════════════════════
            SECTION 05: EXPERIENCE & DISCLOSURES BENTO + CTA FOOTER
           ═══════════════════════════════════════════════════ */}
        <section className="space-y-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  05 / Practice &amp; Recognition
                </div>
                <h2 className="linear-heading text-2xl sm:text-3xl font-semibold tracking-tight">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal delay={50} className="lg:col-span-7 h-full">
              <SpotlightCard className="rounded-xl overflow-hidden h-full">
                <div className="divide-y divide-white/[0.08]">
                  <div className="px-6 py-4 bg-white/[0.015] flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Experience Ledger
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {experiences.length} Roles
                    </span>
                  </div>
                  {experiences.map((exp) => (
                    <div
                      key={`${exp.company}-${exp.period}`}
                      className="p-6 space-y-2.5 hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-semibold text-white">{exp.company}</h3>
                          <div className="text-xs sm:text-sm text-sky-300 font-medium">
                            {exp.role}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-xs text-slate-400 block">
                            {exp.period}
                          </span>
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

                <div className="px-6 py-4 border-t border-white/[0.08] bg-white/[0.015] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400 font-mono text-[11px]">
                    {education.map((edu) => (
                      <span key={edu.degree}>
                        {edu.degree.includes("M.Tech") ? "NFSU M.Tech" : "GTU B.E."} ·{" "}
                        <span className="text-slate-200">{edu.score}</span>
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/experience"
                    className="text-white hover:text-sky-300 font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Full Timeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5 h-full">
              <SpotlightCard className="rounded-xl overflow-hidden h-full">
                <div className="divide-y divide-white/[0.08]">
                  <div className="px-5 py-4 bg-white/[0.015] flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Disclosures, Publications &amp; Certs
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {achievements.length} Verified
                    </span>
                  </div>
                  {achievements.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 space-y-1.5 hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {item.organization}
                        </span>
                        {item.highlightBadge && (
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                              item.category === "Hall of Fame"
                                ? "border-amber-400/30 bg-amber-500/10 text-amber-300"
                                : "border-white/10 bg-white/[0.03] text-slate-300"
                            }`}
                          >
                            {item.highlightBadge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="px-5 py-3.5 border-t border-white/[0.08] bg-white/[0.015] flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">Verified Credentials</span>
                  <Link
                    href="/achievements"
                    className="text-white hover:text-sky-300 font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    <span>View All Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>

          {/* Compact CTA Footer */}
          <Reveal delay={120}>
            <SpotlightCard className="rounded-xl p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-xl">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                    Direct Contact
                  </div>
                  <h2 className="linear-heading text-xl sm:text-2xl font-semibold tracking-tight">
                    Available for Offensive Security, OT Assessment &amp; Tooling Roles
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Reach out directly for security engineering roles, VAPT discussions, or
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
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </div>
    </>
  );
}
