"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Crosshair, 
  Terminal, 
  ShieldCheck, 
  Search, 
  Layers, 
  Lock, 
  ArrowRight, 
  FolderGit2, 
  CheckCircle2,
  ExternalLink
} from "lucide-react";

interface MitreTactic {
  id: string;
  tacticId: string;
  name: string;
  category: string;
  color: string;
  description: string;
  primaryTool: string;
  toolSlug: string;
  techniques: {
    id: string;
    name: string;
    howTestedOrAudited: string;
  }[];
}

const MITRE_TACTICS: MitreTactic[] = [
  {
    id: "recon",
    tacticId: "TA0043",
    name: "Reconnaissance",
    category: "Pre-Attack Intelligence",
    color: "#22d3ee",
    description: "Gathering victim infrastructure, subdomains, open ports, and cloud assets without direct perimeter engagement.",
    primaryTool: "IntelCore-OSINT",
    toolSlug: "intelcore-osint",
    techniques: [
      {
        id: "T1596",
        name: "Search Open Technical Databases",
        howTestedOrAudited: "IntelCore queries Shodan, VirusTotal, and certificate transparency without sending direct probe packets to target."
      },
      {
        id: "T1590",
        name: "Gather Victim Network Information",
        howTestedOrAudited: "Automates DNS record forensics, WHOIS registration history, and external ASN routing enumeration."
      }
    ]
  },
  {
    id: "execution",
    tacticId: "TA0002",
    name: "Execution",
    category: "Adversary Payload Control",
    color: "#a78bfa",
    description: "Running adversary-controlled code locally or remotely across endpoint operating systems and target software.",
    primaryTool: "Agneyastra & WinSecure",
    toolSlug: "agneyastra",
    techniques: [
      {
        id: "T1059.001",
        name: "PowerShell Command & Scripting",
        howTestedOrAudited: "WinSecure audits PowerShell Constrained Language Mode, script block logging, and execution policies; Agneyastra tests scripted payload execution."
      },
      {
        id: "T1203",
        name: "Exploitation for Client Execution",
        howTestedOrAudited: "Agneyastra orchestrates automated exploitation pipelines verified against Metasploitable2 and Android test environments."
      }
    ]
  },
  {
    id: "priv-esc",
    tacticId: "TA0004",
    name: "Privilege Escalation",
    category: "Access Elevation",
    color: "#f43f5e",
    description: "Techniques adversaries use to gain higher-level permissions on a system, elevating from standard user to SYSTEM or root.",
    primaryTool: "WinSecure",
    toolSlug: "winsecure",
    techniques: [
      {
        id: "T1548",
        name: "Abuse Elevation Control Mechanism",
        howTestedOrAudited: "WinSecure inspects UAC token filters, AlwaysInstallElevated registry keys, and unquoted service paths to prevent escalation."
      },
      {
        id: "T1068",
        name: "Exploitation for Privilege Escalation",
        howTestedOrAudited: "Agneyastra tests Linux kernel dirty pipe vectors and Windows token manipulation modules."
      }
    ]
  },
  {
    id: "defense-evasion",
    tacticId: "TA0005",
    name: "Defense Evasion",
    category: "Detection Countermeasures",
    color: "#fbbf24",
    description: "Techniques adversaries use to avoid detection throughout their compromise, including packing, obfuscation, and artifact wiping.",
    primaryTool: "MalwareScope",
    toolSlug: "malwarescope",
    techniques: [
      {
        id: "T1027",
        name: "Obfuscated Files or Information",
        howTestedOrAudited: "MalwareScope calculates PE section Shannon entropy, flags suspicious UPX packing, and inspects import tables for evasive APIs."
      },
      {
        id: "T1070",
        name: "Indicator Removal on Host",
        howTestedOrAudited: "Agneyastra implements anti-forensics post-exploitation to test whether endpoint SIEM systems detect event log clearing."
      }
    ]
  },
  {
    id: "credential-access",
    tacticId: "TA0006",
    name: "Credential Access",
    category: "Secret Interception",
    color: "#34d399",
    description: "Stealing credentials like account names and passwords to expand access and evade detection through legitimate accounts.",
    primaryTool: "WinSecure & Secura-Vault",
    toolSlug: "winsecure",
    techniques: [
      {
        id: "T1003.001",
        name: "OS Credential Dumping: LSASS",
        howTestedOrAudited: "WinSecure verifies LSA RunAsPPL and Credential Guard (VBS) to ensure Mimikatz cannot read plaintext LSASS memory."
      },
      {
        id: "T1555",
        name: "Credentials from Password Stores",
        howTestedOrAudited: "Secura-Vault hardens local secrets using Argon2id memory-hard key derivation and hardware-bound machine GUID entropy."
      }
    ]
  },
  {
    id: "lateral-movement",
    tacticId: "TA0008",
    name: "Lateral Movement & Discovery",
    category: "Internal Network Traversal",
    color: "#38bdf8",
    description: "Techniques adversaries use to extend access across internal networks, remote services, and lateral file shares.",
    primaryTool: "WinSecure & Log Analyser",
    toolSlug: "winsecure",
    techniques: [
      {
        id: "T1021.002",
        name: "Remote Services: SMB/Admin Shares",
        howTestedOrAudited: "WinSecure audits SMBv1 exposure, mandatory SMB signing, and RPC firewall segmentation to choke off pass-the-hash paths."
      },
      {
        id: "T1016",
        name: "System Network Configuration Discovery",
        howTestedOrAudited: "Log Analyser correlates lateral connection attempts and flags anomalous authentication bursts."
      }
    ]
  }
];

