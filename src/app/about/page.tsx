import React from "react";
import Link from "next/link";
import { Terminal, ExternalLink, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* Dossier Header */}
      <div className="border border-neutral-800 bg-black p-4 space-y-2">
        <div className="text-neutral-500 text-[11px] flex items-center justify-between border-b border-neutral-900 pb-2">
          <span>OPERATOR_DOSSIER: /etc/security_profile.dossier</span>
          <span className="text-emerald-400">STATUS: VERIFIED</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          ABOUT KARTAVYA JOSHI
        </h1>
        <p className="text-emerald-400 font-bold text-xs">
          {siteConfig.role}
        </p>
        <p className="text-neutral-500 text-[11px]">
          {siteConfig.location} • <span className="text-cyan-400">TryHackMe: Top 1% Global</span>
        </p>
      </div>

      {/* Narrative Section */}
      <div className="border border-neutral-800 bg-black p-5 space-y-4 text-neutral-300 text-xs sm:text-sm leading-relaxed">
        <h2 className="text-white font-bold text-xs border-b border-neutral-900 pb-2">
          TECHNICAL PROFILE & BACKGROUND
        </h2>
        <p>
          I am an M.Tech Cyber Security engineer at the <strong>National Forensic Sciences University (NFSU)</strong> in Gandhinagar, 
          currently serving as a <strong>Cybersecurity Intern at ABB</strong> in Bangalore. My daily operational work centers on vulnerability assessment, 
          penetration testing (VAPT), threat modeling, and security architecture evaluation across enterprise and industrial control infrastructures.
        </p>

        <p>
          My engineering philosophy is rooted in building original offensive security tools from the ground up. Rather than treating scanners as black boxes, 
          I develop custom tooling:
        </p>

        <ul className="space-y-1.5 pl-3 border-l border-neutral-800 text-xs text-neutral-400">
          <li>
            <strong className="text-white">WinSecure:</strong> Windows hardening, registry security, and CIS Benchmark audit engine with PowerShell remediation.
          </li>
          <li>
            <strong className="text-white">IntelCore-OSINT:</strong> Modular reconnaissance framework aggregating threat intelligence across DNS, Whois, Shodan, and endpoints.
          </li>
          <li>
            <strong className="text-white">Agneyastra:</strong> Automated VAPT orchestration framework for network reconnaissance and attack-surface mapping.
          </li>
          <li>
            <strong className="text-white">MalwareScope:</strong> PE header dissection, import address table parsing, and static capability detection.
          </li>
        </ul>

        <p>
          I have been formally inducted into the <strong>Odoo Security Hall of Fame</strong> following coordinated vulnerability disclosure, 
          hold the <strong>ISC2 Certified in Cybersecurity (CC)</strong> and <strong>Google Cybersecurity Professional Certificate</strong>, 
          and co-authored cyber-physical security research accepted at <strong>IEEE DRAS 2026</strong>.
        </p>
      </div>

      {/* Engineering Principles */}
      <div className="border border-neutral-800 bg-black p-4 space-y-3">
        <h2 className="text-white font-bold text-xs border-b border-neutral-900 pb-2">
          OPERATIONAL PRINCIPLES
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {siteConfig.corePrinciples.map((p, idx) => (
            <div key={idx} className="border border-neutral-900 bg-neutral-950 p-2.5 space-y-1">
              <span className="text-emerald-400 font-bold block">[0{idx + 1}] {p.title}</span>
              <p className="text-neutral-400 text-[11px] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500">
        <Link href="/projects" className="text-neutral-400 hover:text-white underline">
          &lt;-- /projects (Verified Security Tools)
        </Link>
        <Link href="/contact" className="text-emerald-400 hover:underline">
          /contact (Secure Dispatch) --&gt;
        </Link>
      </div>
    </div>
  );
}
