"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, FolderGit2, ZoomIn } from "lucide-react";
import { projects } from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { ProjectScreenshot } from "@/types";

export function HeroScreenshotCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [paused]);

  const currentProject = projects[activeIndex] || projects[0];
  const currentScreenshot = currentProject.screenshots[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="clean-card rounded-xl overflow-hidden"
    >
      {/* Top Window Bar */}
      <div className="px-4 py-2.5 border-b border-white/10 bg-white/[0.03] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-white truncate">{currentProject.title}</span>
          <span className="text-slate-400 truncate hidden sm:inline">
            — {currentScreenshot?.category || currentProject.category}
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
          0{activeIndex + 1} / 0{projects.length}
        </span>
      </div>

      {/* Real Screenshot Frame */}
      {currentScreenshot && (
        <div
          onClick={() => setLightboxShot(currentScreenshot)}
          className="relative aspect-video bg-[#050814] cursor-pointer group overflow-hidden"
        >
          <Image
            key={currentScreenshot.url}
            src={currentScreenshot.url}
            alt={currentScreenshot.caption}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] animate-tab-enter"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030612]/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-white truncate drop-shadow">
              {currentScreenshot.caption}
            </span>
            <span className="px-2.5 py-1 rounded bg-black/70 border border-white/15 text-[11px] text-slate-200 inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <ZoomIn className="w-3 h-3 text-sky-400" />
              <span>Expand</span>
            </span>
          </div>
        </div>
      )}

      {/* Tool Selector Strip */}
      <div className="p-3 bg-white/[0.02] border-t border-white/10 space-y-2.5">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
          {projects.map((p, idx) => (
            <button
              key={p.slug}
              onClick={() => setActiveIndex(idx)}
              className={`px-2 py-1.5 rounded text-[11px] font-medium truncate border transition-colors ${
                activeIndex === idx
                  ? "bg-sky-400 text-[#030612] border-sky-400 font-semibold"
                  : "bg-white/[0.03] text-slate-300 border-white/10 hover:text-white hover:border-white/25"
              }`}
            >
              {p.title.split(" /")[0]}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs pt-0.5 px-0.5">
          <Link
            href={`/projects/${currentProject.slug}`}
            className="text-sky-400 hover:text-sky-300 font-semibold inline-flex items-center gap-1"
          >
            <span>View {currentProject.screenshots.length} Screenshots &amp; Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {currentProject.githubUrl && (
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white inline-flex items-center gap-1 font-medium"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>
          )}
        </div>
      </div>

      {lightboxShot && (
        <Lightbox screenshot={lightboxShot} onClose={() => setLightboxShot(null)} />
      )}
    </div>
  );
}