export function MitreAttackMatrix() {
  const [activeTacticId, setActiveTacticId] = useState<string>("recon");

  const activeTactic = MITRE_TACTICS.find((t) => t.id === activeTacticId) || MITRE_TACTICS[0];

  return (
    <div className="viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-6 border border-purple-500/25 bg-gradient-to-br from-[#030014] via-[#090226] to-[#030014]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-purple-500/15 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider">
            <Crosshair className="w-4 h-4 text-cyan-400" />
            <span>Adversary Emulation & Defenses // MITRE ATT&CK®</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1 font-sans">
            MITRE ATT&CK Matrix Tooling Alignment
          </h3>
        </div>

        <span className="px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 font-mono text-xs">
          ENTERPRISE MATRIX COVERAGE
        </span>
      </div>

      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl">
        Every tool engineered in this portfolio addresses specific enterprise threat tactics from the MITRE ATT&CK framework. Select any tactic below to inspect how WinSecure, IntelCore-OSINT, Agneyastra, MalwareScope, and Secura-Vault audit, emulate, or mitigate real-world adversary techniques.
      </p>

      {/* 6 Tactic Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2">
        {MITRE_TACTICS.map((t) => {
          const isSelected = activeTacticId === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTacticId(t.id)}
              className={`p-3 rounded-xl text-left font-mono transition-all border ${
                isSelected
                  ? "bg-purple-600/30 border-purple-400 text-white font-bold shadow-[0_0_15px_rgba(167,139,250,0.3)] scale-[1.02]"
                  : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:border-purple-500/30"
              }`}
            >
              <div className="text-[10px] text-cyan-300 font-bold">{t.tacticId}</div>
              <div className="text-xs font-bold font-sans text-white truncate mt-0.5">{t.name}</div>
              <div className="text-[9px] text-slate-500 truncate mt-1">{t.primaryTool}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Tactic Inspection Viewport */}
      <div className="viewport rounded-2xl p-5 sm:p-7 space-y-5 border border-purple-500/30 bg-purple-950/20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/15 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="space-tag text-cyan-300 border-cyan-500/30 bg-cyan-950/40">
                {activeTactic.tacticId} // {activeTactic.category}
              </span>
              <span className="text-xs font-mono text-purple-300">
                Primary Tool: <strong className="text-white">{activeTactic.primaryTool}</strong>
              </span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-white font-sans">{activeTactic.name}</h4>
          </div>

          <Link
            href={`/projects/${activeTactic.toolSlug}`}
            className="btn-glow px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5 font-medium shrink-0"
          >
            <span>Launch {activeTactic.primaryTool} Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          {activeTactic.description}
        </p>

        {/* Techniques Breakdown Cards */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
            Mapped Adversary Techniques & Assessment Methodologies
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTactic.techniques.map((tech) => (
              <div
                key={tech.id}
                className="viewport rounded-xl p-4 space-y-2 bg-black/40 border border-purple-500/20 hover:border-purple-400/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-sans">{tech.name}</span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[11px] font-bold">
                    {tech.id}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {tech.howTestedOrAudited}
                </p>
                <div className="pt-2 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Implementation in Toolchain</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
