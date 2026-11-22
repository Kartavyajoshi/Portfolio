"use client";

import React from "react";
import Link from "next/link";
import { 
  Printer, 
  Mail, 
  ExternalLink, 
  ArrowLeft
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
      {/* Top Controls (Hidden during print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1c273c]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3 font-mono text-xs">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors flex items-center gap-2 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>

          <a
            href={`mailto:${siteConfig.primaryEmail}`}
            className="px-4 py-2 rounded-lg bg-[#0e1422] border border-[#23324d] text-neutral-200 hover:text-emerald-400 transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>Contact Kartavya</span>
          </a>
        </div>
      </div>

      {/* Printable Resume Sheet Container */}
      <div className="bg-[#0b101c] border border-[#1d293f] print:border-none print:bg-white print:text-black p-8 sm:p-12 rounded-2xl print:p-0 space-y-6 font-sans">
        
        {/* Header */}
        <div className="border-b border-[#1d293f] print:border-black/20 pb-4 text-center space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-black text-neutral-100 print:text-black tracking-tight">
            Kartavya Joshi
          </h1>
          <p className="text-emerald-400 print:text-neutral-800 font-mono text-xs sm:text-sm font-semibold">
            Cybersecurity | VAPT & Penetration Testing | Malware Analysis
          </p>
          <div className="text-xs font-mono text-neutral-400 print:text-neutral-700 flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
            <span>Gandhinagar, Gujarat, India</span>
            <span>•</span>
            <a href={`mailto:${siteConfig.primaryEmail}`} className="hover:underline">
              {siteConfig.primaryEmail}
            </a>
            <span>•</span>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
              linkedin.com/in/kartavyajoshi
            </a>
            <span>•</span>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:underline">
              github.com/kartavyajoshi
            </a>
            <span>•</span>
            <span className="text-amber-400 print:text-black font-semibold">TryHackMe: Top 1%</span>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-1.5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            SUMMARY
          </h2>
          <p className="text-xs sm:text-[13px] text-neutral-300 print:text-neutral-800 leading-relaxed font-sans">
            M.Tech Cyber Security student at NFSU with hands-on experience in penetration testing, vulnerability assessment, and malware analysis. I build my own security tools (an exploitation framework, a malware analysis platform, and a log triage tool) and currently work on VAPT and threat modeling as an intern at ABB. Holder of ISC2 CC and the Google Cybersecurity certificate, with a paper accepted at IEEE DRAS 2026 and an acknowledgement in the Odoo Security Hall of Fame.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="space-y-1.5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            TECHNICAL SKILLS
          </h2>
          <div className="space-y-1 text-xs sm:text-[12.5px] font-sans text-neutral-300 print:text-neutral-800">
            <div>
              <strong>• Offensive Security:</strong> VAPT, exploitation, post-exploitation, privilege escalation, threat modeling
            </div>
            <div>
              <strong>• Security Tools:</strong> Metasploit, Burp Suite, Nessus, OpenVAS, Nmap, Wireshark, Hydra, Nikto, Gobuster
            </div>
            <div>
              <strong>• Malware Analysis & Forensics:</strong> Static analysis, PE inspection, YARA rules, IOC extraction, Autopsy
            </div>
            <div>
              <strong>• SOC & Frameworks:</strong> Splunk, Wazuh, SIEM, IDS/IPS, MITRE ATT&CK, OWASP Top 10, CVE/CWE, incident response, log analysis
            </div>
            <div>
              <strong>• OSINT:</strong> Shodan, VirusTotal, WHOIS, WAF detection
            </div>
            <div>
              <strong>• Programming:</strong> Python, Bash, SQL, JavaScript
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            EXPERIENCE
          </h2>

          {/* ABB */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">Cybersecurity Intern, ABB</span>
              <span className="text-neutral-400 print:text-neutral-700">Jul 2026 – Present</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Run VAPT and threat modeling on enterprise and industrial systems, and rank the weaknesses we find by risk.</li>
              <li>Research vulnerabilities and write Python scripts to automate repeat security tests and widen test coverage.</li>
            </ul>
          </div>

          {/* Bitsware */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">Cyber Resilience Intern, Bitsware, Ahmedabad (Hybrid)</span>
              <span className="text-neutral-400 print:text-neutral-700">Apr 2025 – Oct 2025</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Ran VAPT on a live ASP.NET/C# ERP platform and fixed the code-level vulnerabilities found, shrinking its attack surface.</li>
              <li>Built Single Sign-On (SSO) login and tightened session management to close session hijacking gaps across user workflows.</li>
            </ul>
          </div>

          {/* SAP / Edunet */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">AI/ML Intern, Edunet Foundation, SAP Code Unnati (GTU), Ahmedabad</span>
              <span className="text-neutral-400 print:text-neutral-700">Jan 2025 – Apr 2025</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Built IMSS, a real-time incident detection system using Python, TensorFlow, and computer vision, reaching 92% detection accuracy.</li>
            </ul>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            PROJECTS
          </h2>

          {/* WinSecure */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">WinSecure – Windows Security Configuration Auditing & Hardening Platform</span>
              <span className="text-neutral-400 print:text-neutral-700">2026 – Present</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Built 100% offline, read-only Windows configuration auditing platform evaluating 36 operating system subsystems, Bayesian attack paths, blast radius scores, and CISA Zero Trust maturity ratings.</li>
              <li>Generated syntax-validated automated PowerShell remediation scripts and SIEM NDJSON streaming integration.</li>
            </ul>
          </div>

          {/* Agneyastra */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">Agneyastra – Cross-Platform Exploitation Framework</span>
              <span className="text-neutral-400 print:text-neutral-700">2025 – Present</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Built a framework that automates exploitation on Linux, Windows, and Android; tested end to end (payload delivery and execution) against Metasploitable2 and Android 7.</li>
              <li>Wrote modular post-exploitation features: privilege escalation, persistence, lateral movement, credential harvesting, and anti-forensics (log wiping, artifact cleanup, memory-resident execution).</li>
            </ul>
          </div>

          {/* MalwareScope */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">MalwareScope – Malware Analysis Platform</span>
              <span className="text-neutral-400 print:text-neutral-700">2025 – Present</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Built a desktop malware analysis tool with a PE explorer, behavior and IOC analyzer, control-flow graph viewer, disassembler, hex inspector, strings extractor, and AI-generated threat summaries.</li>
            </ul>
          </div>

          {/* Log Analyser */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">Log Analyser – Log Triage & Anomaly Detection Tool</span>
              <span className="text-neutral-400 print:text-neutral-700">2026 – Present</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Wrote a log parsing engine for system and application logs that flags anomalies and correlates suspicious patterns to speed up incident triage.</li>
            </ul>
          </div>

          {/* IntelCore-OSINT */}
          <div className="space-y-1 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">IntelCore-OSINT – Passive Reconnaissance Platform</span>
              <span className="text-neutral-400 print:text-neutral-700">2025 – Present</span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-neutral-300 print:text-neutral-800 font-sans">
              <li>Engineered asynchronous intelligence gathering tool querying Shodan, VirusTotal, and DNS forensics across 11 modules without direct target packets.</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="space-y-2">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            EDUCATION
          </h2>
          <div className="space-y-2 text-xs sm:text-[12.5px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono">
              <span className="font-bold text-neutral-100 print:text-black">
                M.Tech in Cyber Security, National Forensic Sciences University (NFSU), Gandhinagar
              </span>
              <span className="text-neutral-400 print:text-neutral-700">Aug 2025 – Jul 2027</span>
            </div>
            <div className="text-neutral-400 print:text-neutral-800 text-[11px] font-mono">
              Current CPI: 8.95 / 10.0
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between font-mono pt-1">
              <span className="font-bold text-neutral-100 print:text-black">
                B.E. in Computer Science & Engineering, New LJ Institute of Engineering & Technology (GTU)
              </span>
              <span className="text-neutral-400 print:text-neutral-700">Graduated May 2025</span>
            </div>
            <div className="text-neutral-400 print:text-neutral-800 text-[11px] font-mono">
              CGPA: 9.60 / 10.0
            </div>
          </div>
        </div>

        {/* Publication */}
        <div className="space-y-1.5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            PUBLICATION
          </h2>
          <div className="text-xs sm:text-[12.5px] font-sans text-neutral-300 print:text-neutral-800">
            • <strong>SAFER: An Evidence-Based Forensic Approach for Cyber-Physical Systems</strong>, IEEE DRAS 2026 (accepted, not yet published).
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="space-y-1.5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400 print:text-black font-bold border-b border-[#1d293f] print:border-black/30 pb-0.5">
            CERTIFICATIONS & ACHIEVEMENTS
          </h2>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-[12.5px] font-sans text-neutral-300 print:text-neutral-800">
            <li><strong>ISC2 Certified in Cybersecurity (CC)</strong>, ISC2 (Aug 2024 – Aug 2027)</li>
            <li><strong>Google Cybersecurity Professional Certificate</strong>, Google / Coursera, 2024 (SIEM, IDS/IPS, Python, Linux, SQL, incident response)</li>
            <li><strong>Odoo Security Hall of Fame</strong>, acknowledged by the Odoo Security Team for responsibly disclosing a vulnerability</li>
            <li><strong>TryHackMe: Top 1%</strong> worldwide ranking</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
