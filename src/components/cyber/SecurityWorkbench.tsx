"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, FolderGit2 } from "lucide-react";
import { projects } from "@/data/projects";

type WorkbenchTab = "purdue" | "mitre" | "orbit";

interface PurdueLevel {
  level: string;
  name: string;
  zone: string;
  description: string;
  assets: string[];
  threats: string[];
  methodology: string;
}

const PURDUE_LEVELS: PurdueLevel[] = [
  {
    level: "Level 4–5",
    name: "Enterprise IT & Business Network",
    zone: "Corporate Layer",
    description:
      "Enterprise applications, Active Directory, and business systems. Common starting point for phishing, credential abuse, and external web flaws.",
    assets: ["Enterprise ERP (Odoo / SAP)", "Corporate Active Directory", "Web & Mail Gateways", "Corporate Endpoints"],
    threats: [
      "Authentication bypass and ERP logic flaws",
      "Credential theft and session hijacking",
      "Ransomware staging before network pivoting",
    ],
    methodology:
      "Manual VAPT across enterprise web APIs and ERP business workflows, securing SSO and session controls prior to internal network boundaries.",
  },
  {
    level: "Level 3.5",
    name: "Industrial DMZ (IDMZ)",
    zone: "IT / OT Isolation Boundary",
    description:
      "The dedicated perimeter zone separating corporate IT from plant operations under IEC 62443 so IT systems never route directly to control networks.",
    assets: ["Data Historian Mirror", "Hardened Jump Hosts", "Patch Relay Servers", "Dual-Homed OT Firewalls"],
    threats: [
      "Direct IT-to-OT protocol tunneling",
      "Shared directory trusts across IT and plant floors",
      "Weakly protected jump host credentials",
    ],
    methodology:
      "Inspecting firewall rule bases, enforcing strict MFA on jump hosts, removing shared IT/OT trusts, and isolating historian data syncs.",
  },
  {
    level: "Level 3",
    name: "Site Operations & Supervisory Control",
    zone: "SCADA & Engineering Domain",
    description:
      "Central SCADA servers, Engineering Workstations (EWS), and operator HMIs coordinating plant operations.",
    assets: ["Central SCADA Servers", "Engineering Workstations (EWS)", "Process Historian", "Operator HMI"],
    threats: [
      "Unauthorized controller changes from compromised EWS",
      "Unauthenticated HMI operator takeover",
      "Disabled Windows exploit mitigations (LSA / VBS / SMBv1)",
    ],
    methodology:
      "Auditing Engineering Workstations with WinSecure across 36 OS subsystems to verify LSA protection, SMB signing, and PowerShell lockdown.",
  },
  {
    level: "Level 1–2",
    name: "Basic Control & Supervisory Units",
    zone: "Control Processing",
    description:
      "Distributed Control Systems (DCS), Programmable Logic Controllers (PLCs), RTUs, and local operator touchscreens.",
    assets: ["Industrial Controllers", "PLCs & RTUs", "Local Panel HMIs", "Control Gateways"],
    threats: [
      "Unauthenticated Modbus TCP / OPC-UA commands",
      "Unauthorized controller firmware changes",
      "Malformed packet disruption on controllers",
    ],
    methodology:
      "Threat modeling industrial control workflows, validating gateway segmentation, and reviewing fail-safe controller behavior.",
  },
  {
    level: "Level 0",
    name: "Field Instrumentation & Physical Process",
    zone: "Physical Layer",
    description:
      "Motors, robotic drives, safety instrumentation (SIS), actuators, and process sensors connected to physical machinery.",
    assets: ["Safety Instrumented Systems (SIS)", "Variable Frequency Drives", "Process Sensors", "Actuators"],
    threats: [
      "Safety override tampering",
      "Sensor data spoofing",
      "Post-incident evidence loss on embedded devices",
    ],
    methodology:
      "Verifying SIS isolation boundaries and applying forensic evidence methodologies from accepted IEEE DRAS 2026 research (SAFER).",
  },
];

interface MitreTactic {
  id: string;
  tacticId: string;
  name: string;
  toolName: string;
  toolSlug: string;
  summary: string;
  techniques: { id: string; name: string; coverage: string }[];
}

