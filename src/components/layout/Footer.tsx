import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="no-print relative z-10 w-full border-t border-[var(--border)] bg-[var(--surface)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center font-bold text-xs">
              KJ
            </div>
            <span className="font-bold text-[var(--ink)] tracking-tight">
              Kartavya Joshi
            </span>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            Offensive Security Engineer &amp; Tool Developer. M.Tech Cyber Security at NFSU. OT &amp; IT VAPT Intern at ABB.
          </p>
          <p className="text-xs text-[var(--ink-muted)]">
            Gandhinagar / Bengaluru, India
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[var(--ink)] uppercase tracking-wider">
            GitHub Projects
          </h3>
          <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
            <li>
              <a href="https://github.com/Kartavyajoshi/WINSECURE" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors">
                <span>WinSecure</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://github.com/Kartavyajoshi/Heuresis-AI-pentest" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors">
                <span>Heuresis</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://github.com/Kartavyajoshi/IntelCore-OSINT" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors">
                <span>IntelCore OSINT</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://github.com/Kartavyajoshi/MALWARE-ANALYZER" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors">
                <span>MalwareScope (MALWARE-ANALYZER)</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://github.com/Kartavyajoshi/Log-Analyser" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors">
                <span>Log Analyser</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://github.com/Kartavyajoshi/Secura-Vault" target="_blank" rel="noreferrer" className="hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors">
                <span>Secura-Vault</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[var(--ink)] uppercase tracking-wider">
            Portfolio Pages
          </h3>
          <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
            <li><Link href="/" className="hover:text-[var(--accent)] transition-colors">Overview</Link></li>
            <li><Link href="/projects" className="hover:text-[var(--accent)] transition-colors">All Projects</Link></li>
            <li><Link href="/experience" className="hover:text-[var(--accent)] transition-colors">Experience &amp; Education</Link></li>
            <li><Link href="/achievements" className="hover:text-[var(--accent)] transition-colors">Recognition &amp; Research</Link></li>
            <li><Link href="/skills" className="hover:text-[var(--accent)] transition-colors">Skills &amp; Toolchain</Link></li>
            <li><Link href="/resume" className="hover:text-[var(--accent)] transition-colors">Resume (Print / PDF)</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[var(--ink)] uppercase tracking-wider">
            Contact &amp; Profiles
          </h3>
          <div className="space-y-2 text-xs text-[var(--ink-secondary)]">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <p className="text-[11px] text-[var(--ink-muted)] pt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Phone omitted for privacy</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] px-4 sm:px-6 py-4 bg-[var(--surface-subtle)]/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>© 2026 Kartavya Joshi</span>
          <span>Odoo Security Hall of Fame · IEEE DRAS 2026 · ISC2 CC</span>
        </div>
      </div>
    </footer>
  );
}
