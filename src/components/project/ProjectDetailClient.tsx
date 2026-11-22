"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  ExternalLink, 
  FolderGit2, 
  FileText, 
  ShieldCheck, 
  Layers, 
  Lock,
  ZoomIn,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Project, ProjectScreenshot } from "@/types";

export function ProjectDetailClient({ project }: { project: Project }) {
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="space-y-6 border-b border-[#1c273c] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="px-2.5 py-1 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 font-semibold">
            {project.category}
          </span>
          <span className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-700 text-neutral-300">
            Status: {project.status}
          </span>
          {project.version && (
            <span className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
              {project.version}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black text-neutral-100 font-sans tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-xl text-emerald-400/90 font-mono">
            {project.tagline}
          </p>
        </div>

        <p className="text-base sm:text-lg text-neutral-300 font-sans leading-relaxed max-w-4xl">
          {project.description}
        </p>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-lg bg-[#0d1424] border border-[#233552] hover:border-cyan-500/50 text-neutral-200 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <span>Inspect Source Repository</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-lg bg-emerald-500 text-neutral-950 font-bold hover:bg-emerald-400 transition-colors flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Launch Live Portal</span>
            </a>
          )}
        </div>

        {/* Empirical Metrics Bar */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-[#0b101c] p-3.5 rounded-xl border border-[#1b263b]">
                <div className="text-xl sm:text-2xl font-bold text-emerald-400">{m.value}</div>
                <div className="text-[11px] text-neutral-400 mt-1 uppercase tracking-wider">{m.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 1: Problem Statement & Motivation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#0b101c] border border-[#1b263b] p-6 rounded-xl space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-400 font-semibold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Problem Statement</span>
          </div>
          <p className="text-sm text-neutral-300 font-sans leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        <div className="bg-[#0b101c] border border-[#1b263b] p-6 rounded-xl space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Motivation & Engineering Objective</span>
          </div>
          <p className="text-sm text-neutral-300 font-sans leading-relaxed">
            {project.motivation}
          </p>
        </div>
      </div>

      {/* Section 2: Architecture & Threat Model */}
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span>System Design & Architecture</span>
          </div>
          <h2 className="text-2xl font-bold text-neutral-100 font-sans">
            Technical Architecture & Isolation Model
          </h2>
          <p className="text-sm text-neutral-300 font-sans leading-relaxed max-w-3xl">
            {project.architectureSummary}
          </p>
          {project.threatModel && (
            <div className="mt-3 p-4 rounded-lg bg-[#080d17] border border-[#1a2538] text-xs text-neutral-300 font-mono leading-relaxed">
              <span className="text-cyan-400 font-bold uppercase tracking-wider block mb-1">Threat Model:</span>
              {project.threatModel}
            </div>
          )}
        </div>

        {/* Architecture Layers */}
        {project.architectureLayers && project.architectureLayers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {project.architectureLayers.map((layer) => (
              <div key={layer.name} className="bg-[#0b101c] border border-[#1c273e] p-5 rounded-xl space-y-3">
                <div className="text-sm font-bold text-emerald-400">
                  {layer.name}
                </div>
                <p className="text-neutral-300 font-sans text-xs leading-relaxed">
                  {layer.description}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-[#172236]">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Key Components:</div>
                  <ul className="space-y-1 text-neutral-400">
                    {layer.keyComponents.map((c) => (
                      <li key={c} className="flex items-start gap-1.5">
                        <span className="text-emerald-500 font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 3: Verified Capabilities vs Planned */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#0b101c] border border-[#1b263b] p-6 rounded-xl space-y-4">
          <div className="font-mono text-xs text-emerald-400 font-semibold uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Verified Implemented Capabilities</span>
          </div>
          <ul className="space-y-2.5 text-xs font-mono text-neutral-300">
            {project.verifiedCapabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#0b101c] border border-[#1b263b] p-6 rounded-xl space-y-4">
          <div className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Security & Containment Considerations</span>
          </div>
          <ul className="space-y-2.5 text-xs font-mono text-neutral-300">
            {project.securityConsiderations.map((sec) => (
              <li key={sec} className="flex items-start gap-2">
                <span className="text-cyan-400 font-bold">🔒</span>
                <span>{sec}</span>
              </li>
            ))}
          </ul>
          {project.plannedFeatures && project.plannedFeatures.length > 0 && (
            <div className="pt-4 border-t border-[#1a2538] space-y-2">
              <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
                Planned Future Work (Not Yet Implemented):
              </div>
              <ul className="space-y-1 text-[11px] font-mono text-neutral-400">
                {project.plannedFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <span className="text-neutral-600">○</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Section 4: Testing Methodology */}
      <div className="bg-[#090d17] border border-[#182338] p-6 rounded-xl space-y-2 font-mono text-xs">
        <span className="text-neutral-400 uppercase tracking-wider font-semibold block">
          Testing & Validation Methodology:
        </span>
        <p className="text-neutral-300 font-sans leading-relaxed">
          {project.testingMethodology}
        </p>
      </div>

      {/* Section 5: Screenshot & Evidence Gallery */}
      {project.screenshots.length > 0 && (
        <div className="space-y-6 pt-4 border-t border-[#1c273c]">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1">
                Visual Evidence
              </div>
              <h2 className="text-2xl font-bold text-neutral-100 font-sans">
                Screenshots & Operational Telemetry
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-400">
              Click any image to enlarge
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.screenshots.map((s, idx) => (
              <div
                key={idx}
                onClick={() => setActiveScreenshot(s)}
                className="group cursor-pointer bg-[#0c111e] border border-[#1e2a40] hover:border-emerald-500/50 rounded-xl overflow-hidden flex flex-col transition-all"
              >
                <div className="relative h-44 w-full bg-[#070b13] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.url}
                    alt={s.caption}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <div className="px-3 py-1.5 rounded-lg bg-black/80 text-emerald-400 font-mono text-xs flex items-center gap-1.5 border border-emerald-500/40">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>View Screenshot</span>
                    </div>
                  </div>
                  {s.category && (
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/80 backdrop-blur-md text-neutral-300 border border-neutral-700">
                      {s.category}
                    </div>
                  )}
                </div>
                <div className="p-3.5 space-y-1">
                  <div className="font-semibold text-xs text-neutral-200 group-hover:text-emerald-400 transition-colors">
                    {s.caption}
                  </div>
                  {s.description && (
                    <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed font-sans">
                      {s.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 6: Technologies Breakdown */}
      <div className="space-y-4 pt-4 border-t border-[#1c273c]">
        <div className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
          Stack & Toolchain
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b] space-y-2">
            <span className="text-neutral-400 uppercase text-[10px] block">Core Technologies</span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.core.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b] space-y-2">
            <span className="text-neutral-400 uppercase text-[10px] block">Security & Protocols</span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.security.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800/40">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#0b101c] p-4 rounded-xl border border-[#1b263b] space-y-2">
            <span className="text-neutral-400 uppercase text-[10px] block">Infrastructure & DevOps</span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.infrastructure.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Viewer */}
      <Lightbox
        screenshot={activeScreenshot}
        onClose={() => setActiveScreenshot(null)}
      />
    </div>
  );
}