const MITRE_TACTICS: MitreTactic[] = [
  {
    id: "recon",
    tacticId: "TA0043",
    name: "Reconnaissance",
    toolName: "IntelCore OSINT",
    toolSlug: "intelcore-osint",
    summary:
      "Gathers external infrastructure data from public DNS, WHOIS, Certificate Transparency, Shodan, and VirusTotal without sending packets directly to target hosts.",
    techniques: [
      {
        id: "T1596",
        name: "Search Open Technical Databases",
        coverage: "IntelCore automates passive Shodan host intelligence and VirusTotal reputation checks across 11 modules.",
      },
      {
        id: "T1590",
        name: "Gather Victim Network Information",
        coverage: "Maps DNS history, ASN ownership, WAF presence, and SSL transparency certificates passively.",
      },
    ],
  },
  {
    id: "execution",
    tacticId: "TA0002",
    name: "Execution",
    toolName: "Heuresis & WinSecure",
    toolSlug: "heuresis",
    summary:
      "Enforces strict scope gating before tool execution and audits OS script execution policies on enterprise hosts.",
    techniques: [
      {
        id: "T1059.001",
        name: "PowerShell Execution Hardening",
        coverage: "WinSecure audits Constrained Language Mode, script block logging, and execution policies on Windows hosts.",
      },
      {
        id: "T1203",
        name: "Scoped Validation Execution",
        coverage: "Heuresis runs bounded detection and PoC validation probes inside isolated targets under immutable scope guards.",
      },
    ],
  },
  {
    id: "priv-esc",
    tacticId: "TA0004",
    name: "Privilege Escalation",
    toolName: "WinSecure",
    toolSlug: "winsecure",
    summary:
      "Identifies weak elevation paths using Bayesian attack-graph modeling and local OS configuration checks.",
    techniques: [
      {
        id: "T1548",
        name: "Elevation Control Misconfigurations",
        coverage: "WinSecure audits UAC filters, AlwaysInstallElevated keys, and weak service permissions.",
      },
      {
        id: "T1068",
        name: "Escalation Choke-Point Remediation",
        coverage: "Generates syntax-validated PowerShell scripts to close high-impact escalation paths safely.",
      },
    ],
  },
  {
    id: "evasion",
    tacticId: "TA0005",
    name: "Defense Evasion",
    toolName: "MalwareScope & Heuresis",
    toolSlug: "malwarescope",
    summary:
      "Analyzes suspicious binaries statically for packing and validates findings against negative controls to eliminate false positives.",
    techniques: [
      {
        id: "T1027",
        name: "Packed & Obfuscated Payloads",
        coverage: "MalwareScope computes section-by-section Shannon entropy and inspects PE headers and disassembly.",
      },
      {
        id: "T1070",
        name: "Verification Audit Trail",
        coverage: "Heuresis logs every tool decision and PoC artifact while Log Analyser spots anomalous event gaps.",
      },
    ],
  },
  {
    id: "credential",
    tacticId: "TA0006",
    name: "Credential Access",
    toolName: "WinSecure & Secura-Vault",
    toolSlug: "secura-vault",
    summary:
      "Audits OS credential protections (LSASS / Credential Guard) and secures local secrets with hardware-bound cryptography.",
    techniques: [
      {
        id: "T1003.001",
        name: "LSASS Memory Protection",
        coverage: "WinSecure checks LSA RunAsPPL and Virtualization-Based Security (VBS) credential isolation.",
      },
      {
        id: "T1555",
        name: "Protected Password Vault Storage",
        coverage: "Secura-Vault uses Argon2id, AES-256-GCM, and hardware machine GUID binding.",
      },
    ],
  },
  {
    id: "lateral",
    tacticId: "TA0008",
    name: "Lateral Movement",
    toolName: "WinSecure & Log Analyser",
    toolSlug: "log-analyser",
    summary:
      "Audits legacy network protocols (SMBv1, LLMNR) and flags anomalous multi-host authentication activity in logs.",
    techniques: [
      {
        id: "T1021.002",
        name: "SMB & Admin Share Hardening",
        coverage: "WinSecure checks SMBv1 disablement, mandatory SMB signing, and firewall isolation.",
      },
      {
        id: "T1016",
        name: "Anomalous Network Access Triage",
        coverage: "Log Analyser correlates failed logins, web scan bursts, and suspicious IP timelines.",
      },
    ],
  },
];

