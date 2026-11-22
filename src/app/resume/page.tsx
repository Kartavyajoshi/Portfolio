"use client";

import React from "react";
import Link from "next/link";
import { Printer, Mail, ArrowLeft, Download, FileText, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-6">
      
      {/* ── TOP CONTROLS (Hidden during print) ── */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/15">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-purple-300 text-sm font-mono group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Return to Mission Base</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handlePrint}
            className="btn-glow px-4 py-2 rounded-xl text-xs font-mono font-medium flex items-center gap-2"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save as PDF</span>
          </button>

          <a
            href={`mailto:${siteConfig.email}`}
            className="btn-glass px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white flex items-center gap-2"
          >
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>Dispatch Inquiries</span>
          </a>
        </div>
      </div>

      {/* ── RESUME SHEET CONTAINER ── */}
      <div className="viewport rounded-2xl p-6 sm:p-12 space-y-8 print:p-0 print:border-none print:bg-white print:text-black">
        
        {/* Header */}
        <div className="border-b border-purple-500/20 print:border-black/30 pb-6 text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white print:text-black tracking-tight font-sans">
            Kartavya Joshi
          </h1>
          <p className="text-purple-300 print:text-neutral-800 text-sm font-mono font-semibold">
            Cybersecurity | VAPT & Penetration Testing | Malware Analysis
          </p>
          <div className="text-xs text-slate-400 print:text-neutral-700 flex flex-wrap items-center justify-center gap-3 pt-1 font-mono">
            <span>Gandhinagar, Gujarat, India</span>
            <span>•</span>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white print:text-black underline">
              {siteConfig.email}
            </a>
            <span>•</span>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:text-white print:text-black underline">
              linkedin.com/in/kartavyajoshi
            </a>
            <span>•</span>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:text-white print:text-black underline">
              github.com/kartavyajoshi
            </a>
            <span>•</span>
            <span className="text-amber-400 print:text-black font-semibold">TryHackMe: Top 1%</span>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Summary
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 print:text-neutral-800 leading-relaxed font-sans">
            M.Tech Cyber Security student at NFSU with hands-on experience in penetration testing, vulnerability assessment, and malware analysis. I build my own security tools (an exploitation framework, a malware analysis platform, and a log triage tool) and currently work on VAPT and threat modeling as an intern at ABB. Holder of ISC2 CC and the Google Cybersecurity certificate, with a paper accepted at IEEE DRAS 2026 and an acknowledgement in the Odoo Security Hall of Fame.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-xs sm:text-sm text-slate-300 print:text-neutral-800 font-sans">
            <div>
              <strong className="text-white print:text-black">• Offensive Security & OT Assessment:</strong> OT/ICS assessment, VAPT, exploitation, post-exploitation, privilege escalation, industrial threat modeling
            </div>
            <div>
              <strong className="text-white print:text-black">• Security Tools:</strong> Metasploit, Burp Suite, Nessus, OpenVAS, Nmap, Wireshark, Hydra, Nikto, Gobuster
            </div>
            <div>
              <strong className="text-white print:text-black">• Malware Analysis & Forensics:</strong> Static analysis, PE inspection, YARA rules, IOC extraction, Autopsy
            </div>
            <div>
              <strong className="text-white print:text-black">• SOC & Frameworks:</strong> Splunk, Wazuh, SIEM, IDS/IPS, MITRE ATT&CK, OWASP Top 10, CVE/CWE, incident response, log analysis
            </div>
            <div>
              <strong className="text-white print:text-black">• OSINT:</strong> Shodan, VirusTotal, WHOIS, WAF detection
            </div>
            <div>
              <strong className="text-white print:text-black">• Programming:</strong> Python, Bash, SQL, JavaScript
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Experience
          </h2>

          {/* ABB */}
          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">Cybersecurity Intern (OT & IT Assessment), ABB</span>
              <span className="text-purple-300 print:text-neutral-700">Jul 2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Conduct OT (Operational Technology) assessment, VAPT, and threat modeling across industrial automation and enterprise architectures, ranking weaknesses by risk.</li>
              <li>Assess industrial control devices and OT gateways against unauthorized command execution and lateral movement; build automated Python testing scripts.</li>
            </ul>
          </div>

          {/* Bitsware */}
          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">Cyber Resilience Intern, Bitsware, Ahmedabad (Hybrid)</span>
              <span className="text-purple-300 print:text-neutral-700">Apr 2025 – Oct 2025</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Ran VAPT on a live ASP.NET/C# ERP platform and fixed the code-level vulnerabilities found, shrinking its attack surface.</li>
              <li>Built Single Sign-On (SSO) login and tightened session management to close session hijacking gaps across user workflows.</li>
            </ul>
          </div>

          {/* SAP / Edunet */}
          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">AI/ML Intern, Edunet Foundation, SAP Code Unnati (GTU), Ahmedabad</span>
              <span className="text-purple-300 print:text-neutral-700">Jan 2025 – Apr 2025</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Built IMSS, a real-time incident detection system using Python, TensorFlow, and computer vision, reaching 92% detection accuracy.</li>
            </ul>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Projects
          </h2>

          {/* WinSecure */}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">WinSecure – Windows Security Configuration Auditing & Hardening Platform</span>
              <span className="text-purple-300 print:text-neutral-700">2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Built 100% offline, read-only Windows configuration auditing platform evaluating 36 operating system subsystems, Bayesian attack paths, blast radius scores, and CISA Zero Trust maturity ratings.</li>
              <li>Generated syntax-validated automated PowerShell remediation scripts and SIEM NDJSON streaming integration.</li>
            </ul>
          </div>

          {/* Agneyastra */}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">Agneyastra – Cross-Platform Exploitation Framework</span>
              <span className="text-purple-300 print:text-neutral-700">2025 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Built a framework that automates exploitation on Linux, Windows, and Android; tested end to end (payload delivery and execution) against Metasploitable2 and Android 7.</li>
              <li>Wrote modular post-exploitation features: privilege escalation, persistence, lateral movement, credential harvesting, and anti-forensics (log wiping, artifact cleanup, memory-resident execution).</li>
            </ul>
          </div>

          {/* MalwareScope */}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">MalwareScope – Malware Analysis Platform</span>
              <span className="text-purple-300 print:text-neutral-700">2025 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Built a desktop malware analysis tool with a PE explorer, behavior and IOC analyzer, control-flow graph viewer, disassembler, hex inspector, strings extractor, and AI-generated threat summaries.</li>
            </ul>
          </div>

          {/* Log Analyser */}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">Log Analyser – Log Triage & Anomaly Detection Tool</span>
              <span className="text-purple-300 print:text-neutral-700">2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Wrote a log parsing engine for system and application logs that flags anomalies and correlates suspicious patterns to speed up incident triage.</li>
            </ul>
          </div>

          {/* IntelCore-OSINT */}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-white print:text-black">IntelCore-OSINT – Passive Reconnaissance Platform</span>
              <span className="text-purple-300 print:text-neutral-700">2025 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-neutral-800 font-sans">
              <li>Engineered asynchronous intelligence gathering tool querying Shodan, VirusTotal, and DNS forensics across 11 modules without direct target packets.</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="space-y-3">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Education
          </h2>
          <div className="space-y-2 text-xs sm:text-sm font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-white print:text-black">
                M.Tech in Cyber Security, National Forensic Sciences University (NFSU), Gandhinagar
              </span>
              <span className="text-purple-300 print:text-neutral-700">Aug 2025 – Jul 2027</span>
            </div>
            <div className="text-slate-400 print:text-neutral-800 text-xs">
              Current CPI: 8.95 / 10.0
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-1">
              <span className="font-bold text-white print:text-black">
                B.E. in Computer Science & Engineering, New LJ Institute of Engineering & Technology (GTU)
              </span>
              <span className="text-purple-300 print:text-neutral-700">Graduated May 2025</span>
            </div>
            <div className="text-slate-400 print:text-neutral-800 text-xs">
              CGPA: 9.60 / 10.0
            </div>
          </div>
        </div>

        {/* Publication */}
        <div className="space-y-1.5">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Publication
          </h2>
          <div className="text-xs sm:text-sm text-slate-300 print:text-neutral-800 font-sans">
            • <strong className="text-white print:text-black">SAFER: An Evidence-Based Forensic Approach for Cyber-Physical Systems</strong>, IEEE DRAS 2026 (accepted, not yet published).
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-purple-400 print:text-black font-mono font-bold border-b border-purple-500/20 print:border-black/30 pb-1">
            Certifications & Achievements
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300 print:text-neutral-800 font-sans">
            <li><strong className="text-white print:text-black">ISC2 Certified in Cybersecurity (CC)</strong>, ISC2 (Aug 2024 – Aug 2027)</li>
            <li><strong className="text-white print:text-black">Google Cybersecurity Professional Certificate</strong>, Google / Coursera, 2024 (SIEM, IDS/IPS, Python, Linux, SQL, incident response)</li>
            <li><strong className="text-white print:text-black">Odoo Security Hall of Fame</strong>, acknowledged by the Odoo Security Team for responsibly disclosing a vulnerability</li>
            <li><strong className="text-white print:text-black">TryHackMe: Top 1%</strong> worldwide ranking</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
