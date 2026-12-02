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
  "intelcore-osint": "IntelCore",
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
      className="clean-card rounded-xl overflow-hidden shadow-2xl border border-white/[0.11] bg-[#060a16]/85 backdrop-blur-xl"
    >
      {/* Minimal Window Bar */}
      <div className="px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.02] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-xs text-white truncate">
            {currentProject.title}
          </span>
          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline truncate">
            / {currentScreenshot?.category || currentProject.category}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous project"
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] text-slate-300 tabular-nums px-1">
            0{activeIndex + 1}/0{projects.length}
          </span>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next project"
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Tab Selector Strip */}
      <div className="px-4 border-b border-white/[0.06] bg-black/25 flex items-center gap-1 overflow-x-auto no-scrollbar">
        {projects.map((p, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              type="button"
              key={p.slug}
              onClick={() => setActiveIndex(idx)}
              className={`relative px-2.5 py-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>{SHORT_NAMES[p.slug] || p.title}</span>
              {isActive && (
                <span className="absolute bottom-0 inset-x-1.5 h-[1.5px] bg-white rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Crisp App Capture Frame (Crossfade Stack) */}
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
          className="relative aspect-[16/10] bg-[#040712] cursor-pointer group overflow-hidden"
        >
          {projects.map((proj, idx) => {
            const shot = proj.screenshots[0];
            if (!shot) return null;
            const isActive = idx === activeIndex;
            return (
              <Image
                key={shot.url}
                src={shot.url}
                alt={shot.caption}
                fill
                priority={idx === 0}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={`object-cover transition-all duration-500 group-hover:scale-[1.015] ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              />
            );
          })}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-[#040712]/90 via-[#040712]/25 to-transparent" />
          <div className="absolute bottom-3 left-3.5 right-3.5 z-30 flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-200 font-medium truncate bg-[#040712]/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-md">
              {currentScreenshot.caption}
            </span>
            <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#040712]/85 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white inline-flex items-center gap-1 opacity-85 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-3 h-3 text-slate-300" />
              <span className="hidden sm:inline">Expand</span>
            </span>
          </div>
        </div>
      )}

      {/* Stage Footer */}
      <div className="px-4 py-3 bg-white/[0.015] border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
          {currentProject.generalSummary}
        </p>

        <div className="flex items-center gap-3 shrink-0 text-xs font-medium">
          <Link
            href={`/projects/${currentProject.slug}`}
            className="text-white hover:text-sky-300 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
          >
            <span>Case Study</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {currentProject.githubUrl && (
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary px-2.5 py-1 rounded-md inline-flex items-center gap-1 whitespace-nowrap"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-slate-300" />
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
