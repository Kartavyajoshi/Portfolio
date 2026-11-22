"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FolderGit2, ZoomIn, Check, Terminal, Layers, ShieldCheck, AlertCircle } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Project, ProjectScreenshot } from "@/types";

export function ProjectDetailClient({ project }: { project: Project }) {
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* Return link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-emerald-400 text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>cd .. / return to /projects</span>
        </Link>
      </div>

      {/* Main Spec Banner */}
      <div className="border border-neutral-800 bg-black p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900 pb-3 text-[11px] text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-400 text-black px-1.5 py-0.2 font-bold">SPEC_INSPECT</span>
            <span className="text-white font-bold">{project.title}</span>
            {project.version && <span className="text-neutral-400">{project.version}</span>}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-neutral-400">CATEGORY: [{project.category}]</span>
            <span className="text-emerald-400">STATUS: [{project.status}]</span>
          </div>
        </div>

        <div className="space-y-1">
          <h1 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h1>
          <p className="text-emerald-400 font-bold text-xs sm:text-sm">
            {project.tagline}
          </p>
        </div>

        <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed max-w-4xl">
          {project.description}
        </p>

        {/* Action Controls */}
        <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-emerald-400 hover:border-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Clone / Inspect GitHub Repository</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 bg-emerald-400 text-black font-bold hover:bg-emerald-300 transition-colors flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Launch Live Engine</span>
            </a>
          )}
        </div>

        {/* Metrics Grid */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="pt-3 border-t border-neutral-900 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
            {project.metrics.map((m) => (
              <div key={m.label} className="border border-neutral-900 bg-neutral-950 p-2.5">
                <div className="text-emerald-400 font-bold text-base sm:text-lg">{m.value}</div>
                <div className="text-neutral-500 text-[10px] uppercase">{m.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Screenshot Buffer Viewer (for projects with screenshots like WinSecure) */}
      {project.screenshots && project.screenshots.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
            <span className="text-white font-bold text-xs flex items-center gap-2">
              <span className="text-emerald-400">#</span>
              <span>VERIFIED SCREENSHOT BUFFERS ({project.screenshots.length} CAPTURES)</span>
            </span>
            <span className="text-neutral-500 text-[11px]">[CLICK TO EXPAND INSPECTOR]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.screenshots.map((s, idx) => (
              <div
                key={idx}
                onClick={() => setActiveScreenshot(s)}
                className="group border border-neutral-800 bg-black hover:border-emerald-500/60 transition-colors cursor-pointer"
              >
                <div className="bg-neutral-950 px-2.5 py-1 border-b border-neutral-800 flex items-center justify-between text-[10px] text-neutral-500">
                  <span className="text-neutral-400 font-bold">BUFFER: 0{idx + 1}_{s.caption.slice(0, 24).replace(/\s+/g, "_").toLowerCase()}.raw</span>
                  <span className="group-hover:text-emerald-400 flex items-center gap-1">
                    <ZoomIn className="w-3 h-3" />
                    <span>ZOOM</span>
                  </span>
                </div>
                <div className="relative aspect-video overflow-hidden bg-neutral-950 flex items-center justify-center">
                  <img
                    src={s.url}
                    alt={s.caption}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-2.5 bg-neutral-950/80 border-t border-neutral-900">
                  <p className="text-neutral-200 text-xs font-bold">{s.caption}</p>
                  {s.description && (
                    <p className="text-neutral-500 text-[11px] mt-0.5 leading-relaxed">{s.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Architecture & Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Details & Features */}
        <div className="lg:col-span-2 space-y-6">
          {/* Implemented Modules */}
          <div className="border border-neutral-800 bg-black p-4 space-y-3">
            <h2 className="text-white font-bold text-xs border-b border-neutral-900 pb-2">
              VERIFIED IMPLEMENTED CAPABILITIES
            </h2>
            <ul className="space-y-2 text-neutral-300 text-xs">
              {project.keyFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold shrink-0">[x]</span>
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture / Threat Model Breakdown */}
          {project.architectureSummary && (
            <div className="border border-neutral-800 bg-black p-4 space-y-2">
              <h2 className="text-white font-bold text-xs border-b border-neutral-900 pb-2">
                SYSTEM ARCHITECTURE & EXECUTION MODEL
              </h2>
              <p className="text-neutral-400 text-xs leading-relaxed">
                {project.architectureSummary}
              </p>
              {project.architectureLayers && project.architectureLayers.length > 0 && (
                <div className="pt-2 space-y-2">
                  {project.architectureLayers.map((layer, i) => (
                    <div key={i} className="border-l border-neutral-800 pl-3 py-0.5">
                      <span className="text-white font-bold">{layer.name}:</span>{" "}
                      <span className="text-neutral-400">{layer.description}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Planned Features */}
          {project.plannedFeatures && project.plannedFeatures.length > 0 && (
            <div className="border border-neutral-800 bg-neutral-950/40 p-4 space-y-2">
              <h2 className="text-neutral-400 font-bold text-xs border-b border-neutral-900 pb-2">
                ROADMAP / FUTURE MODULES
              </h2>
              <ul className="space-y-1.5 text-neutral-500 text-xs">
                {project.plannedFeatures.map((pf, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-neutral-600">[ ]</span>
                    <span>{pf}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Col: Metadata & Stack */}
        <div className="space-y-4">
          <div className="border border-neutral-800 bg-black p-4 space-y-3">
            <h2 className="text-white font-bold text-xs border-b border-neutral-900 pb-2">
              ENGINE SPECIFICATIONS
            </h2>
            <div className="space-y-2 text-[11px]">
              <div>
                <span className="text-neutral-500 block">CORE_RUNTIME:</span>
                <span className="text-neutral-300">{project.technologies.core.join(", ")}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">SECURITY_TARGETS:</span>
                <span className="text-neutral-300">{project.technologies.security.join(", ")}</span>
              </div>
              <div>
                <span className="text-neutral-500 block">REPO_VISIBILITY:</span>
                <span className="text-emerald-400">Public GitHub Pushed</span>
              </div>
              <div>
                <span className="text-neutral-500 block">AUDIT_TYPE:</span>
                <span className="text-neutral-300">Offensive / Configuration / Forensics</span>
              </div>
            </div>
          </div>

          <div className="border border-neutral-800 bg-black p-4 space-y-2">
            <h2 className="text-white font-bold text-xs border-b border-neutral-900 pb-2">
              DISPATCH
            </h2>
            <p className="text-neutral-500 text-[11px]">
              Need technical documentation, tool demonstration, or tailored red-team integration?
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="block text-center px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-emerald-400 text-xs"
              >
                Inquire via Secure Dispatch ↗
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for Zoom */}
      {activeScreenshot && (
        <Lightbox
          screenshot={activeScreenshot}
          onClose={() => setActiveScreenshot(null)}
        />
      )}
    </div>
  );
}
