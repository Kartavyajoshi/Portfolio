"use client";

import React from "react";
import Link from "next/link";
import { Printer, Mail, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-6">
      {/* Top Controls (Hidden during print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[var(--ink-secondary)] hover:text-[var(--accent)] text-sm font-medium group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Overview</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handlePrint}
            className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save as PDF</span>
          </button>

          <a
            href={`mailto:${siteConfig.email}`}
            className="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <div className="clean-card rounded-2xl p-6 sm:p-12 space-y-7 print:p-0 print:border-none print:bg-white print:text-black">
        <div className="border-b border-[var(--border)] print:border-black/30 pb-5 text-center space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--ink)] print:text-black tracking-tight">
            Kartavya Joshi
          </h1>
          <p className="text-[var(--accent)] print:text-neutral-800 text-xs sm:text-sm font-semibold">
            Cybersecurity | VAPT &amp; Penetration Testing | OT Assessment &amp; Malware Analysis
          </p>
          <div className="text-xs text-[var(--ink-secondary)] print:text-neutral-700 flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <span>Gandhinagar, Gujarat, India</span>
            <span>•</span>
            <a href={`mailto:${siteConfig.email}`} className="hover:underline print:text-black">
              {siteConfig.email}
            </a>
            <span>•</span>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:underline print:text-black">
              linkedin.com/in/kartavyajoshi
            </a>
            <span>•</span>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:underline print:text-black">
              github.com/kartavyajoshi
            </a>
            <span>•</span>
            <span className="text-[var(--gold)] print:text-black font-semibold">TryHackMe: Top 1%</span>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Summary
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] print:text-neutral-800 leading-relaxed">
            M.Tech Cyber Security student at NFSU with hands-on experience in penetration testing, vulnerability assessment, OT (Operational Technology) assessment, and malware analysis. I build my own security tools (an exploitation framework, a malware analysis platform, and a log triage tool) and currently work on OT/IT VAPT and threat modeling as an intern at ABB. Holder of ISC2 CC and the Google Cybersecurity certificate, with a paper accepted at IEEE DRAS 2026 and an acknowledgement in the Odoo Security Hall of Fame.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)] print:text-neutral-800">
            <div>
              <strong className="text-[var(--ink)] print:text-black">• Offensive Security &amp; OT Assessment:</strong> OT/ICS assessment, VAPT, exploitation, post-exploitation, privilege escalation, industrial threat modeling
            </div>
            <div>
              <strong className="text-[var(--ink)] print:text-black">• Security Tools:</strong> Metasploit, Burp Suite, Nessus, OpenVAS, Nmap, Wireshark, Hydra, Nikto, Gobuster
            </div>
            <div>
              <strong className="text-[var(--ink)] print:text-black">• Malware Analysis &amp; Forensics:</strong> Static analysis, PE inspection, YARA rules, IOC extraction, Autopsy
            </div>
            <div>
              <strong className="text-[var(--ink)] print:text-black">• SOC &amp; Frameworks:</strong> Splunk, Wazuh, SIEM, IDS/IPS, MITRE ATT&amp;CK, OWASP Top 10, CVE/CWE, incident response, log analysis
            </div>
            <div>
              <strong className="text-[var(--ink)] print:text-black">• OSINT:</strong> Shodan, VirusTotal, WHOIS, WAF detection
            </div>
            <div>
              <strong className="text-[var(--ink)] print:text-black">• Programming:</strong> Python, Bash, SQL, JavaScript
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Experience
          </h2>

          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">Cybersecurity Intern (OT &amp; IT Assessment), ABB</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">Jul 2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Conduct OT (Operational Technology) assessment, VAPT, and threat modeling across industrial automation and enterprise architectures, ranking weaknesses by risk.</li>
              <li>Assess industrial control devices and OT gateways against unauthorized command execution and lateral movement; build automated Python testing scripts.</li>
            </ul>
          </div>

          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">Cyber Resilience Intern, Bitsware, Ahmedabad (Hybrid)</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">Apr 2025 – Oct 2025</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Ran VAPT on a live ASP.NET/C# ERP platform and fixed the code-level vulnerabilities found, shrinking its attack surface.</li>
              <li>Built Single Sign-On (SSO) login and tightened session management to close session hijacking gaps across user workflows.</li>
            </ul>
          </div>

          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">AI/ML Intern, Edunet Foundation, SAP Code Unnati (GTU), Ahmedabad</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">Jan 2025 – Apr 2025</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Built IMSS, a real-time incident detection system using Python, TensorFlow, and computer vision, reaching 92% detection accuracy.</li>
            </ul>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Projects
          </h2>

          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">WinSecure – Windows Security Configuration Auditing &amp; Hardening Platform</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Built 100% offline, read-only Windows configuration auditing platform evaluating 36 operating system subsystems, Bayesian attack paths, blast radius scores, and CISA Zero Trust maturity ratings.</li>
              <li>Generated syntax-validated automated PowerShell remediation scripts and SIEM NDJSON streaming integration (github.com/Kartavyajoshi/WINSECURE).</li>
            </ul>
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">Heuresis – Authorized Security Assessment Workbench</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">2026</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Built a plugin-based penetration testing harness in TypeScript and Cordis enforcing strict `.heuresis/scope.json` boundaries and audit logging before every tool invocation (github.com/Kartavyajoshi/Heuresis-AI-pentest).</li>
              <li>Separated candidate detection from deterministic evidence validation, integrating a recording HTTP proxy, exploration asset graph, and PDF/DOCX/SARIF report export.</li>
            </ul>
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">MalwareScope – Malware Analysis Platform</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">2025 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Built a desktop malware analysis tool with a PE explorer, behavior and IOC analyzer, control-flow graph viewer, disassembler, hex inspector, strings extractor, and threat summaries (github.com/Kartavyajoshi/MALWARE-ANALYZER).</li>
            </ul>
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">Log Analyser – Log Triage &amp; Anomaly Detection Tool</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Wrote a log parsing engine for system and application logs that flags anomalies and correlates suspicious patterns to speed up incident triage (github.com/Kartavyajoshi/Log-Analyser).</li>
            </ul>
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">IntelCore-OSINT – Passive Reconnaissance Platform</span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">2025 – Present</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)] print:text-neutral-800">
              <li>Engineered asynchronous intelligence gathering tool querying Shodan, VirusTotal, and DNS forensics across 11 modules without direct target packets (github.com/Kartavyajoshi/IntelCore-OSINT).</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="space-y-3">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Education
          </h2>
          <div className="space-y-2 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <span className="font-bold text-[var(--ink)] print:text-black">
                M.Tech in Cyber Security, National Forensic Sciences University (NFSU), Gandhinagar
              </span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">Aug 2025 – Jul 2027</span>
            </div>
            <div className="text-[var(--ink-secondary)] print:text-neutral-800 text-xs">
              Current CPI: 8.95 / 10.0
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-1">
              <span className="font-bold text-[var(--ink)] print:text-black">
                B.E. in Computer Science &amp; Engineering, New LJ Institute of Engineering &amp; Technology (GTU)
              </span>
              <span className="text-[var(--ink-muted)] print:text-neutral-700 font-medium">Graduated May 2025</span>
            </div>
            <div className="text-[var(--ink-secondary)] print:text-neutral-800 text-xs">
              CGPA: 9.60 / 10.0
            </div>
          </div>
        </div>

        {/* Publication */}
        <div className="space-y-1.5">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Publication
          </h2>
          <div className="text-xs sm:text-sm text-[var(--ink-secondary)] print:text-neutral-800">
            • <strong className="text-[var(--ink)] print:text-black">SAFER: An Evidence-Based Forensic Approach for Cyber-Physical Systems</strong>, IEEE DRAS 2026 (accepted, not yet published).
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-wider text-[var(--accent)] print:text-black font-bold border-b border-[var(--border)] print:border-black/30 pb-1">
            Certifications &amp; Achievements
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--ink-secondary)] print:text-neutral-800">
            <li><strong className="text-[var(--ink)] print:text-black">ISC2 Certified in Cybersecurity (CC)</strong>, ISC2 (Aug 2024 – Aug 2027)</li>
            <li><strong className="text-[var(--ink)] print:text-black">Google Cybersecurity Professional Certificate</strong>, Google / Coursera, 2024 (SIEM, IDS/IPS, Python, Linux, SQL, incident response)</li>
            <li><strong className="text-[var(--ink)] print:text-black">Odoo Security Hall of Fame</strong>, acknowledged by the Odoo Security Team for responsibly disclosing a vulnerability</li>
            <li><strong className="text-[var(--ink)] print:text-black">TryHackMe: Top 1%</strong> worldwide ranking</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
