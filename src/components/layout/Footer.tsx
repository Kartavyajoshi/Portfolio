import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Terminal, 
  FolderGit2, 
  Mail, 
  FileText, 
  ExternalLink,
  Award,
  Briefcase
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="w-full border-t border-[#1b2537] bg-[#070910] text-neutral-400 font-mono text-xs">
      {/* Odoo Hall of Fame & Verified Credential Callout */}
      <div className="border-b border-[#161f30] bg-[#0a0e1a]/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-neutral-300 font-semibold tracking-wide uppercase text-[11px]">
              Odoo Security Hall of Fame
            </span>
            <span className="text-neutral-600 hidden sm:inline">|</span>
            <span className="text-neutral-400 font-sans text-xs">
              Acknowledged by the Odoo Security Team for responsibly disclosing a vulnerability.
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              ISC2 CC Certified
            </span>
            <span className="inline-flex items-center gap-1.5 text-cyan-400">
              <Briefcase className="w-3 h-3" />
              Cybersecurity Intern @ ABB
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1: Bio */}
        <div className="space-y-3 md:col-span-1">
          <div className="font-bold text-neutral-200 text-sm tracking-tight flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>KARTAVYA JOSHI</span>
          </div>
          <p className="text-neutral-400 font-sans text-xs leading-relaxed">
            M.Tech Cyber Security student at NFSU, Gandhinagar. Cybersecurity Intern at ABB. 
            Hands-on VAPT, threat modeling, and original security tool development.
          </p>
          <div className="pt-2 text-[11px] text-neutral-500">
            {siteConfig.location}
          </div>
        </div>

        {/* Col 2: Featured Security Tools */}
        <div className="space-y-3">
          <div className="font-semibold text-neutral-200 uppercase tracking-wider text-[11px]">
            Security Tools & GitHub Repos
          </div>
          <ul className="space-y-2">
            <li>
              <Link href="/projects/winsecure" className="hover:text-emerald-400 transition-colors">
                WinSecure (Windows Auditor)
              </Link>
            </li>
            <li>
              <Link href="/projects/intelcore-osint" className="hover:text-emerald-400 transition-colors">
                IntelCore OSINT Platform
              </Link>
            </li>
            <li>
              <Link href="/projects/agneyastra" className="hover:text-emerald-400 transition-colors">
                Agneyastra (Exploitation)
              </Link>
            </li>
            <li>
              <Link href="/projects/malwarescope" className="hover:text-emerald-400 transition-colors">
                MalwareScope (PE Dissection)
              </Link>
            </li>
            <li>
              <Link href="/projects/log-analyser" className="hover:text-emerald-400 transition-colors">
                Log Analyser (Incident Triage)
              </Link>
            </li>
            <li>
              <Link href="/projects/secura-vault" className="hover:text-emerald-400 transition-colors">
                Secura-Vault (Anti-Forensics)
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Navigation */}
        <div className="space-y-3">
          <div className="font-semibold text-neutral-200 uppercase tracking-wider text-[11px]">
            Navigation
          </div>
          <ul className="space-y-2">
            <li>
              <Link href="/experience" className="hover:text-cyan-400 transition-colors">
                Experience (ABB, Bitsware, SAP)
              </Link>
            </li>
            <li>
              <Link href="/skills" className="hover:text-emerald-400 transition-colors">
                Technical Skills Matrix
              </Link>
            </li>
            <li>
              <Link href="/achievements" className="hover:text-amber-400 transition-colors">
                Odoo Hall of Fame & Honors
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-neutral-200 transition-colors">
                About & Technical Approach
              </Link>
            </li>
            <li>
              <Link href="/resume" className="hover:text-emerald-400 transition-colors">
                ATS & Printable Resume
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Verified Direct Connect */}
        <div className="space-y-3">
          <div className="font-semibold text-neutral-200 uppercase tracking-wider text-[11px]">
            Direct Verification
          </div>
          <ul className="space-y-2">
            <li>
              <a 
                href={`mailto:${siteConfig.primaryEmail}`}
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors text-neutral-300"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span className="truncate">{siteConfig.primaryEmail}</span>
              </a>
            </li>
            <li>
              <a 
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>GitHub @kartavyajoshi</span>
                <ExternalLink className="w-2.5 h-2.5 text-neutral-600" />
              </a>
            </li>
            <li>
              <a 
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                <span>LinkedIn Profile</span>
              </a>
            </li>
            <li>
              <span className="text-amber-400 font-semibold block text-[11px] pt-1">
                TryHackMe: Top 1% Globally
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Sub-footer Copyright */}
      <div className="border-t border-[#161f30] py-6 px-4 sm:px-6 lg:px-8 text-center text-neutral-500 text-[11px]">
        <p>© 2026 Kartavya Joshi. Built with Next.js, TypeScript & Tailwind CSS.</p>
      </div>
    </footer>
  );
}
