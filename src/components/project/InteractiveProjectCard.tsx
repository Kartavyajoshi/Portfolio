"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2, ZoomIn } from "lucide-react";
import { Project, ProjectScreenshot } from "@/types";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";
import { Lightbox } from "@/components/ui/Lightbox";

interface InteractiveProjectCardProps {
  project: Project;
  index: number;
}

export function InteractiveProjectCard({ project, index }: InteractiveProjectCardProps) {
  const [shotIdx, setShotIdx] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  const shots = project.screenshots;
  const currentShot = shots[shotIdx] || shots[0];
  const padNum = String(index + 1).padStart(2, "0");

  const prevShot = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEngaged(true);
    setShotIdx((prev) => (prev - 1 + shots.length) % shots.length);
  };

  const nextShot = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEngaged(true);
    setShotIdx((prev) => (prev + 1) % shots.length);
  };

  return (
    <>
      <div
        onMouseEnter={() => setEngaged(true)}
        onFocus={() => setEngaged(true)}
        className="h-full"
      >
        <SpotlightCard className="rounded-xl clean-card-lift h-full group">
          <div>
            {/* Architectural Top Frame Index */}
            <div className="px-5 py-2.5 border-b border-white/[0.07] bg-white/[0.015] flex items-center justify-between gap-3 text-[11px] font-mono">
              <span className="text-slate-400">
                {padNum} / <span className="text-slate-200">{project.category.toUpperCase()}</span>
              </span>
              <span className="text-slate-400 tabular-nums">
                {project.status} · {project.date}
              </span>
            </div>

            {/* Interactive Multi-Screen Crossfade Preview (Zero Black Flash) */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#040712] border-b border-white/[0.08]">
              <Link href={`/projects/${project.slug}`} className="block relative w-full h-full">
                {shots.map((shot, sIdx) => {
                  const shouldMount = sIdx === 0 || engaged || sIdx === shotIdx;
                  if (!shouldMount) return null;
                  const isActive = sIdx === shotIdx;
                  return (
                    <Image
                      key={shot.url}
                      src={shot.url}
                      alt={shot.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover group-hover:scale-[1.02] transition-all duration-500 ${
                        isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    />
                  );
                })}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-[#040712]/90 via-[#040712]/30 to-transparent" />
              </Link>

              {/* Top-right Zoom Trigger */}
              {currentShot && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setLightboxShot(currentShot);
                  }}
                  aria-label={`Expand screenshot: ${currentShot.caption}`}
                  className="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-md bg-[#040712]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-slate-200 hover:text-white hover:border-white/35 inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="w-3 h-3" />
                  <span>Inspect</span>
                </button>
              )}

              {/* Bottom Multi-Screen Switcher Overlay */}
              <div className="absolute bottom-2.5 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
                <span className="text-[11px] text-slate-200 bg-[#040712]/75 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-md truncate max-w-[68%]">
                  {currentShot?.caption}
                </span>

                {shots.length > 1 && (
                  <div className="pointer-events-auto flex items-center gap-1 bg-[#040712]/85 backdrop-blur-md border border-white/15 rounded-md p-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={prevShot}
                      aria-label="Previous screenshot"
                      className="p-1 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      <ChevronLeft className="w-3 h-3" />
                    </button>
                    <span className="font-mono text-[10px] text-slate-300 tabular-nums px-1">
                      {shotIdx + 1}/{shots.length}
                    </span>
                    <button
                      type="button"
                      onClick={nextShot}
                      aria-label="Next screenshot"
                      className="p-1 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Editorial Content */}
            <div className="p-5 sm:p-6 space-y-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-sky-300 transition-colors inline-flex items-center gap-1.5">
                    <span>{project.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </h3>
                </Link>
                <span className="font-mono text-[11px] text-slate-400 shrink-0">
                  {project.version}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {project.generalSummary}
              </p>

              {/* Verified Compact Metrics + Core Tech */}
              <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-mono">
                {(project.metrics || []).slice(0, 2).map((m) => (
                  <span
                    key={m.label}
                    className="px-2 py-0.5 rounded border border-white/10 bg-white/[0.03] text-slate-300"
                  >
                    {m.value}
                  </span>
                ))}
                <span className="text-slate-400 truncate">
                  {project.technologies.core.slice(0, 3).join(" · ")}
                </span>
              </div>
            </div>
          </div>

          {/* Hairline Card Footer */}
          <div className="px-5 sm:px-6 py-3.5 border-t border-white/[0.07] bg-white/[0.01] flex items-center justify-between gap-3 text-xs font-medium">
            <Link
              href={`/projects/${project.slug}`}
              className="text-white hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Architecture &amp; Screenshots</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </SpotlightCard>
      </div>

      {lightboxShot && (
        <Lightbox screenshot={lightboxShot} onClose={() => setLightboxShot(null)} />
      )}
    </>
  );
}
