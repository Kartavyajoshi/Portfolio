"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  ExternalLink, 
  FolderGit2, 
  ArrowRight, 
  ZoomIn, 
  CheckCircle2, 
  Terminal, 
  Layers, 
  Lock,
  Cpu
} from "lucide-react";
import { projects } from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { ProjectScreenshot } from "@/types";

export function FlagshipWinSecureShowcase() {
  const winsecure = projects.find((p) => p.slug === "winsecure") || projects[0];
  const [selectedScreenshotIndex, setSelectedScreenshotIndex] = useState(0);
  const [lightboxScreenshot, setLightboxScreenshot] = useState<ProjectScreenshot | null>(null);

  const activeScreenshot = winsecure.screenshots[selectedScreenshotIndex] || winsecure.screenshots[0];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-purple-500/15 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Flagship Offensive Security Platform</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1 font-sans">
            WinSecure — Enterprise Configuration Hardening Cockpit
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-300 font-mono text-xs">
            v2.6.0 Aegis Vanguard
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 font-mono text-xs">
            100% Offline Air-Gapped
          </span>
        </div>
      </div>

      {/* Main Showcase Viewport */}
      <div className="viewport hud-corners rounded-2xl p-6 sm:p-8 space-y-8 bg-gradient-to-br from-[#080221] via-[#030014] to-[#040114]">
        <div className="scanner-line"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Screenshot Frame with Tab Switcher */}
          <div className="lg:col-span-7 space-y-4">
            {/* Active Screenshot Display */}
            <div
              onClick={() => setLightboxScreenshot(activeScreenshot)}
              className="relative aspect-video rounded-xl overflow-hidden border border-purple-500/30 bg-black/60 cursor-pointer group shadow-[0_0_40px_rgba(139,92,246,0.15)]"
            >
              <img
                src={activeScreenshot.url}
                alt={activeScreenshot.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-white">
                  <ZoomIn className="w-4 h-4 text-cyan-400" />
                  <span>Click to Expand High-Resolution Viewport ({selectedScreenshotIndex + 1}/5)</span>
                </div>
              </div>

              {/* Watermark Tag */}
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 border border-purple-500/30 text-[10px] font-mono text-purple-300">
                GUI CAPTURE // {activeScreenshot.category}
              </div>
            </div>

            {/* Screenshot Caption */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <div className="text-xs font-bold text-white font-sans flex items-center justify-between">
                <span>{activeScreenshot.caption}</span>
                <span className="text-[10px] font-mono text-slate-500">
                  CAPTURE 0{selectedScreenshotIndex + 1} OF 0{winsecure.screenshots.length}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                {activeScreenshot.description}
              </p>
            </div>

            {/* Thumbnail Navigation Selector */}
            <div className="grid grid-cols-5 gap-2">
              {winsecure.screenshots.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedScreenshotIndex(idx)}
                  className={`aspect-video rounded-lg overflow-hidden border transition-all relative ${
                    selectedScreenshotIndex === idx
                      ? "border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.5)] scale-105"
                      : "border-white/10 opacity-50 hover:opacity-100"
                  }`}
                >
                  <img src={s.url} alt={s.caption} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Technical Capabilities & Metrics */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="space-tag">Flagship Architecture</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-sans">
                Deterministic Windows Audit & PowerShell Remediation
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                WinSecure evaluates 36 Windows subsystems, computes Bayesian attack paths, scores host blast radius, and emits automated, syntax-validated PowerShell hardening scripts.
              </p>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="viewport rounded-xl p-3 space-y-0.5 bg-black/40">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Subsystems</span>
                <span className="text-base font-bold text-cyan-300 font-mono">36 Core Domains</span>
              </div>
              <div className="viewport rounded-xl p-3 space-y-0.5 bg-black/40">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Assertions</span>
                <span className="text-base font-bold text-purple-300 font-mono">62+ Evaluated</span>
              </div>
              <div className="viewport rounded-xl p-3 space-y-0.5 bg-black/40">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Air-Gap Mode</span>
                <span className="text-base font-bold text-emerald-400 font-mono">100% Offline</span>
              </div>
              <div className="viewport rounded-xl p-3 space-y-0.5 bg-black/40">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Automated Tests</span>
                <span className="text-base font-bold text-amber-300 font-mono">108 CI Passing</span>
              </div>
            </div>

            {/* Core Capabilities Checklist */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Verified Capabilities
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                  <span>LSA RunAsPPL, Credential Guard, BitLocker, VBS/HVCI auditing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                  <span>Bayesian attack path kill-chain graph & Blast Radius scoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                  <span>Syntax-validated PowerShell remediation & rollback generator</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                  <span>NDJSON event streaming to enterprise SIEM (Splunk, Elastic, Sentinel)</span>
                </li>
              </ul>
            </div>

            {/* Direct Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-purple-500/10">
              <Link
                href="/projects/winsecure"
                className="btn-glow px-4 py-2.5 rounded-xl text-xs font-mono font-medium flex items-center gap-2"
              >
                <span>Full Technical Spec</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {winsecure.githubUrl && (
                <a
                  href={winsecure.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass px-4 py-2.5 rounded-xl text-xs font-mono text-slate-300 hover:text-white flex items-center gap-2"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Lightbox for full-resolution screenshot inspection */}
      {lightboxScreenshot && (
        <Lightbox screenshot={lightboxScreenshot} onClose={() => setLightboxScreenshot(null)} />
      )}
    </div>
  );
}
