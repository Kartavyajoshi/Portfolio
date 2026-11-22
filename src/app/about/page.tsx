import React from "react";
import Link from "next/link";
import { User, Shield, Terminal, ArrowRight, ExternalLink, Award, FileText, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function AboutPage() {
  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-12">
      
      {/* ── 1. HEADER ── */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-purple-400 twinkle"></span>
          <span>OPERATOR DOSSIER // CLEARANCE: VERIFIED</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          Commander Dossier
        </h1>
        <p className="text-purple-300 font-mono text-sm">
          {siteConfig.name} — {siteConfig.role}
        </p>
        <p className="text-slate-400 text-xs font-mono">
          Location: {siteConfig.location} • TryHackMe: {siteConfig.tryhackme}
        </p>
      </div>

      {/* ── 2. BIOGRAPHICAL NARRATIVE ── */}
      <div className="viewport hud-corners rounded-2xl p-6 sm:p-10 space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
        <div className="scanner-line"></div>
        <div className="border-b border-purple-500/15 pb-4">
          <h2 className="text-lg font-bold text-white font-sans uppercase tracking-wide">
            Technical Background & Trajectory
          </h2>
        </div>

        <p>
          I am an M.Tech Cyber Security engineer at the <strong className="text-white">National Forensic Sciences University (NFSU)</strong> in Gandhinagar, 
          currently serving as a <strong className="text-white">Cybersecurity Intern at ABB</strong> in Bangalore. My day-to-day work centers on vulnerability assessment, 
          penetration testing (VAPT), threat modeling, and security architecture evaluation across enterprise networks and industrial control infrastructures.
        </p>

        <p>
          My engineering philosophy is rooted in building original offensive security tools from the ground up. Rather than treating scanners as black boxes, 
          I deconstruct attack surfaces and write custom tooling:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
          <div className="viewport rounded-xl p-3.5 space-y-1 bg-white/[0.02]">
            <span className="text-white font-bold block font-sans">WinSecure</span>
            <span className="text-slate-400 block leading-relaxed">Windows hardening, registry security, and CIS Benchmark audit engine with PowerShell remediation.</span>
          </div>
          <div className="viewport rounded-xl p-3.5 space-y-1 bg-white/[0.02]">
            <span className="text-white font-bold block font-sans">IntelCore-OSINT</span>
            <span className="text-slate-400 block leading-relaxed">Passive reconnaissance platform aggregating threat intelligence across DNS, Whois, Shodan, and endpoints.</span>
          </div>
          <div className="viewport rounded-xl p-3.5 space-y-1 bg-white/[0.02]">
            <span className="text-white font-bold block font-sans">Agneyastra</span>
            <span className="text-slate-400 block leading-relaxed">Automated VAPT orchestration framework for network reconnaissance and attack-surface mapping.</span>
          </div>
          <div className="viewport rounded-xl p-3.5 space-y-1 bg-white/[0.02]">
            <span className="text-white font-bold block font-sans">MalwareScope</span>
            <span className="text-slate-400 block leading-relaxed">PE header dissection, import address table parsing, Shannon section entropy, and static capability detection.</span>
          </div>
        </div>

        <p className="pt-2">
          I have been formally inducted into the <strong className="text-amber-300">Odoo Security Hall of Fame</strong> following coordinated vulnerability disclosure, 
          hold the <strong className="text-cyan-300">ISC2 Certified in Cybersecurity (CC)</strong> and <strong className="text-cyan-300">Google Cybersecurity Professional Certificate</strong>, 
          and co-authored cyber-physical forensic research accepted at <strong className="text-purple-300">IEEE DRAS 2026</strong>.
        </p>
      </div>

      {/* ── 3. OPERATIONAL PRINCIPLES ── */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-white tracking-tight font-sans uppercase flex items-center gap-2">
          <Shield className="w-4 h-4 text-purple-400" />
          <span>Operational Doctrine</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {siteConfig.corePrinciples.map((cp, idx) => (
            <div key={idx} className="viewport rounded-xl p-5 space-y-2">
              <span className="text-xs font-mono text-purple-400 block">0{idx + 1} //</span>
              <h3 className="text-sm font-bold text-white font-sans">{cp.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{cp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 4. COMMS / RESUME NAV ── */}
      <div className="viewport rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white font-sans">Explore Further Documents</h3>
          <p className="text-xs text-slate-400">View the ATS-ready personnel file or send an interstellar transmission.</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/resume"
            className="btn-glass px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Personnel File</span>
          </Link>
          <Link
            href="/contact"
            className="btn-glow px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Comms Channel →</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
