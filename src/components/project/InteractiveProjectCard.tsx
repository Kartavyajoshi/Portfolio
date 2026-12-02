"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2, Maximize2 } from "lucide-react";
import { Project, ProjectScreenshot } from "@/types";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";
import { Lightbox } from "@/components/ui/Lightbox";

interface InteractiveProjectCardProps {
  project: Project;
  index: number;
}

export function InteractiveProjectCard({ project }: InteractiveProjectCardProps) {
  const [shotIdx, setShotIdx] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  const shots = project.screenshots;
  const currentShot = shots[shotIdx] || shots[0];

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
            {/* Minimalist Dark OS Window Bar (No text clutter over image) */}
            <div className="px-4 h-9 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                  <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                  <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-white/30 transition-colors" />
                </div>
                <span className="font-mono text-[11px] text-slate-400 truncate">
                  {project.title} — {project.category}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {shots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevShot}
                      aria-label="Previous screenshot"
                      className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-[10px] text-slate-400 tabular-nums px-0.5">
                      {shotIdx + 1}/{shots.length}
                    </span>
                    <button
                      type="button"
                      onClick={nextShot}
                      aria-label="Next screenshot"
                      className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                {currentShot && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setLightboxShot(currentShot);
                    }}
                    aria-label={`Expand screenshot: ${currentShot.caption}`}
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors ml-0.5"
                  >
                    <Maximize2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Unobstructed App Screenshot */}
            <Link
              href={`/projects/${project.slug}`}
              className="block relative aspect-[16/10] overflow-hidden bg-[#04060d] border-b border-white/[0.07]"
            >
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
            </Link>

            {/* Clean Content & Plain-English Summary Underneath */}
            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-sky-300 transition-colors inline-flex items-center gap-1.5">
                    <span>{project.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </h3>
                </Link>
                <span className="font-mono text-[11px] text-slate-400 shrink-0">
                  {project.version} · {project.date}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {project.generalSummary}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-mono">
                {(project.metrics || []).slice(0, 2).map((m) => (
                  <span
                    key={m.label}
                    className="px-2 py-0.5 rounded border border-white/10 bg-white/[0.025] text-slate-300"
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

          {/* Clean Hairline Footer */}
          <div className="px-5 sm:px-6 py-3.5 border-t border-white/[0.07] bg-white/[0.01] flex items-center justify-between gap-3 text-xs font-medium">
            <Link
              href={`/projects/${project.slug}`}
              className="text-white hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Architecture &amp; Details</span>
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
                <span>GitHub Repo</span>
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
