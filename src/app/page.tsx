import React from "react";
import Link from "next/link";
import { 
  Terminal, 
  ExternalLink, 
  Award, 
  Briefcase, 
  FileText, 
  FolderGit2, 
  ShieldAlert, 
  Check, 
  CornerDownRight,
  ArrowRight
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { InteractiveShell } from "@/components/terminal/InteractiveShell";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* 1. System MOTD / Terminal Banner */}
      <div className="border border-neutral-800 bg-black p-4 space-y-3">
        <div className="text-neutral-500 text-[11px] flex flex-wrap items-center justify-between border-b border-neutral-900 pb-2">
          <span>HOST: offensive-workstation</span>
          <span>UPTIME: 99.98%</span>
          <span className="text-emerald-400">STATUS: READY_FOR_DISPATCH</span>
        </div>

        <div className="space-y-1">
          <h1 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
            KARTAVYA JOSHI
          </h1>
          <p className="text-emerald-400 font-bold text-xs sm:text-sm">
            {siteConfig.role}
          </p>
          <p className="text-neutral-400 text-xs max-w-4xl pt-1 leading-relaxed">
            {siteConfig.summary}
          </p>
        </div>

        {/* Dense Metas Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-neutral-900 text-[11px]">
          <div>
            <span className="text-neutral-600 block">CURRENT_POST:</span>
            <span className="text-neutral-200">Cybersecurity Intern @ ABB</span>
          </div>
          <div>
            <span className="text-neutral-600 block">ACADEMIC_BASE:</span>
            <span className="text-neutral-200">NFSU M.Tech (CPI: 8.95)</span>
          </div>
          <div>
            <span className="text-neutral-600 block">HONORS:</span>
            <span className="text-amber-400">Odoo Security Hall of Fame</span>
          </div>
          <div>
            <span className="text-neutral-600 block">THM_RANK:</span>
            <span className="text-cyan-400">Top 1% Global</span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Terminal Workstation Shell */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-neutral-500 px-1">
          <span className="text-neutral-400 font-bold flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>INTERACTIVE SHELL BUFFER</span>
          </span>
          <span>[CLICK BUTTONS OR TYPE COMMANDS]</span>
        </div>
        <InteractiveShell />
      </div>

      {/* 3. Official Security Advisory: Odoo Security Hall of Fame */}
      <div className="border border-amber-500/50 bg-amber-950/10 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-2">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-black px-1.5 py-0.2 font-bold text-[10px]">
              ADVISORY_ACK
            </span>
            <span className="text-amber-400 font-bold text-xs sm:text-sm">
              ODOO SECURITY HALL OF FAME INDUCTION
            </span>
          </div>
          <span className="text-[11px] text-amber-500/80">RESPONSIBLE DISCLOSURE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] text-neutral-300">
          <div>
            <span className="text-neutral-500 block">RESEARCHER:</span>
            <span className="text-white font-bold">Kartavya Joshi</span>
          </div>
          <div>
            <span className="text-neutral-500 block">ORGANIZATION:</span>
            <span className="text-neutral-200">Odoo S.A. Security Engineering</span>
          </div>
          <div>
            <span className="text-neutral-500 block">ASSESSMENT_TARGET:</span>
            <span className="text-neutral-200">Web Application Vulnerability Discovery</span>
          </div>
        </div>

        <p className="text-neutral-400 text-xs leading-relaxed">
          Formally acknowledged and listed on the Odoo Security Hall of Fame following the responsible disclosure 
          and coordinated remediation of security vulnerabilities affecting Odoo systems.
        </p>

        <div className="pt-1 flex items-center gap-3 text-[11px]">
          <Link
            href="/achievements"
            className="px-2.5 py-1 bg-amber-500 text-black font-bold hover:bg-amber-400 transition-colors inline-flex items-center gap-1"
          >
            <span>Read Hall of Fame Record</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
          <a
            href="https://www.odoo.com"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-400 hover:text-white underline"
          >
            Vendor Portal ↗
          </a>
        </div>
      </div>

      {/* 4. Verified GitHub Security Tools (Dense Table) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold text-sm">/usr/bin/security-tools</span>
            <span className="text-neutral-600 text-xs">({projects.length} verified repositories)</span>
          </div>
          <Link href="/projects" className="text-neutral-400 hover:text-white text-xs underline">
            View full directory (/projects) ↗
          </Link>
        </div>

        {/* Tabular Directory View */}
        <div className="border border-neutral-800 bg-black overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-950 text-neutral-500 text-[11px]">
                <th className="py-2 px-3">TOOL / REPO</th>
                <th className="py-2 px-3">SECURITY DOMAIN</th>
                <th className="py-2 px-3 hidden md:table-cell">CORE ENGINE</th>
                <th className="py-2 px-3 hidden sm:table-cell">STATUS</th>
                <th className="py-2 px-3 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900">
              {projects.map((p, idx) => (
                <tr key={p.slug} className="hover:bg-neutral-950 transition-colors">
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span className="text-neutral-600 text-[10px]">0{idx + 1}</span>
                      <Link href={`/projects/${p.slug}`} className="hover:text-emerald-400 hover:underline">
                        {p.title}
                      </Link>
                      {p.screenshots && p.screenshots.length > 0 && (
                        <span className="px-1 py-0.2 bg-emerald-950 border border-emerald-600/40 text-emerald-400 text-[9px]">
                          {p.screenshots.length} SS
                        </span>
                      )}
                    </div>
                    <div className="text-neutral-400 text-[11px] line-clamp-1">{p.tagline}</div>
                  </td>
                  <td className="py-2.5 px-3 text-neutral-300 text-[11px]">
                    <span className="text-emerald-400">[{p.category}]</span>
                  </td>
                  <td className="py-2.5 px-3 hidden md:table-cell text-neutral-400 text-[11px]">
                    {p.technologies.core.slice(0, 3).join(", ")}
                  </td>
                  <td className="py-2.5 px-3 hidden sm:table-cell text-neutral-400 text-[11px]">
                    <span className="text-neutral-500">[{p.status}]</span>
                  </td>
                  <td className="py-2.5 px-3 text-right shrink-0">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="px-2 py-0.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white text-[10px]"
                      >
                        Inspect
                      </Link>
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2 py-0.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-emerald-400 hover:border-emerald-400 text-[10px]"
                        >
                          Repo ↗
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. WinSecure GUI Visual Callout */}
      <div className="border border-neutral-800 bg-neutral-950/60 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">[BUFFER_PREVIEW: WINSECURE]</span>
            <span className="text-neutral-400 text-xs">Windows Hardening Cockpit & Compliance Engine</span>
          </div>
          <Link
            href="/projects/winsecure"
            className="text-emerald-400 hover:underline text-xs"
          >
            Inspect 5 Verified Screenshots ↗
          </Link>
        </div>
        <p className="text-neutral-500 text-[11px] leading-relaxed">
          Includes full desktop GUI audits across CIS Benchmarks, Auditpol, Registry Hardening, Attack Surface Reduction (ASR), 
          and BitLocker configurations with real-time automated PowerShell remediation scripts.
        </p>
      </div>

      {/* 6. Operational Experience Log (/var/log/career.log) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
          <span className="text-white font-bold text-sm">/var/log/experience.log</span>
          <Link href="/experience" className="text-neutral-400 hover:text-white text-xs underline">
            View full log (/experience) ↗
          </Link>
        </div>

        <div className="border border-neutral-800 bg-black divide-y divide-neutral-900">
          {experiences.map((exp) => (
            <div key={exp.company} className="p-3.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{exp.company}</span>
                  <span className="text-neutral-600">|</span>
                  <span className="text-emerald-400">{exp.role}</span>
                </div>
                <div className="text-neutral-500">
                  [{exp.period}] • {exp.location}
                </div>
              </div>

              <ul className="space-y-1 text-neutral-400 text-[11px] pl-3 border-l border-neutral-800">
                {exp.highlights.slice(0, 2).map((h, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500 shrink-0">&gt;</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Quick System Actions */}
      <div className="pt-2 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-neutral-500">
        <div>
          <span>DISPATCH: </span>
          <a href={`mailto:${siteConfig.email}`} className="text-white underline hover:text-emerald-400">
            {siteConfig.email}
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/resume" className="text-neutral-300 hover:text-white underline">
            [Open ATS / Printable Resume]
          </Link>
          <Link href="/contact" className="text-emerald-400 hover:underline">
            [Send Direct Message]
          </Link>
        </div>
      </div>
    </div>
  );
}
