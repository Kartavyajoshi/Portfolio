import React from "react";
import Link from "next/link";
import { Terminal, ExternalLink, Award, Briefcase, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-800 bg-black text-neutral-400 font-mono text-xs">
      {/* Vim/Tmux Status Line */}
      <div className="bg-neutral-950 border-b border-neutral-900 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="bg-emerald-500 text-black px-1.5 py-0.2 font-bold">NORMAL</span>
          <span className="text-neutral-500">master*</span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-400">utf-8[unix]</span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-400">100%</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-amber-400 flex items-center gap-1">
            <Award className="w-3 h-3" />
            ODOO: HALL_OF_FAME
          </span>
          <span className="text-cyan-400 flex items-center gap-1">
            <Briefcase className="w-3 h-3" />
            ABB: CYBER_INTERN
          </span>
          <span className="text-emerald-400">THM: TOP 1%</span>
        </div>
      </div>

      {/* Main Terminal Directory */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Col 1: Identity & Station Info */}
        <div className="space-y-2">
          <p className="text-white font-bold flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>KARTAVYA_JOSHI</span>
          </p>
          <p className="text-neutral-500 text-[11px] leading-relaxed">
            Offensive security engineer and tools developer. M.Tech Cyber Security at NFSU Gandhinagar.
            Cybersecurity Intern at ABB.
          </p>
          <p className="text-neutral-600 text-[10px]">
            STATION_ID: KJ-SEC-STATION-2026 // INDIA
          </p>
        </div>

        {/* Col 2: Pushed Tools Directory */}
        <div className="space-y-2">
          <p className="text-white font-bold text-[11px]">DIR: /projects</p>
          <ul className="space-y-1 text-[11px] text-neutral-400">
            <li><Link href="/projects/winsecure" className="hover:text-emerald-400">winsecure/ (Windows Hardener)</Link></li>
            <li><Link href="/projects/intelcore-osint" className="hover:text-emerald-400">intelcore-osint/ (OSINT Framework)</Link></li>
            <li><Link href="/projects/agneyastra" className="hover:text-emerald-400">agneyastra/ (VAPT Automation)</Link></li>
            <li><Link href="/projects/malwarescope" className="hover:text-emerald-400">malwarescope/ (PE Dissector)</Link></li>
            <li><Link href="/projects/log-analyser" className="hover:text-emerald-400">log-analyser/ (Forensic Triage)</Link></li>
            <li><Link href="/projects/secura-vault" className="hover:text-emerald-400">secura-vault/ (AES-256 Vault)</Link></li>
          </ul>
        </div>

        {/* Col 3: Navigation Routes */}
        <div className="space-y-2">
          <p className="text-white font-bold text-[11px]">SYS: /routes</p>
          <ul className="space-y-1 text-[11px] text-neutral-400">
            <li><Link href="/" className="hover:text-emerald-400">0: overview</Link></li>
            <li><Link href="/projects" className="hover:text-emerald-400">1: projects (all tools)</Link></li>
            <li><Link href="/experience" className="hover:text-emerald-400">2: experience (ABB & Bitsware)</Link></li>
            <li><Link href="/achievements" className="hover:text-emerald-400">3: achievements (Odoo & IEEE)</Link></li>
            <li><Link href="/skills" className="hover:text-emerald-400">4: skills (competency matrix)</Link></li>
            <li><Link href="/resume" className="hover:text-emerald-400">5: resume (ATS / print view)</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400">6: contact (secure dispatch)</Link></li>
          </ul>
        </div>

        {/* Col 4: Verified Channels */}
        <div className="space-y-2">
          <p className="text-white font-bold text-[11px]">NET: /dispatch</p>
          <ul className="space-y-1 text-[11px] text-neutral-400">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white flex items-center gap-1 text-emerald-400">
                <Mail className="w-3 h-3" />
                <span>{siteConfig.email}</span>
              </a>
            </li>
            <li>
              <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                <span>GitHub Profile</span>
                <ExternalLink className="w-2.5 h-2.5 text-neutral-500" />
              </a>
            </li>
            <li>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-2.5 h-2.5 text-neutral-500" />
              </a>
            </li>
            <li className="pt-2 text-[10px] text-neutral-600">
              [PRIVACY: Mobile number omitted from all public endpoints]
            </li>
          </ul>
        </div>
      </div>

      {/* Terminal Bottom Bar */}
      <div className="border-t border-neutral-900 py-3 px-4 text-center text-neutral-600 text-[10px]">
        <span>© 2026 KARTAVYA JOSHI — OFFENSIVE SECURITY WORKSTATION // PURE MONOSPACE // ZERO TRACKING</span>
      </div>
    </footer>
  );
}
