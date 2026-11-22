"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ShieldAlert, 
  Layers, 
  Cpu, 
  Radio, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Server, 
  Workflow, 
  FileText
} from "lucide-react";

interface PurdueLevel {
  level: string;
  name: string;
  tag: string;
  color: string;
  borderGlow: string;
  description: string;
  assets: string[];
  threatVectors: string[];
  abbMethodology: string;
}

const PURDUE_LEVELS: PurdueLevel[] = [
  {
    level: "Level 4 & 5",
    name: "Enterprise IT & Business Systems",
    tag: "Enterprise Domain",
    color: "#a78bfa",
    borderGlow: "rgba(167, 139, 250, 0.4)",
    description: "Corporate networks, ERP software, enterprise Active Directory, and business analytics. Primary entry vector for phishing, credential theft, and initial network compromise.",
    assets: ["Enterprise ERP (SAP/Odoo)", "Corporate Active Directory", "Email & Web Proxies", "Business Workstations"],
    threatVectors: ["Phishing & credential harvesting", "Enterprise software vulnerabilities (CVE/CWE)", "Ransomware staging and data exfiltration"],
    abbMethodology: "VAPT on web applications, ERP API endpoints, and authentication workflows to eliminate perimeter footholds before lateral movement into operational zones."
  },
  {
    level: "Level 3.5",
    name: "Industrial DMZ (IDMZ)",
    tag: "Critical Perimeter Boundary",
    color: "#22d3ee",
    borderGlow: "rgba(34, 211, 238, 0.4)",
    description: "The strict isolation barrier separating corporate enterprise IT from operational industrial networks. Mandated by IEC 62443 to block direct protocol routing between IT and plant floors.",
    assets: ["Data Historian Mirror", "Security Jump Hosts", "Patch Management Servers", "Dual-Homed Industrial Firewalls"],
    threatVectors: ["Cross-boundary protocol tunneling", "Compromised jump host session hijacking", "Shared Active Directory trusts spanning IT & OT"],
    abbMethodology: "Auditing firewall rulesets, verifying strict jump host MFA enforcement, terminating IT-to-OT routing, and ensuring historian replication without direct database connections."
  },
  {
    level: "Level 3",
    name: "Site Operations & Supervisory Control",
    tag: "SCADA & Operational Management",
    color: "#38bdf8",
    borderGlow: "rgba(56, 189, 248, 0.4)",
    description: "Control room servers, Central SCADA, Engineering Workstations, and centralized telemetry aggregators that manage wide plant processes.",
    assets: ["Central SCADA Servers", "Engineering Workstations (EWS)", "Process Historian", "Human-Machine Interface (HMI)"],
    threatVectors: ["Unauthorized logic modification via EWS", "Unauthenticated HMI screen control", "Legacy OS vulnerability exploitation on SCADA hosts"],
    abbMethodology: "Threat modeling supervisory workflows, locking down EWS USB ports and PowerShell policies with WinSecure benchmarks, and hardening Windows host endpoints."
  },
  {
    level: "Level 1 & 2",
    name: "Basic Control & Supervisory Units",
    tag: "Control Processing",
    color: "#34d399",
    borderGlow: "rgba(52, 211, 153, 0.4)",
    description: "Distributed Control Systems (DCS), Programmable Logic Controllers (PLCs), Remote Terminal Units (RTUs), and unit-level touchscreens.",
    assets: ["ABB Industrial Controllers", "Programmable Logic Controllers (PLCs)", "Remote Terminal Units (RTUs)", "Panel HMIs"],
    threatVectors: ["Unauthenticated Modbus TCP / OPC-UA command injection", "Firmware integrity manipulation", "Malformed packet denial-of-service on field controllers"],
    abbMethodology: "Assessing protocol communication security, testing control gateway segmentation, and verifying fail-safe logic baselines under communication loss scenarios."
  },
  {
    level: "Level 0",
    name: "Field Instrumentation & Physical Process",
    tag: "Physical Cyber Layer",
    color: "#fbbf24",
    borderGlow: "rgba(251, 191, 36, 0.4)",
    description: "The actual physical hardware: motors, pumps, robotic drives, safety instrumentation, and analog/digital sensors interacting with the physical world.",
    assets: ["Variable Frequency Drives (VFDs)", "Safety Instrumented Systems (SIS)", "Pressure/Flow Sensors", "Actuators & Relays"],
    threatVectors: ["Physical tampering with 4-20mA loops", "Safety override manipulation", "Sensor spoofing to induce unsafe physical operational states"],
    abbMethodology: "Aligning assessment with safety integrity levels (SIL), verifying SIS network isolation, and applying forensic frameworks from IEEE DRAS 2026 research (SAFER)."
  }
];

