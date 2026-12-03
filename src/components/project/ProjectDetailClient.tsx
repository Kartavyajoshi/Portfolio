"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Maximize2, Check, FolderGit2 } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Project, ProjectScreenshot } from "@/types";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export function ProjectDetailClient({ project }: { project: Project }) {
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-10">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to All Projects</span>
      </Link>

      {/* Header & Metrics Strip */}
      <Reveal className="space-y-4">
        <SpotlightCard className="rounded-2xl p-6 sm:p-10">
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge-accent">{project.category}</span>
              <span className="badge-neutral">{project.status}</span>
              {project.version && <span className="badge-neutral">{project.version}</span>}
              <span className="font-mono text-xs text-slate-400 ml-auto">
                {project.date}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="linear-heading text-3xl sm:text-5xl font-bold tracking-tight">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed max-w-3xl">
                {project.generalSummary}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-4xl">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-solid px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>
                    {project.isPrivateRepo
                      ? "Private Lab Tool · View GitHub Profile"
                      : "View Source Code on GitHub"}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Live Documentation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </header>
        </SpotlightCard>

        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((m) => (
              <SpotlightCard key={m.label} className="rounded-xl p-4">
                <div className="font-mono text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  {m.label}
                </div>
                <div className="text-sm sm:text-base font-bold text-white mt-1 tabular-nums">
                  {m.value}
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </Reveal>

      {/* Screenshots — Minimalist Dark App Frames */}
      {project.screenshots && project.screenshots.length > 0 && (
        <Reveal delay={80}>
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h2 className="text-xl font-bold text-white tracking-tight">Interface Captures</h2>
              <span className="font-mono text-xs text-slate-400">
                {project.screenshots.length} screenshots
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.screenshots.map((s, idx) => (
                <SpotlightCard key={idx} className="rounded-xl clean-card-lift group">
                  <div>
                    {/* Top Window Chrome Bar */}
                    <div className="px-4 h-9 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                          <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                          <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                        </div>
                        <span className="font-mono text-[11px] text-slate-400 truncate">
                          {s.category ? `${s.category} · ${s.caption}` : s.caption}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveScreenshot(s)}
                        aria-label={`Expand screenshot: ${s.caption}`}
                        className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors shrink-0"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Unobstructed Screenshot Viewport */}
                    <div
                      onClick={() => setActiveScreenshot(s)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveScreenshot(s);
                        }
                      }}
                      aria-label={`Zoom screenshot: ${s.caption}`}
                      className="relative aspect-video overflow-hidden bg-[#04060d] border-b border-white/[0.07] cursor-pointer"
                    >
                      <Image
                        src={s.url}
                        alt={s.caption}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Clean Caption & Description Underneath */}
                  <div className="p-4 space-y-1">
                    <p className="text-sm font-semibold text-white">{s.caption}</p>
                    {s.description && (
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {s.description}
                      </p>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* Breakdown */}
      <Reveal delay={120}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <SpotlightCard className="rounded-xl p-6">
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white tracking-tight">
                  Why This Was Built &amp; Problem Solved
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.problemStatement}
                </p>
                {project.threatModel && (
                  <div className="pt-3 border-t border-white/[0.08]">
                    <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-sky-400 mb-1.5">
                      Threat Context
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.threatModel}
                    </p>
                  </div>
                )}
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-xl p-6">
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white tracking-tight">Key Capabilities</h2>
                <ul className="space-y-2.5">
                  {project.keyFeatures.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-xl p-6">
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-white tracking-tight">System Architecture</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.architectureSummary}
                </p>
                {project.architectureLayers && project.architectureLayers.length > 0 && (
                  <div className="space-y-3 pt-2">
                    {project.architectureLayers.map((layer, i) => (
                      <div
                        key={i}
                        className="border-l-2 border-sky-400/70 pl-4 py-1 space-y-1"
                      >
                        <span className="text-sm font-semibold text-white block">
                          {layer.name}
                        </span>
                        <p className="text-xs text-slate-400 leading-relaxed">{layer.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </SpotlightCard>
          </div>

          <div className="space-y-5">
            <SpotlightCard className="rounded-xl p-5">
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-white tracking-tight">Technical Stack</h2>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-mono text-[11px] text-slate-400 block font-semibold mb-0.5">
                      Core Technologies
                    </span>
                    <span className="text-slate-300 leading-relaxed">
                      {project.technologies.core.join(" · ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-slate-400 block font-semibold mb-0.5">
                      Security Domains
                    </span>
                    <span className="text-slate-300 leading-relaxed">
                      {project.technologies.security.join(" · ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-slate-400 block font-semibold mb-0.5">
                      Platforms
                    </span>
                    <span className="text-slate-300 leading-relaxed">
                      {project.technologies.infrastructure.join(" · ")}
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {project.verifiedCapabilities && project.verifiedCapabilities.length > 0 && (
              <SpotlightCard className="rounded-xl p-5">
                <div className="space-y-3">
                  <h2 className="text-sm font-bold text-white tracking-tight">Verified Testing</h2>
                  <ul className="space-y-2">
                    {project.verifiedCapabilities.map((v, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            )}

            <SpotlightCard className="rounded-xl p-5">
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-white tracking-tight">Questions or Demo?</h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Interested in architecture details or collaboration?
                </p>
                <Link
                  href="/contact"
                  className="btn-secondary block text-center px-4 py-2 rounded-lg text-xs font-semibold"
                >
                  Get in Touch →
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </Reveal>

      {activeScreenshot && (
        <Lightbox screenshot={activeScreenshot} onClose={() => setActiveScreenshot(null)} />
      )}
    </div>
  );
}
