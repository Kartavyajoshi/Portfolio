import React from "react";
import Link from "next/link";
import { 
  Shield, 
  Terminal, 
  ArrowRight, 
  FileText, 
  Award, 
  ExternalLink, 
  Briefcase, 
  CheckCircle2, 
  FolderGit2,
  Mail,
  ChevronRight,
  Star
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");

  return (
    <div className="flex flex-col w-full relative">
      {/* Background Grid & Gradient */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none opacity-40 z-0"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial-gradient pointer-events-none z-0"></div>

      {/* Hero Section */}
      <section className="relative z-10 pt-16 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0d1424] border border-[#233552] text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>CYBERSECURITY • VAPT • MALWARE ANALYSIS</span>
            <span className="text-neutral-600 hidden sm:inline">|</span>
            <span className="text-neutral-400 hidden sm:inline">{siteConfig.currentRole}</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-100 font-sans leading-[1.1]">
              Kartavya Joshi
            </h1>
            <p className="font-mono text-base sm:text-xl text-emerald-400 font-bold tracking-wide">
              {siteConfig.role}
            </p>
            <p className="font-mono text-xs text-neutral-400">
              {siteConfig.location} • <span className="text-cyan-400">TryHackMe: Top 1%</span>
            </p>
          </div>

          {/* Professional Narrative Summary from Resume */}
          <p className="text-base sm:text-lg text-neutral-300 font-sans max-w-3xl leading-relaxed">
            {siteConfig.summary}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
            <Link
              href="/projects"
              className="px-5 py-3 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
            >
              <span>Explore Security Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/experience"
              className="px-5 py-3 rounded-lg bg-[#0e1422] border border-[#23324d] hover:border-cyan-500/50 text-neutral-200 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4 text-cyan-400" />
              <span>Experience (ABB & Bitsware)</span>
            </Link>

            <Link
              href="/achievements"
              className="px-5 py-3 rounded-lg bg-[#0e1422] border border-[#23324d] hover:border-amber-500/50 text-neutral-200 hover:text-amber-400 transition-colors flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>Odoo Hall of Fame</span>
            </Link>

            <Link
              href="/resume"
              className="px-5 py-3 rounded-lg bg-[#0e1422] border border-[#23324d] hover:border-neutral-600 text-neutral-300 hover:text-white transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-neutral-400" />
              <span>Resume</span>
            </Link>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-lg bg-[#0e1422] border border-[#23324d] hover:border-cyan-500/50 text-neutral-300 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-14 pt-8 border-t border-[#1a2334] grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b]">
            <div className="text-sm font-extrabold text-amber-400 flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>Hall of Fame</span>
            </div>
            <div className="text-xs text-neutral-300 mt-1 uppercase tracking-wider">Odoo Security Team</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">Responsible Disclosure</div>
          </div>

          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b]">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">36</div>
            <div className="text-xs text-neutral-300 mt-1 uppercase tracking-wider">Subsystems Audited</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">WinSecure Platform</div>
          </div>

          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b]">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">11</div>
            <div className="text-xs text-neutral-300 mt-1 uppercase tracking-wider">OSINT Modules</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">IntelCore Platform</div>
          </div>

          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b]">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">Top 1%</div>
            <div className="text-xs text-neutral-300 mt-1 uppercase tracking-wider">TryHackMe Global</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">Offensive Labs & CTFs</div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#1a2334]">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1">
              GitHub Repositories & Custom Tools
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100 font-sans tracking-tight">
              Security Platforms & Tooling
            </h2>
          </div>
          <Link
            href="/projects"
            className="mt-3 md:mt-0 font-mono text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors"
          >
            <span>View all security projects</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.slug}
              className="bg-[#0c111e] border border-[#1e2a40] hover:border-[#2d3e5e] rounded-xl overflow-hidden flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Visual Screenshot Header if available */}
                {project.screenshots.length > 0 && (
                  <div className="relative h-56 w-full bg-[#070b13] border-b border-[#1a2538] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.screenshots[0].url}
                      alt={project.screenshots[0].caption}
                      className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-102 transition-all duration-300"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 rounded text-[10px] font-mono font-semibold bg-black/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/80 backdrop-blur-md text-neutral-300 border border-neutral-700">
                        {project.category}
                      </span>
                    </div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-neutral-100 group-hover:text-emerald-400 transition-colors font-sans">
                          {project.title}
                        </h3>
                        {project.version && (
                          <span className="text-[11px] font-mono text-neutral-400">
                            {project.version}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-emerald-400/90 mt-1">
                        {project.tagline}
                      </p>
                    </div>
                    {project.screenshots.length === 0 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-400 border border-neutral-800 shrink-0">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-neutral-300 font-sans leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 pt-0 border-t border-[#192437] mt-4 flex items-center justify-between font-mono text-xs">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-400 hover:text-white flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section Snippet */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full bg-[#080c16]/60 border-y border-[#182335]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#1b263b]">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold mb-1 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Experience</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100 font-sans tracking-tight">
              Hands-On Industry VAPT & Threat Modeling
            </h2>
          </div>
          <Link
            href="/experience"
            className="mt-3 md:mt-0 font-mono text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors"
          >
            <span>View complete timeline & education</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="bg-[#0b101d] border border-[#1d293f] p-5 rounded-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-400 font-bold">{exp.company}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-400">
                    {exp.period}
                  </span>
                </div>
                <h3 className="font-bold text-neutral-100 text-base font-sans">
                  {exp.role}
                </h3>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed line-clamp-3">
                  {exp.highlights[0]}
                </p>
              </div>

              <div className="pt-2 border-t border-[#182337] flex flex-wrap gap-1 font-mono text-[10px]">
                {exp.skillsUsed.slice(0, 3).map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-gradient-to-b from-[#0e1526] to-[#090e1a] border border-[#233552] rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
            <Shield className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-100 tracking-tight">
              Looking for a Dedicated Offensive Security Engineer?
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
              Currently interning at ABB and pursuing M.Tech in Cyber Security at NFSU. Open to Red Team, VAPT, and Security Engineering opportunities.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
            <a
              href={`mailto:${siteConfig.primaryEmail}`}
              className="px-6 py-3 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
            >
              <Mail className="w-4 h-4" />
              <span>{siteConfig.primaryEmail}</span>
            </a>

            <Link
              href="/resume"
              className="px-5 py-3 rounded-lg bg-[#121a2c] border border-[#233552] hover:border-neutral-600 text-neutral-300 transition-colors"
            >
              <span>View Resume</span>
            </Link>

            <Link
              href="/contact"
              className="px-5 py-3 rounded-lg bg-[#121a2c] border border-[#233552] hover:border-emerald-500/40 text-neutral-200 transition-colors"
            >
              <span>Contact Page</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
