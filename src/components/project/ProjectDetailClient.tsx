"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FolderGit2, ZoomIn } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Project, ProjectScreenshot } from "@/types";

export function ProjectDetailClient({ project }: { project: Project }) {
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-10">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-purple-300 transition-colors group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /><span>Back to Mission Archives</span>
      </Link>
      <div className="viewport hud-corners rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="scanner-line"></div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="space-tag">{project.category}</span>
          <span className="space-tag">{project.status}</span>
          {project.version && <span className="space-tag">{project.version}</span>}
        </div>
        <div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-sans">{project.title}</h1>
          <p className="text-purple-300 font-mono text-sm mt-2">{project.tagline}</p>
        </div>
        <p className="text-slate-300 text-base leading-relaxed max-w-4xl">{project.description}</p>
        <div className="flex flex-wrap gap-3">
          {project.githubUrl && (<a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-glass px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 font-mono"><FolderGit2 className="w-4 h-4 text-purple-300" /><span>Source Repository</span><ExternalLink className="w-3 h-3 text-slate-500" /></a>)}
          {project.liveUrl && (<a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-glow px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 font-mono"><span>Launch</span><ExternalLink className="w-4 h-4" /></a>)}
        </div>
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-purple-500/10">
            {project.metrics.map((m) => (<div key={m.label} className="text-center"><div className="text-2xl font-bold text-purple-300 font-mono">{m.value}</div><div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{m.label}</div></div>))}
          </div>
        )}
      </div>
      {project.screenshots && project.screenshots.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyan-400 twinkle"></span>Visual Intelligence — {project.screenshots.length} Captures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.screenshots.map((s, idx) => (
              <div key={idx} onClick={() => setActiveScreenshot(s)} className="viewport rounded-xl overflow-hidden cursor-pointer group hover:border-purple-400/40 transition-all">
                <div className="relative aspect-video overflow-hidden bg-black/30">
                  <img src={s.url} alt={s.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div className="flex items-center gap-2 text-sm text-white"><ZoomIn className="w-4 h-4" /><span>Expand Viewport</span></div>
                  </div>
                </div>
                <div className="p-3"><p className="text-sm text-white font-medium">{s.caption}</p>{s.description && <p className="text-xs text-slate-500 mt-1">{s.description}</p>}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="viewport rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-white">Mission Capabilities</h2>
            <ul className="space-y-2.5">{project.keyFeatures.map((f, i) => (<li key={i} className="flex items-start gap-3 text-sm text-slate-300"><span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0"></span><span className="leading-relaxed">{f}</span></li>))}</ul>
          </div>
          {project.architectureSummary && (
            <div className="viewport rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold text-white">System Architecture</h2>
              <p className="text-sm text-slate-400 leading-relaxed">{project.architectureSummary}</p>
              {project.architectureLayers && project.architectureLayers.length > 0 && (<div className="space-y-2 pt-2">{project.architectureLayers.map((layer, i) => (<div key={i} className="border-l-2 border-purple-500/30 pl-4 py-1"><span className="text-white text-sm font-medium">{layer.name}</span><p className="text-xs text-slate-500">{layer.description}</p></div>))}</div>)}
            </div>
          )}
          {project.plannedFeatures && project.plannedFeatures.length > 0 && (
            <div className="viewport rounded-2xl p-6 space-y-3 opacity-70">
              <h2 className="text-sm font-bold text-slate-400">Future Trajectory</h2>
              <ul className="space-y-1.5">{project.plannedFeatures.map((pf, i) => (<li key={i} className="flex items-start gap-2 text-xs text-slate-500"><span className="w-1 h-1 rounded-full bg-slate-600 mt-1.5 shrink-0"></span><span>{pf}</span></li>))}</ul>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="viewport rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Engine Specifications</h2>
            <div className="space-y-3 text-xs">
              <div><span className="text-slate-500 block font-mono text-[10px] uppercase">Core Stack</span><span className="text-slate-300">{project.technologies.core.join(" · ")}</span></div>
              <div><span className="text-slate-500 block font-mono text-[10px] uppercase">Security Domain</span><span className="text-slate-300">{project.technologies.security.join(" · ")}</span></div>
            </div>
          </div>
          <div className="viewport rounded-2xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-white">Establish Contact</h2>
            <p className="text-xs text-slate-500">Interested in this tool? Reach out for demos or integration.</p>
            <Link href="/contact" className="btn-glow block text-center px-4 py-2 rounded-xl text-xs font-mono">Open Comms Channel →</Link>
          </div>
        </div>
      </div>
      {activeScreenshot && <Lightbox screenshot={activeScreenshot} onClose={() => setActiveScreenshot(null)} />}
    </div>
  );
}