export function SecurityWorkbench() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("purdue");
  const [purdueIndex, setPurdueIndex] = useState(1);
  const [mitreId, setMitreId] = useState("recon");

  const activePurdue = PURDUE_LEVELS[purdueIndex];
  const activeMitre = MITRE_TACTICS.find((t) => t.id === mitreId) || MITRE_TACTICS[0];

  return (
    <div className="clean-card rounded-2xl overflow-hidden">
      {/* Header & Tabs */}
      <div className="border-b border-[var(--border)] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[var(--surface-subtle)]/40">
        <div>
          <div className="text-xs font-semibold text-[var(--accent)]">
            Interactive Methodology &amp; Tooling Explorer
          </div>
          <h3 className="text-xl font-bold text-[var(--ink)] mt-0.5">
            OT Assessment Architecture &amp; MITRE ATT&amp;CK Mapping
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
          {[
            { id: "purdue" as const, label: "OT / ICS Purdue Model" },
            { id: "mitre" as const, label: "MITRE ATT&CK Coverage" },
            { id: "orbit" as const, label: "All GitHub Tools" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg border transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm"
                  : "bg-[var(--surface)] text-[var(--ink-secondary)] border-[var(--border)] hover:text-[var(--ink)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Panel Content */}
      <div className="p-6 sm:p-8">
        {activeTab === "purdue" && (
          <div key="purdue" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-tab-enter">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)] pb-1">
                <span>Industrial Network Zones (IEC 62443)</span>
                <span>Select Zone</span>
              </div>
              {PURDUE_LEVELS.map((lvl, idx) => {
                const selected = purdueIndex === idx;
                return (
                  <button
                    key={lvl.level}
                    onClick={() => setPurdueIndex(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                      selected
                        ? "bg-[var(--accent-soft)] border-[var(--accent-border)] shadow-sm"
                        : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className={selected ? "text-[var(--accent)]" : "text-[var(--ink)]"}>
                        {lvl.level}
                      </span>
                      <span className="text-[var(--ink-muted)] font-normal">{lvl.zone}</span>
                    </div>
                    <div className="text-sm font-semibold text-[var(--ink)] mt-1">
                      {lvl.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={`purdue-${purdueIndex}`}
              className="lg:col-span-7 p-6 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/35 space-y-5 animate-tab-enter"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                <h4 className="text-lg font-bold text-[var(--ink)]">
                  {activePurdue.level}: {activePurdue.name}
                </h4>
                <span className="badge-accent">{activePurdue.zone}</span>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {activePurdue.description}
              </p>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--ink-muted)]">
                  Typical Assets in This Zone
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activePurdue.assets.map((asset) => (
                    <span key={asset} className="badge-neutral">
                      {asset}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--ink-muted)]">
                  Primary Threat Vectors Assessed
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {activePurdue.threats.map((threat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]"
                    >
                      <span className="text-[var(--accent)] font-bold">•</span>
                      <span>{threat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] space-y-1">
                <div className="text-xs font-semibold text-[var(--accent)] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>OT Assessment Approach (ABB &amp; IEC 62443)</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                  {activePurdue.methodology}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mitre" && (
          <div key="mitre" className="space-y-5 animate-tab-enter">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {MITRE_TACTICS.map((tactic) => {
                const selected = mitreId === tactic.id;
                return (
                  <button
                    key={tactic.id}
                    onClick={() => setMitreId(tactic.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all duration-200 ${
                      selected
                        ? "bg-[var(--accent-soft)] border-[var(--accent-border)] shadow-sm"
                        : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="text-[11px] font-mono font-semibold text-[var(--accent)]">
                      {tactic.tacticId}
                    </div>
                    <div className="text-xs font-bold text-[var(--ink)] truncate mt-0.5">
                      {tactic.name}
                    </div>
                    <div className="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                      {tactic.toolName}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={`mitre-${mitreId}`}
              className="p-6 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/35 space-y-5 animate-tab-enter"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                    <span className="font-mono">{activeMitre.tacticId}</span>
                    <span>·</span>
                    <span>{activeMitre.toolName}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[var(--ink)] mt-0.5">
                    {activeMitre.name}
                  </h4>
                </div>
                <Link
                  href={`/projects/${activeMitre.toolSlug}`}
                  className="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Inspect {activeMitre.toolName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {activeMitre.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeMitre.techniques.map((tech) => (
                  <div
                    key={tech.id}
                    className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--ink)]">
                        {tech.name}
                      </span>
                      <span className="badge-accent shrink-0 font-mono">{tech.id}</span>
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {tech.coverage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "orbit" && (
          <div key="orbit" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-tab-enter">
            {projects.map((p) => (
              <div
                key={p.slug}
                className="rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden flex flex-col justify-between hover:border-[var(--accent-border)] transition-all group"
              >
                <div>
                  {p.screenshots[0] && (
                    <div className="relative aspect-video bg-[#050814] border-b border-white/10 overflow-hidden">
                      <Image
                        src={p.screenshots[0].url}
                        alt={p.screenshots[0].caption}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="badge-neutral">{p.category}</span>
                      <span className="text-[11px] font-medium text-[var(--ink-muted)]">{p.status}</span>
                    </div>
                    <h4 className="text-base font-bold text-[var(--ink)]">{p.title}</h4>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                      {p.generalSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border)] text-xs font-semibold">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--ink-secondary)] hover:text-[var(--ink)] inline-flex items-center gap-1"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
