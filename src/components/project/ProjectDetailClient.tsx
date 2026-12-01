"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ZoomIn, Check, FolderGit2 } from "lucide-react";
import { Lightbox } from "@/components/ui/Lightbox";
import { Project, ProjectScreenshot } from "@/types";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ProjectDetailClient({ project }: { project: Project }) {
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to All Projects</span>
      </Link>

      {/* Header */}
      <Reveal>
        <header className="clean-card rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-accent">{project.category}</span>
            <span className="badge-neutral">{project.status}</span>
            {project.version && <span className="badge-neutral">{project.version}</span>}
            <span className="text-xs font-medium text-[var(--ink-muted)] ml-auto">
              {project.date}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[var(--ink)] leading-relaxed max-w-3xl">
              {project.generalSummary}
            </p>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-4xl">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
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

          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--border)]">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded-xl bg-[var(--surface-subtle)]/60 border border-[var(--border)]"
                >
                  <div className="text-[11px] font-medium text-[var(--ink-muted)]">{m.label}</div>
                  <div className="text-sm sm:text-base font-bold text-[var(--ink)] mt-0.5 tabular-nums">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </header>
      </Reveal>

      {/* Screenshots */}
      {project.screenshots && project.screenshots.length > 0 && (
        <Reveal delay={80}>
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <h2 className="text-xl font-bold text-[var(--ink)]">Interface Captures</h2>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {project.screenshots.length} screenshots
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.screenshots.map((s, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveScreenshot(s)}
                  className="clean-card clean-card-lift rounded-xl overflow-hidden cursor-pointer group"
                >
                  <div className="relative aspect-video overflow-hidden bg-[var(--surface-subtle)] border-b border-[var(--border)]">
                    <Image
                      src={s.url}
                      alt={s.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-lg bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] shadow flex items-center gap-1.5">
                        <ZoomIn className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>Expand</span>
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-sm font-semibold text-[var(--ink)]">{s.caption}</p>
                    {s.description && (
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {s.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* Breakdown */}
      <Reveal delay={120}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="clean-card rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[var(--ink)]">
                Why This Was Built &amp; Problem Solved
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {project.problemStatement}
              </p>
              {project.threatModel && (
                <div className="pt-3 border-t border-[var(--border)]">
                  <div className="text-xs font-semibold text-[var(--accent)] mb-1">
                    Threat Context
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.threatModel}
                  </p>
                </div>
              )}
            </div>

            <div className="clean-card rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[var(--ink)]">Key Capabilities</h2>
              <ul className="space-y-2.5">
                {project.keyFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                    <span className="leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="clean-card rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[var(--ink)]">System Architecture</h2>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {project.architectureSummary}
              </p>
              {project.architectureLayers && project.architectureLayers.length > 0 && (
                <div className="space-y-3 pt-2">
                  {project.architectureLayers.map((layer, i) => (
                    <div
                      key={i}
                      className="border-l-2 border-[var(--accent)] pl-4 py-1 space-y-1"
                    >
                      <span className="text-sm font-semibold text-[var(--ink)] block">
                        {layer.name}
                      </span>
                      <p className="text-xs text-[var(--ink-secondary)]">{layer.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <div className="clean-card rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-bold text-[var(--ink)]">Technical Stack</h2>
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[var(--ink-muted)] block font-semibold mb-0.5">
                    Core Technologies
                  </span>
                  <span className="text-[var(--ink-secondary)]">
                    {project.technologies.core.join(" · ")}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block font-semibold mb-0.5">
                    Security Domains
                  </span>
                  <span className="text-[var(--ink-secondary)]">
                    {project.technologies.security.join(" · ")}
                  </span>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block font-semibold mb-0.5">
                    Platforms
                  </span>
                  <span className="text-[var(--ink-secondary)]">
                    {project.technologies.infrastructure.join(" · ")}
                  </span>
                </div>
              </div>
            </div>

            {project.verifiedCapabilities && project.verifiedCapabilities.length > 0 && (
              <div className="clean-card rounded-xl p-5 space-y-3">
                <h2 className="text-sm font-bold text-[var(--ink)]">Verified Testing</h2>
                <ul className="space-y-2">
                  {project.verifiedCapabilities.map((v, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]">
                      <Check className="w-3.5 h-3.5 text-[var(--success)] mt-0.5 shrink-0" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="clean-card rounded-xl p-5 space-y-3">
              <h2 className="text-sm font-bold text-[var(--ink)]">Questions or Demo?</h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                Interested in architecture details or collaboration?
              </p>
              <Link
                href="/contact"
                className="btn-secondary block text-center px-4 py-2 rounded-lg text-xs font-semibold"
              >
                Get in Touch →
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {activeScreenshot && (
        <Lightbox screenshot={activeScreenshot} onClose={() => setActiveScreenshot(null)} />
      )}
    </div>
  );
}
