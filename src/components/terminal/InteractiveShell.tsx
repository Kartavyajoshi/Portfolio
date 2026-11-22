"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, CornerDownLeft, Play, X, ExternalLink } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export function InteractiveShell() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "motd",
      output: (
        <div className="space-y-1 text-xs text-neutral-400">
          <p className="text-emerald-400 font-bold">
            [+] KJ-OFFENSIVE-STATION v2.6 // KARTAVYA JOSHI
          </p>
          <p>
            M.Tech Cyber Security (NFSU) | Cybersecurity Intern (ABB) | TryHackMe: Top 1%
          </p>
          <p className="text-amber-400">
            [!] Recognition: Acknowledged in Odoo Security Hall of Fame (Responsible Disclosure)
          </p>
          <p className="text-neutral-500 pt-1">
            Type <span className="text-emerald-400">help</span> to view all commands, or click the shortcuts below.
          </p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    let output: React.ReactNode = null;

    switch (trimmed) {
      case "help":
      case "?":
        output = (
          <div className="space-y-1 text-xs text-neutral-300">
            <p className="text-emerald-400 font-bold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-neutral-400 pt-1">
              <div><span className="text-white font-bold">whoami</span> - Identity, credentials & role</div>
              <div><span className="text-white font-bold">ls / projects</span> - List GitHub security tools</div>
              <div><span className="text-white font-bold">odoo</span> - Odoo Security Hall of Fame details</div>
              <div><span className="text-white font-bold">exp / experience</span> - Internship & work history</div>
              <div><span className="text-white font-bold">skills</span> - Technical & offensive competencies</div>
              <div><span className="text-white font-bold">resume</span> - Navigate to ATS & printable resume</div>
              <div><span className="text-white font-bold">contact</span> - Secure dispatch & verified email</div>
              <div><span className="text-white font-bold">clear</span> - Clear terminal session buffer</div>
            </div>
          </div>
        );
        break;

      case "whoami":
        output = (
          <div className="space-y-1 text-xs text-neutral-300">
            <p><span className="text-neutral-500">IDENTITY:</span> <span className="text-white font-bold">Kartavya Joshi</span></p>
            <p><span className="text-neutral-500">CURRENT_ROLE:</span> <span className="text-emerald-400">Cybersecurity Intern @ ABB</span> (Jul 2026 - Present)</p>
            <p><span className="text-neutral-500">ACADEMICS:</span> M.Tech Cyber Security @ NFSU (CPI: 8.95) | B.E. @ GTU (CGPA: 9.60)</p>
            <p><span className="text-neutral-500">CREDENTIALS:</span> ISC2 CC | Google Cybersecurity Cert | TryHackMe Top 1%</p>
            <p><span className="text-neutral-500">HONOR:</span> <span className="text-amber-400 font-bold">Odoo Security Hall of Fame</span> (Responsible Vulnerability Disclosure)</p>
            <p><span className="text-neutral-500">RESEARCH:</span> IEEE DRAS 2026 Author (*SAFER* Framework)</p>
          </div>
        );
        break;

      case "ls":
      case "projects":
      case "ls -la":
      case "dir":
        output = (
          <div className="space-y-1.5 text-xs">
            <p className="text-emerald-400 font-bold">Repositories & Tools (/usr/bin/sec-tools):</p>
            <div className="border border-neutral-800 divide-y divide-neutral-900 bg-black/60">
              {projects.map((p) => (
                <div key={p.slug} className="p-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <span className="text-white font-bold">{p.title}</span>{" "}
                    <span className="text-neutral-500">[{p.category}]</span>
                    <p className="text-neutral-400 text-[11px]">{p.tagline}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="px-2 py-0.5 bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white hover:border-emerald-500 text-[10px]"
                    >
                      Inspect
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2 py-0.5 bg-neutral-900 border border-neutral-700 text-emerald-400 hover:border-emerald-400 text-[10px]"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "odoo":
      case "halloffame":
      case "cat odoo":
        output = (
          <div className="border border-amber-500/40 bg-amber-950/20 p-2.5 space-y-1 text-xs">
            <p className="text-amber-400 font-bold">[SECURITY RECOGNITION] Odoo Security Hall of Fame</p>
            <p className="text-neutral-300">
              Researcher: <span className="text-white font-bold">Kartavya Joshi</span>
            </p>
            <p className="text-neutral-300">
              Scope: Web Application Security Vulnerability Assessment & Responsible Disclosure
            </p>
            <p className="text-neutral-400 text-[11px]">
              Status: Verified and formally acknowledged by the Odoo Security Engineering Team.
            </p>
            <div className="pt-1">
              <Link href="/achievements" className="text-amber-400 underline text-[11px]">
                View Full Hall of Fame Bulletin ↗
              </Link>
            </div>
          </div>
        );
        break;

      case "exp":
      case "experience":
        output = (
          <div className="space-y-1.5 text-xs text-neutral-300">
            <p className="text-emerald-400 font-bold">Deployment & Industry Log:</p>
            <div className="space-y-2 border-l border-neutral-800 pl-3">
              <div>
                <p className="text-white font-bold">ABB — Cybersecurity Intern</p>
                <p className="text-neutral-500 text-[11px]">Jul 2026 - Present | Bangalore, India</p>
                <p className="text-neutral-400 text-[11px]">VAPT, Threat Modeling, Security Architectures.</p>
              </div>
              <div>
                <p className="text-white font-bold">Bitsware — Cyber Resilience Intern</p>
                <p className="text-neutral-500 text-[11px]">Apr 2025 - Oct 2025</p>
                <p className="text-neutral-400 text-[11px]">Incident analysis, SIEM, SOC operations.</p>
              </div>
              <div>
                <p className="text-white font-bold">Edunet Foundation / SAP — AI/ML Intern</p>
                <p className="text-neutral-500 text-[11px]">Jan 2025 - Apr 2025</p>
                <p className="text-neutral-400 text-[11px]">Machine learning pipelines & anomaly detection.</p>
              </div>
            </div>
            <Link href="/experience" className="text-emerald-400 underline text-[11px] inline-block pt-1">
              Read Detailed Experience Records ↗
            </Link>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-1 text-xs text-neutral-300">
            <p className="text-emerald-400 font-bold">Core Capabilities & Tooling:</p>
            <p><span className="text-white font-bold">Offensive & VAPT:</span> Web App Pen-Testing, Threat Modeling, CIS Auditing, CVE Assessment</p>
            <p><span className="text-white font-bold">Malware & Forensics:</span> PEfile, Static Analysis, Volatility, Wireshark, Process Monitor</p>
            <p><span className="text-white font-bold">OSINT & Recon:</span> IntelCore-OSINT, Shodan, Maltego, DNS Recon, Footprinting</p>
            <p><span className="text-white font-bold">Languages & Core:</span> Python, PowerShell, C/C++, Bash, SQL, Git, Linux, Windows Internals</p>
            <Link href="/skills" className="text-emerald-400 underline text-[11px] inline-block pt-1">
              View Complete Competency Matrix ↗
            </Link>
          </div>
        );
        break;

      case "resume":
      case "cat resume":
        output = (
          <div className="space-y-1 text-xs text-neutral-300">
            <p className="text-emerald-400 font-bold">Resume Buffer:</p>
            <p>ATS-Compliant format ready with dedicated print view.</p>
            <p className="text-neutral-400 text-[11px]">
              Education: M.Tech NFSU (8.95), B.E. GTU (9.60) | Experience: ABB, Bitsware | Certs: ISC2 CC, Google Cert
            </p>
            <div className="pt-1">
              <Link href="/resume" className="text-emerald-400 underline text-[11px]">
                Open Interactive Printable Resume (/resume) ↗
              </Link>
            </div>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-xs text-neutral-300">
            <p className="text-emerald-400 font-bold">Communication Channel:</p>
            <p><span className="text-neutral-500">EMAIL:</span> <a href={`mailto:${siteConfig.email}`} className="text-white underline">{siteConfig.email}</a></p>
            <p><span className="text-neutral-500">GITHUB:</span> <a href={siteConfig.github} target="_blank" rel="noreferrer" className="text-emerald-400 underline">{siteConfig.github}</a></p>
            <p><span className="text-neutral-500">LINKEDIN:</span> <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="text-emerald-400 underline">{siteConfig.linkedin}</a></p>
            <p className="text-neutral-500 text-[11px]">[NOTE: Mobile phone number omitted for privacy/OPSEC]</p>
          </div>
        );
        break;

      case "clear":
      case "cls":
        setHistory([]);
        setInput("");
        return;

      default:
        output = (
          <p className="text-rose-400 text-xs">
            bash: {cmd}: command not found. Type <span className="text-emerald-400 font-bold">help</span> to view available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    }
  };

  const quickCommands = ["whoami", "ls projects", "odoo", "experience", "resume", "contact", "clear"];

  return (
    <div className="w-full border border-neutral-800 bg-black font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-neutral-900 border-b border-neutral-800 text-neutral-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 inline-block"></span>
          <span className="font-bold text-neutral-200">bash - 80x24</span>
          <span className="text-neutral-600 hidden sm:inline">|</span>
          <span className="text-neutral-500 hidden sm:inline">kartavya@offensive-station: ~</span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-emerald-400">ONLINE</span>
          <button 
            onClick={() => setHistory([])}
            className="text-neutral-500 hover:text-neutral-300"
            title="Clear buffer"
          >
            clear
          </button>
        </div>
      </div>

      {/* Quick Action Pills */}
      <div className="px-3 py-1.5 bg-neutral-950 border-b border-neutral-900 flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-400">
        <span className="text-neutral-600 font-bold">QUICK EXEC:</span>
        {quickCommands.map((cmd) => (
          <button
            key={cmd}
            onClick={() => executeCommand(cmd)}
            className="px-2 py-0.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-emerald-400 border border-neutral-800 transition-colors"
          >
            ${cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Body */}
      <div className="p-3.5 space-y-3 max-h-[360px] overflow-y-auto">
        {history.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2 text-neutral-400">
              <span className="text-emerald-400 font-bold">kartavya@workstation:~$</span>
              <span className="text-neutral-200">{item.command}</span>
            </div>
            <div className="pl-2 border-l border-neutral-800">{item.output}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Command Input Field */}
      <div className="flex items-center gap-2 px-3 py-2 bg-neutral-950 border-t border-neutral-800">
        <span className="text-emerald-400 font-bold shrink-0">kartavya@workstation:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help', 'ls', 'whoami', 'odoo'..."
          className="flex-1 bg-transparent text-white focus:outline-none font-mono text-xs placeholder:text-neutral-700"
          autoComplete="off"
          spellCheck="false"
        />
        <button
          onClick={() => executeCommand(input)}
          className="px-2 py-1 bg-neutral-900 hover:bg-neutral-800 text-emerald-400 border border-neutral-800 text-[11px] flex items-center gap-1"
        >
          <span>Run</span>
          <CornerDownLeft className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
