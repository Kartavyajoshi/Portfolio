"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Shield, 
  Search, 
  Terminal, 
  Crosshair, 
  Radio, 
  ExternalLink, 
  ArrowRight, 
  FolderGit2, 
  Cpu, 
  AlertTriangle,
  Lock,
  Layers
} from "lucide-react";
import { projects } from "@/data/projects";

interface RadarNode {
  id: string;
  slug: string;
  title: string;
  category: string;
  angle: number; // degrees 0-360
  distance: number; // 35 to 85% from center
  status: string;
  highlight: string;
  coreTech: string[];
  icon: typeof Shield;
}

const RADAR_NODES: RadarNode[] = [
  {
    id: "winsecure",
    slug: "winsecure",
    title: "WinSecure",
    category: "Windows Hardening & Audit",
    angle: 35,
    distance: 68,
    status: "Production Ready",
    highlight: "70+ CIS Benchmarks · 36 Subsystems · PowerShell Remediation",
    coreTech: ["Python", "Win32 API", "PowerShell", "CIS Baselines"],
    icon: Shield
  },
  {
    id: "intelcore-osint",
    slug: "intelcore-osint",
    title: "IntelCore-OSINT",
    category: "Passive Reconnaissance",
    angle: 95,
    distance: 52,
    status: "Active Framework",
    highlight: "11 Modular Engines · Shodan & VirusTotal · Zero Emission",
    coreTech: ["Python", "AsyncIO", "Shodan API", "DNS Forensics"],
    icon: Radio
  },
  {
    id: "agneyastra",
    slug: "agneyastra",
    title: "Agneyastra",
    category: "Exploitation Framework",
    angle: 160,
    distance: 80,
    status: "Active Offensive Tool",
    highlight: "Multi-Platform · Metasploitable2 Tested · Anti-Forensics",
    coreTech: ["Python", "Bash", "Metasploit", "Network Sockets"],
    icon: Terminal
  },
  {
    id: "malwarescope",
    slug: "malwarescope",
    title: "MalwareScope",
    category: "PE Reverse Engineering",
    angle: 220,
    distance: 65,
    status: "Active Analysis Tool",
    highlight: "PE Section Entropy · IAT Parsing · Disassembler & Hex View",
    coreTech: ["Python", "pefile", "Capstone", "Shannon Entropy"],
    icon: Layers
  },
  {
    id: "log-analyser",
    slug: "log-analyser",
    title: "Log Analyser",
    category: "Incident Triage & Anomaly",
    angle: 285,
    distance: 55,
    status: "Active Diagnostic Tool",
    highlight: "Automated Syslog Triage · Anomaly Correlation · SIEM Ready",
    coreTech: ["Python", "Regex", "SIEM NDJSON", "Statistical Heuristics"],
    icon: Cpu
  },
  {
    id: "secura-vault",
    slug: "secura-vault",
    title: "Secura-Vault",
    category: "Cryptographic Storage",
    angle: 335,
    distance: 72,
    status: "Stable Tool",
    highlight: "AES-256-GCM · Argon2id · Hardware Machine GUID Entropy",
    coreTech: ["Python", "Argon2id", "AES-256-GCM", "Hardware GUID"],
    icon: Lock
  }
];

