import React from "react";
import Link from "next/link";
import { 
  ShieldAlert, 
  Award, 
  ExternalLink, 
  ArrowRight, 
  FolderGit2, 
  Compass, 
  Radio, 
  Terminal, 
  Cpu,
  Flame,
  FileText,
  Mail,
  ChevronRight,
  Shield,
  Layers,
  Crosshair
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { CyberRadarDeck } from "@/components/space/CyberRadarDeck";
import { FlagshipWinSecureShowcase } from "@/components/project/FlagshipWinSecureShowcase";
import { PurdueModelOTVisualizer } from "@/components/cyber/PurdueModelOTVisualizer";
import { MitreAttackMatrix } from "@/components/cyber/MitreAttackMatrix";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-16 sm:space-y-24">
      
      {/* ── 1. ORBITAL COMMAND HERO ── */}
      <section className="relative pt-6 sm:pt-10">
        {/* Orbital Rings Background Element */}
        <div className="absolute -top-10 -left-10 w-96 h-96 pointer-events-none opacity-40">
          <div className="orbital-ring w-80 h-80 top-8 left-8"></div>
          <div className="radar-pulse top-36 left-36"></div>
          <div className="radar-pulse top-36 left-36"></div>
          <div className="radar-pulse top-36 left-36"></div>
        </div>

        <div className="relative space-y-8 max-w-4xl">
          {/* Coordinates & Telemetry Chip */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-md text-xs font-mono text-purple-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 twinkle"></span>
            <span>STATION: KJ-ORBITAL-SEC</span>
            <span className="text-slate-600">/</span>
            <span className="text-cyan-300">VECTOR: OFFENSIVE SECURITY & OT ASSESSMENT</span>
            <span className="text-slate-600">/</span>
            <span className="text-emerald-300">STATUS: ACTIVE DISPATCH</span>
          </div>

          {/* Headline & Identity */}
          <div className="space-y-4">
            <div className="text-sm font-mono text-slate-400 tracking-wider uppercase">
              Orbital Command // Kartavya Joshi
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] font-sans">
              Securing systems. <br />
              <span className="holo-text">Engineering tools.</span> <br />
              Hunting vulnerabilities.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed pt-2">
              {siteConfig.summary}
            </p>
          </div>

          {/* Action Dock */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/projects"
              className="btn-glow px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 font-mono group"
            >
              <span>Explore Missions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/resume"
              className="btn-glass px-5 py-3 rounded-xl text-sm font-medium flex items-center gap-2 font-mono"
            >
              <FileText className="w-4 h-4 text-purple-300" />
              <span>Personnel File</span>
            </Link>
            <Link
              href="/contact"
              className="btn-glass px-5 py-3 rounded-xl text-sm font-medium flex items-center gap-2 font-mono"
            >
              <Radio className="w-4 h-4 text-cyan-300" />
              <span>Deep Space Comms</span>
            </Link>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-purple-500/15">
            <div className="viewport rounded-xl p-3.5 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Station Post</span>
              <span className="text-white text-xs sm:text-sm font-semibold block truncate">ABB Cybersec Intern</span>
              <span className="text-[10px] text-purple-300 font-mono block">OT & IT VAPT Assessment</span>
            </div>
            <div className="viewport rounded-xl p-3.5 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Flight Academy</span>
              <span className="text-white text-xs sm:text-sm font-semibold block truncate">NFSU M.Tech</span>
              <span className="text-[10px] text-cyan-300 font-mono block">CPI: 8.95 / 10.0</span>
            </div>
            <div className="viewport rounded-xl p-3.5 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Interstellar Honor</span>
              <span className="text-amber-300 text-xs sm:text-sm font-semibold block truncate">Odoo Hall of Fame</span>
              <span className="text-[10px] text-amber-400 font-mono block">Responsible Disclosure</span>
            </div>
            <div className="viewport rounded-xl p-3.5 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Tactical Rank</span>
              <span className="text-emerald-300 text-xs sm:text-sm font-semibold block truncate">TryHackMe Top 1%</span>
              <span className="text-[10px] text-emerald-400 font-mono block">Global Offensive Rank</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TACTICAL SECURITY SYSTEMS RADAR ── */}
      <section className="space-y-4">
        <CyberRadarDeck />
      </section>

      {/* ── 3. ODOO HALL OF FAME BEACON ── */}
      {hallOfFame && (
        <section className="relative">
          <div className="viewport hud-corners rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-amber-500/10 via-purple-500/5 to-transparent border border-amber-500/30">
            <div className="scanner-line"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-mono border border-amber-400/30 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    DISTINGUISHED ADVISORY // RESPONSIBLE DISCLOSURE
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">{hallOfFame.date}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-sans">
                  {hallOfFame.title} — {hallOfFame.organization}
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {hallOfFame.description}
                </p>
              </div>
              <div className="shrink-0 flex sm:flex-col items-center sm:items-end gap-3">
                <Link
                  href="/achievements"
                  className="btn-glow px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5 text-amber-200 border-amber-500/40"
                >
                  <span>Inspect Citation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10px] font-mono text-amber-400/80">VERIFIED ENTRY</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 4. FLAGSHIP WINSECURE SHOWCASE (5 REAL GUI SCREENSHOTS) ── */}
      <section>
        <FlagshipWinSecureShowcase />
      </section>

      {/* ── 5. PURDUE MODEL & OT ASSESSMENT NAVIGATOR ── */}
      <section>
        <PurdueModelOTVisualizer />
      </section>

      {/* ── 6. FEATURED MISSIONS CONSTELLATION ── */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-purple-500/15 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Mission Archives & Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1 font-sans">
              All Security Tooling Repositories
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs font-mono text-purple-300 hover:text-white flex items-center gap-1 group"
          >
            <span>View All 6 Missions</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((p) => (
            <div
              key={p.slug}
              className="viewport hud-corners rounded-2xl p-6 flex flex-col justify-between group hover:border-purple-400/50 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Meta tags */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="space-tag">{p.category}</span>
                  <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded-full">
                    {p.status}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <Link href={`/projects/${p.slug}`}>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors flex items-center gap-2 font-sans">
                      <span>{p.title}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-purple-400" />
                    </h3>
                  </Link>
                  <p className="text-xs text-purple-300 font-mono mt-1">{p.tagline}</p>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                  {p.description}
                </p>

                {/* Screenshot snippet indicator if exists */}
                {p.screenshots && p.screenshots.length > 0 && (
                  <div className="text-[11px] font-mono text-cyan-400/80 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>Includes {p.screenshots.length} GUI Intelligence Captures</span>
                  </div>
                )}

                {/* Core Stack */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.technologies.core.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom links */}
              <div className="flex items-center justify-between pt-6 mt-4 border-t border-purple-500/10">
                <Link
                  href={`/projects/${p.slug}`}
                  className="text-xs font-mono text-white hover:text-purple-300 font-semibold flex items-center gap-1.5"
                >
                  <span>Mission Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1.5"
                  >
                    <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
                    <span>Repository</span>
                    <ExternalLink className="w-3 h-3 text-slate-600" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. MITRE ATT&CK MATRIX ALIGNMENT ── */}
      <section>
        <MitreAttackMatrix />
      </section>

      {/* ── 8. FLIGHT TRAJECTORY (EXPERIENCE PREVIEW) ── */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-purple-500/15 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              <span>Flight Log & Deployments</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1 font-sans">
              Operational Trajectory
            </h2>
          </div>
          <Link
            href="/experience"
            className="text-xs font-mono text-purple-300 hover:text-white flex items-center gap-1 group"
          >
            <span>Full Flight Log & Education</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="viewport rounded-2xl p-6 sm:p-7 space-y-4 hover:border-purple-500/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-500/10 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-white font-sans">{exp.company}</h3>
                    {exp.current && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                        ACTIVE STATION
                      </span>
                    )}
                  </div>
                  <p className="text-purple-300 text-xs font-mono">{exp.role}</p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs font-mono text-slate-400 block">{exp.period}</span>
                  <span className="text-[11px] text-slate-500 block">{exp.location}</span>
                </div>
              </div>

              <ul className="space-y-2">
                {exp.highlights.slice(0, 2).map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0"></span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.skillsUsed.map((s) => (
                  <span key={s} className="text-[10px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 9. CORE OPERATIONAL DOCTRINE (PHILOSOPHY) ── */}
      <section className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5" />
            <span>Operational Doctrine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1 font-sans">
            Core Security Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {siteConfig.corePrinciples.map((cp, idx) => (
            <div key={idx} className="viewport rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-purple-400">0{idx + 1} //</span>
                <h3 className="text-sm font-bold text-white font-sans">{cp.title}</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {cp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 10. TRANSMISSION UPLINK (CTA) ── */}
      <section className="relative">
        <div className="viewport hud-corners rounded-2xl p-8 sm:p-12 text-center space-y-6 bg-gradient-to-b from-purple-950/20 to-transparent border border-purple-500/30">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>OPEN COMMS CHANNEL</span>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
              Initiate Transmission with Orbital Command
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Available for offensive security engineering, red teaming, OT/IT vulnerability assessment, and security tooling opportunities. Direct communication channels are open.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn-glow px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.email}</span>
            </a>
            <Link
              href="/contact"
              className="btn-glass px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 font-mono"
            >
              <span>Transmission Console →</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
