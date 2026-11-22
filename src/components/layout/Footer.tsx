import React from "react";
import Link from "next/link";
import { ExternalLink, Mail, Award } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-purple-500/10 bg-[#030014]/80 backdrop-blur-sm">
      <div className="border-b border-white/5 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-500">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-purple-300">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block"></span>
            STATION NOMINAL
          </span>
          <span className="text-slate-700">|</span>
          <span className="text-amber-400 flex items-center gap-1"><Award className="w-3 h-3" />ODOO HALL OF FAME</span>
          <span className="text-slate-700">|</span>
          <span className="text-emerald-400 font-semibold">OT ASSESSMENT ACTIVE</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-cyan-400">ABB OT/IT CYBERSEC INTERN</span>
          <span className="text-slate-700">|</span>
          <span className="text-emerald-400">THM: TOP 1%</span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-purple-500/15 border border-purple-500/25 flex items-center justify-center text-purple-300 font-bold text-xs font-mono">KJ</div>
            <span className="font-bold text-white text-sm">KARTAVYA JOSHI</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">Offensive security engineer and tools developer. M.Tech Cyber Security at NFSU. Cybersecurity Intern at ABB.</p>
          <p className="text-[10px] text-slate-600 font-mono">Coordinates: Gandhinagar, Gujarat, India</p>
        </div>
        <div className="space-y-3">
          <h3 className="text-xs font-mono text-purple-300 uppercase tracking-wider">Mission Archives</h3>
          <ul className="space-y-1.5 text-xs text-slate-400">
            <li><Link href="/projects/winsecure" className="hover:text-purple-200 transition-colors">WinSecure</Link></li>
            <li><Link href="/projects/intelcore-osint" className="hover:text-purple-200 transition-colors">IntelCore-OSINT</Link></li>
            <li><Link href="/projects/agneyastra" className="hover:text-purple-200 transition-colors">Agneyastra</Link></li>
            <li><Link href="/projects/malwarescope" className="hover:text-purple-200 transition-colors">MalwareScope</Link></li>
            <li><Link href="/projects/log-analyser" className="hover:text-purple-200 transition-colors">Log Analyser</Link></li>
            <li><Link href="/projects/secura-vault" className="hover:text-purple-200 transition-colors">Secura-Vault</Link></li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="text-xs font-mono text-purple-300 uppercase tracking-wider">Station Map</h3>
          <ul className="space-y-1.5 text-xs text-slate-400">
            <li><Link href="/" className="hover:text-purple-200 transition-colors">Mission Base</Link></li>
            <li><Link href="/projects" className="hover:text-purple-200 transition-colors">All Missions</Link></li>
            <li><Link href="/experience" className="hover:text-purple-200 transition-colors">Flight Log</Link></li>
            <li><Link href="/achievements" className="hover:text-purple-200 transition-colors">Honors</Link></li>
            <li><Link href="/skills" className="hover:text-purple-200 transition-colors">Systems</Link></li>
            <li><Link href="/resume" className="hover:text-purple-200 transition-colors">Personnel File</Link></li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="text-xs font-mono text-purple-300 uppercase tracking-wider">Deep Space Comms</h3>
          <div className="space-y-2 text-xs text-slate-400">
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-1.5 hover:text-purple-200 transition-colors"><Mail className="w-3.5 h-3.5" /><span>{siteConfig.email}</span></a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-purple-200 transition-colors"><span>GitHub</span><ExternalLink className="w-3 h-3" /></a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-purple-200 transition-colors"><span>LinkedIn</span><ExternalLink className="w-3 h-3" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-[10px] font-mono text-slate-600">© 2026 KARTAVYA JOSHI — ORBITAL SECURITY STATION — ZERO TRACKING</div>
    </footer>
  );
}