export function CyberRadarDeck() {
  const [activeSlug, setActiveSlug] = useState<string>("winsecure");
  const [sweepAngle, setSweepAngle] = useState(0);

  // Smooth radar sweep angle loop
  useEffect(() => {
    const interval = setInterval(() => {
      setSweepAngle((prev) => (prev + 1.2) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const activeNode = RADAR_NODES.find((n) => n.slug === activeSlug) || RADAR_NODES[0];
  const activeProject = projects.find((p) => p.slug === activeSlug);

  return (
    <div className="viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-6 border border-purple-500/25 bg-gradient-to-b from-[#030014] via-[#080221] to-[#030014]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-500/15 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-xs font-mono text-purple-300 uppercase tracking-wider">
              OFFENSIVE RECONNAISSANCE RADAR // SECTOR 360°
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-sans">
            Tactical Security Systems Radar
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="px-2.5 py-1 rounded-lg bg-cyan-950/40 border border-cyan-800/40 text-cyan-300">
            RADAR SWEEP: {Math.round(sweepAngle)}°
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-purple-950/40 border border-purple-800/40 text-purple-300">
            TARGETS LOCKED: 6
          </span>
        </div>
      </div>

      {/* Main Radar & Intelligence Display Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Left: The Circular Cyber Radar Screen */}
        <div className="lg:col-span-6 flex items-center justify-center p-4">
          <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full border-2 border-purple-500/30 bg-[#02000f] shadow-[0_0_50px_rgba(139,92,246,0.15)] flex items-center justify-center overflow-hidden">
            
            {/* Concentric Range Rings */}
            <div className="absolute inset-4 rounded-full border border-purple-500/15"></div>
            <div className="absolute inset-14 rounded-full border border-cyan-500/15"></div>
            <div className="absolute inset-24 rounded-full border border-purple-500/20"></div>
            <div className="absolute inset-36 rounded-full border border-cyan-500/20"></div>

            {/* Crosshairs & Azimuth Lines */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-purple-500/20 pointer-events-none"></div>
            <div className="absolute inset-y-0 left-1/2 w-px bg-purple-500/20 pointer-events-none"></div>
            <div className="absolute inset-0 border border-purple-500/10 rotate-45 pointer-events-none"></div>

            {/* Rotating Scanner Beam Sweep */}
            <div
              className="absolute inset-0 pointer-events-none origin-center"
              style={{
                transform: `rotate(${sweepAngle}deg)`,
                background: "conic-gradient(from 0deg at 50% 50%, rgba(34, 211, 238, 0.25) 0deg, rgba(167, 139, 250, 0.08) 35deg, transparent 60deg)"
              }}
            ></div>

            {/* Radar Center Beacon */}
            <div className="relative z-10 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_15px_#22d3ee] flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            </div>

            {/* 6 Target Nodes on the Radar */}
            {RADAR_NODES.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              // Distance radius from center (center is at 50%, radius scaled to distance%)
              const r = (node.distance / 100) * 140; // max radius ~140px
              const x = Math.cos(rad) * r;
              const y = Math.sin(rad) * r;

              const isSelected = activeSlug === node.slug;
              // Calculate angular difference to current sweep for ping flash
              const angleDiff = Math.abs((sweepAngle - node.angle + 360) % 360);
              const isPinged = angleDiff < 18;

              return (
                <button
                  key={node.id}
                  onClick={() => setActiveSlug(node.slug)}
                  style={{
                    transform: `translate(${x}px, ${y}px)`
                  }}
                  className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 group p-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "scale-125"
                      : "hover:scale-110"
                  }`}
                  title={`${node.title} — ${node.category}`}
                >
                  {/* Ping wave pulse */}
                  {(isSelected || isPinged) && (
                    <span
                      className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
                        isSelected ? "bg-purple-400" : "bg-cyan-400"
                      }`}
                    ></span>
                  )}

                  {/* Target Node Icon Marker */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                      isSelected
                        ? "bg-purple-500 text-white border-2 border-white shadow-[0_0_15px_rgba(167,139,250,0.8)]"
                        : isPinged
                        ? "bg-cyan-400 text-black border border-white"
                        : "bg-black/80 text-cyan-300 border border-purple-500/40 hover:border-cyan-400"
                    }`}
                  >
                    {node.title.charAt(0)}
                  </div>

                  {/* Label tooltip on radar */}
                  <span
                    className={`absolute left-8 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded text-[9px] font-mono whitespace-nowrap transition-opacity pointer-events-none ${
                      isSelected
                        ? "bg-purple-900/90 text-white border border-purple-400 opacity-100"
                        : "bg-black/90 text-slate-400 opacity-60 group-hover:opacity-100"
                    }`}
                  >
                    {node.title}
                  </span>
                </button>
              );
            })}

            {/* Radar Coordinates Overlay */}
            <div className="absolute top-3 left-4 text-[9px] font-mono text-slate-500 pointer-events-none">
              GRID: KJ-SEC-ORBIT
            </div>
            <div className="absolute bottom-3 right-4 text-[9px] font-mono text-purple-400/80 pointer-events-none">
              SWEEP FREQ: 33.3Hz
            </div>
          </div>
        </div>

        {/* Right: Tactical Target Dossier Card */}
        <div className="lg:col-span-6 space-y-4">
          <div className="viewport rounded-2xl p-5 sm:p-6 space-y-4 border border-purple-500/30 bg-purple-950/20">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-500/15 pb-3">
              <div className="flex items-center gap-2">
                <span className="space-tag">{activeNode.category}</span>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded-full">
                  {activeNode.status}
                </span>
              </div>
              <span className="text-[11px] font-mono text-purple-300 flex items-center gap-1">
                <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
                <span>BEARING: {activeNode.angle}°</span>
              </span>
            </div>

            <div>
              <h4 className="text-2xl font-extrabold text-white font-sans tracking-tight flex items-center gap-2">
                <span>{activeNode.title}</span>
              </h4>
              <p className="text-xs text-purple-300 font-mono mt-1">{activeNode.highlight}</p>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {activeProject?.description || "High-performance cybersecurity tooling engineered for penetration testing and automated security evaluation."}
            </p>

            {/* Screenshots counter if any */}
            {activeProject?.screenshots && activeProject.screenshots.length > 0 && (
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-950/30 border border-cyan-500/20 px-3 py-1.5 rounded-lg w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>{activeProject.screenshots.length} GUI Intelligence Captures Included</span>
              </div>
            )}

            {/* Core Tech Stack */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Primary Technologies & Toolchain
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeNode.coreTech.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-3 border-t border-purple-500/10">
              <Link
                href={`/projects/${activeNode.slug}`}
                className="btn-glow px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5 font-medium"
              >
                <span>Open Full Mission Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {activeProject?.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass px-3.5 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Target Selection Strip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {RADAR_NODES.map((node) => (
              <button
                key={node.id}
                onClick={() => setActiveSlug(node.slug)}
                className={`py-2 px-1 text-center rounded-xl font-mono text-[11px] transition-all border ${
                  activeSlug === node.slug
                    ? "bg-purple-600/30 border-purple-400 text-white font-bold shadow-[0_0_12px_rgba(167,139,250,0.3)]"
                    : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:border-purple-500/30"
                }`}
              >
                <span className="block truncate">{node.title}</span>
                <span className="text-[9px] text-slate-500 block">{node.angle}°</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
