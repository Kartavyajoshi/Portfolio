"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2, ZoomIn } from "lucide-react";
import { projects } from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { ProjectScreenshot } from "@/types";

const SHORT_NAMES: Record<string, string> = {
  winsecure: "WinSecure",
  heuresis: "Heuresis",
  "intelcore-osint": "IntelCore OSINT",
  malwarescope: "MalwareScope",
  "log-analyser": "Log Analyser",
  "secura-vault": "Secura-Vault",
};

export function HeroScreenshotCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  useEffect(() => {
    if (paused || lightboxShot) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 5200);

    return () => clearInterval(timer);
  }, [paused, lightboxShot]);

  const currentProject = projects[activeIndex] || projects[0];
  const currentScreenshot = currentProject.screenshots[0];

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % projects.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="clean-card rounded-2xl overflow-hidden shadow-2xl border border-white/[0.11] bg-[#060b18]/80 backdrop-blur-xl"
    >
      {/* Top Window Chrome */}
      <div className="px-4 sm:px-6 py-3 border-b border-white/[0.08] bg-white/[0.025] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-semibold text-sm text-white truncate">
              {currentProject.title}
            </span>
            <span className="badge-accent text-[11px] hidden sm:inline-flex">
              {currentProject.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono text-slate-400 hidden md:inline">
            {currentScreenshot?.category || "Application UI"}
          </span>
          <div className="h-3.5 w-px bg-white/10 hidden md:block" />
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous project"
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs text-slate-300 tabular-nums px-1">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next project"
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Tool Selector Strip */}
      <div className="px-4 sm:px-6 border-b border-white/[0.06] bg-black/20 flex items-center gap-1 overflow-x-auto no-scrollbar">
        {projects.map((p, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              type="button"
              key={p.slug}
              onClick={() => setActiveIndex(idx)}
              className={`relative px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                isActive ? "text-sky-300" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>{SHORT_NAMES[p.slug] || p.title}</span>
              {isActive && (
                <span className="absolute bottom-0 inset-x-2 h-[2px] rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.65)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Wide Real Screenshot Stage */}
      {currentScreenshot && (
        <div
          onClick={() => setLightboxShot(currentScreenshot)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightboxShot(currentScreenshot);
            }
          }}
          aria-label={`Expand screenshot: ${currentScreenshot.caption}`}
          className="relative aspect-[16/9] bg-[#040712] cursor-pointer group overflow-hidden"
        >
          <Image
            key={currentScreenshot.url}
            src={currentScreenshot.url}
            alt={currentScreenshot.caption}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.015] animate-tab-enter"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050916]/90 via-[#050916]/30 to-transparent" />
          <div className="absolute bottom-3.5 left-4 sm:left-6 right-4 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-200/95 font-medium truncate bg-[#050916]/75 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg">
              {currentScreenshot.caption}
            </span>
            <span className="shrink-0 px-3 py-1.5 rounded-lg bg-[#050916]/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 opacity-85 group-hover:opacity-100 group-hover:border-sky-400/50 transition-all">
              <ZoomIn className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Expand</span>
            </span>
          </div>
        </div>
      )}

      {/* Stage Footer: Plain-English Description + Direct Actions */}
      <div className="px-4 sm:px-6 py-4 bg-white/[0.02] border-t border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          {currentProject.generalSummary}
        </p>

        <div className="flex flex-wrap items-center gap-4 shrink-0 text-xs font-semibold">
          <Link
            href={`/projects/${currentProject.slug}`}
            className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Case Study ({currentProject.screenshots.length} Screens)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {currentProject.githubUrl && (
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5"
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
