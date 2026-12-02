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

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % projects.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="clean-card rounded-xl overflow-hidden shadow-2xl"
    >
      {/* Clean Window Header */}
      <div className="px-4 py-2.5 border-b border-white/10 bg-white/[0.03] flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-white truncate">{currentProject.title}</span>
          <span className="text-slate-400 truncate hidden sm:inline">
            · {currentScreenshot?.category || currentProject.category}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={prevSlide}
            aria-label="Previous project"
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] text-slate-400 tabular-nums px-1">
            0{activeIndex + 1}/0{projects.length}
          </span>
          <button
            onClick={nextSlide}
            aria-label="Next project"
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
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
          <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-lg bg-[#0b1120]/90 border border-white/20 text-xs font-medium text-white inline-flex items-center gap-1.5 shadow-lg">
              <ZoomIn className="w-3.5 h-3.5 text-sky-400" />
              <span>Expand Capture</span>
            </span>
          </div>
        </div>
      )}

      {/* Clean Caption + Non-Truncated Pill Switcher */}
      <div className="p-4 bg-white/[0.02] border-t border-white/10 space-y-3">
        {currentScreenshot && (
          <div className="text-xs text-slate-200 font-medium truncate">
            {currentScreenshot.caption}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {projects.map((p, idx) => (
            <button
              key={p.slug}
              onClick={() => setActiveIndex(idx)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                activeIndex === idx
                  ? "bg-sky-400 text-[#030612] border-sky-400 font-semibold"
                  : "bg-white/[0.03] text-slate-300 border-white/10 hover:text-white hover:border-white/25"
              }`}
            >
              {SHORT_NAMES[p.slug] || p.title}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs pt-1 border-t border-white/[0.06]">
          <Link
            href={`/projects/${currentProject.slug}`}
            className="text-sky-400 hover:text-sky-300 font-semibold inline-flex items-center gap-1"
          >
            <span>View {currentProject.screenshots.length} Screenshots &amp; Specs</span>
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
