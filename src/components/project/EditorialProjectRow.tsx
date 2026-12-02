"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, FolderGit2, ZoomIn } from "lucide-react";
import { Project, ProjectScreenshot } from "@/types";
import { Lightbox } from "@/components/ui/Lightbox";

interface EditorialProjectRowProps {
  project: Project;
  index: number;
}

export function EditorialProjectRow({ project, index }: EditorialProjectRowProps) {
  const [shotIdx, setShotIdx] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  const shots = project.screenshots;
  const currentShot = shots[shotIdx] || shots[0];
  const padNum = String(index + 1).padStart(2, "0");
  const reverse = index % 2 === 1;

  return (
    <>
      <article
        onMouseEnter={() => setEngaged(true)}
        onFocus={() => setEngaged(true)}
        className="py-14 lg:py-20 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center group"
      >
        {/* Visual Showcase Frame */}
        <div className={`lg:col-span-7 space-y-3 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
          <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#040712] border border-white/[0.12] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9)] group-hover:border-white/25 transition-colors duration-300">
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
                    priority={index === 0 && sIdx === 0}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover transition-all duration-500 group-hover:scale-[1.015] ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  />
                );
              })}
            </Link>

            {currentShot && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setLightboxShot(currentShot);
                }}
                aria-label={`Inspect full capture: ${currentShot.caption}`}
                className="absolute top-3.5 right-3.5 z-20 px-3 py-1.5 rounded-lg bg-[#040712]/80 backdrop-blur-md border border-white/15 text-xs font-medium text-slate-200 hover:text-white hover:border-white/40 inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Inspect Screen</span>
              </button>
            )}
          </div>

          {/* Interactive Screenshot Tabs Outside Frame */}
          {shots.length > 1 ? (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {shots.map((shot, sIdx) => {
                const active = sIdx === shotIdx;
                return (
                  <button
                    type="button"
                    key={shot.url}
                    onClick={() => {
                      setEngaged(true);
                      setShotIdx(sIdx);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap border transition-colors ${
                      active
                        ? "bg-white/[0.1] border-white/30 text-white"
                        : "bg-transparent border-white/[0.06] text-slate-400 hover:text-slate-200 hover:border-white/15"
                    }`}
                  >
                    {String(sIdx + 1).padStart(2, "0")} · {shot.category || `Screen ${sIdx + 1}`}
                  </button>
                );
              })}
            </div>
          ) : (
            currentShot && (
              <div className="text-[11px] font-mono text-slate-400 truncate">
                {currentShot.caption}
              </div>
            )
          )}
        </div>

        {/* Open Editorial Copy */}
        <div className={`lg:col-span-5 space-y-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
          <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
            <span>
              {padNum} — {project.category.toUpperCase()}
            </span>
            <span>
              {project.status} · {project.date}
            </span>
          </div>

          <div className="space-y-1.5">
            <Link href={`/projects/${project.slug}`} className="inline-block">
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white group-hover:text-sky-200 transition-colors">
                {project.title}
              </h3>
            </Link>
            <div className="font-mono text-xs text-slate-400">{project.version}</div>
          </div>

          <p className="text-base text-slate-100 leading-relaxed font-normal">
            {project.generalSummary}
          </p>

          <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Open Hairline Metric Strip */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/[0.08]">
              {project.metrics.slice(0, 2).map((m) => (
                <div key={m.label}>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className="text-sm font-medium text-white mt-0.5">{m.value}</div>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href={`/projects/${project.slug}`}
              className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Architecture &amp; Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5"
              >
                <FolderGit2 className="w-3.5 h-3.5 text-slate-300" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            )}
          </div>

          <div className="font-mono text-[11px] text-slate-400">
            {project.technologies.core.slice(0, 4).join(" · ")}
          </div>
        </div>
      </article>

      {lightboxShot && (
        <Lightbox screenshot={lightboxShot} onClose={() => setLightboxShot(null)} />
      )}
    </>
  );
}