export function PurdueModelOTVisualizer() {
  const [activeLevelIndex, setActiveLevelIndex] = useState(1); // default to IDMZ (Level 3.5)

  const activeLevel = PURDUE_LEVELS[activeLevelIndex];

  return (
    <div className="viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-6 border border-purple-500/25 bg-gradient-to-br from-[#06021c] via-[#030014] to-[#040114]">
      <div className="scanner-line"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-500/15 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>Industrial Cybersecurity Architecture // IEC 62443</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1 font-sans">
            Purdue Model OT Assessment Navigator
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-300">
            ABB INTERNSHIP METHODOLOGY
          </span>
          <span className="px-2.5 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 hidden sm:inline">
            IEEE DRAS 2026 GROUNDED
          </span>
        </div>
      </div>

      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl">
        Interactive visualization of the industrial Purdue Model architecture for Operational Technology (OT), SCADA, and Industrial Control Systems (ICS). Explore how vulnerability assessments, threat modeling, and boundary defenses are applied across each operational zone based on real-world industrial practices at ABB.
      </p>

      {/* Purdue Model Interactive Layers Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
        
        {/* Left: Interactive Stack Tiers */}
        <div className="lg:col-span-5 space-y-2 font-mono">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider pb-1 flex items-center justify-between">
            <span>SELECT INDUSTRIAL ZONE</span>
            <span className="text-purple-400">CLICK TO INSPECT</span>
          </div>

          {PURDUE_LEVELS.map((lvl, idx) => {
            const isSelected = activeLevelIndex === idx;
            return (
              <button
                key={lvl.level}
                onClick={() => setActiveLevelIndex(idx)}
                className={`w-full text-left p-3.5 rounded-xl transition-all border relative overflow-hidden group ${
                  isSelected
                    ? "bg-purple-950/40 border-purple-400 shadow-[0_0_20px_rgba(167,139,250,0.25)] text-white scale-[1.02]"
                    : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:border-purple-500/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: lvl.color }}
                    ></span>
                    <span className="text-xs font-bold font-sans text-white">{lvl.level}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 group-hover:text-purple-300">
                    {lvl.tag}
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-300 truncate mt-1 pl-5">
                  {lvl.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Selected Zone Detailed Security Dossier */}
        <div className="lg:col-span-7 viewport rounded-2xl p-5 sm:p-6 space-y-5 border border-purple-500/30 bg-purple-950/20">
          
          {/* Zone Title & Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-500/15 pb-3">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: activeLevel.color, boxShadow: `0 0 10px ${activeLevel.color}` }}
              ></span>
              <span className="text-white font-bold text-lg font-sans">{activeLevel.level}: {activeLevel.name}</span>
            </div>
            <span className="space-tag">{activeLevel.tag}</span>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {activeLevel.description}
          </p>

          {/* Core Assets in Zone */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              Core Zone Assets & Equipment
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeLevel.assets.map((asset) => (
                <span
                  key={asset}
                  className="text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                >
                  {asset}
                </span>
              ))}
            </div>
          </div>

          {/* Primary Threat Vectors */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              Threat Vectors & Attack Surface
            </span>
            <ul className="space-y-1.5 text-xs text-rose-300/90 font-mono">
              {activeLevel.threatVectors.map((tv, i) => (
                <li key={i} className="flex items-start gap-2 bg-rose-950/20 border border-rose-900/30 p-2 rounded-lg">
                  <span className="text-rose-400 shrink-0">!</span>
                  <span>{tv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ABB Assessment Methodology */}
          <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-1">
            <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-wider font-bold block flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Applied Assessment Methodology (ABB & IEC 62443)
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {activeLevel.abbMethodology}
            </p>
          </div>

        </div>

      </div>

      {/* Bottom Citation to Research */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-purple-500/10 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-purple-400" />
          <span>Research Grounding: &quot;SAFER: An Evidence-Based Forensic Approach for Cyber-Physical Systems&quot; — IEEE DRAS 2026 (Accepted)</span>
        </div>
        <Link href="/achievements" className="text-purple-300 hover:text-white flex items-center gap-1">
          <span>View Publication Citation</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
