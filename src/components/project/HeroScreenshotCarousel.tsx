"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2, Maximize2 } from "lucide-react";
import { projects } from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { SpotlightCard } from "@/components/ui/MotionPrimitives";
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
      className="max-w-[800px] mx-auto space-y-2.5"
    >
      {/* Centered Precision Dock Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/[0.09] bg-[#070a12]/80 backdrop-blur-xl overflow-x-auto max-w-full no-scrollbar">
          {projects.map((p, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                type="button"
                key={p.slug}
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  active
                    ? "bg-white/[0.12] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                }`}
              >
                {SHORT_NAMES[p.slug] || p.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Linear Top Horizon Illumination + Minimalist Dark App Frame */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 w-[84%] h-24 rounded-full blur-2xl opacity-80"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(226, 232, 240, 0.24) 0%, rgba(56, 189, 248, 0.18) 45%, transparent 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-sky-200/55 to-transparent z-20"
        />

        <SpotlightCard className="rounded-xl shadow-[0_32px_90px_-18px_rgba(0,0,0,0.9)]">
          {/* Clean Window Chrome */}
          <div className="px-4 h-9 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
              </div>
              <div className="h-3.5 w-px bg-white/[0.08] shrink-0" />
              <span className="text-xs font-medium text-white truncate">
                {currentProject.title}
              </span>
              <span className="font-mono text-[11px] text-slate-400 hidden sm:inline truncate">
                {currentProject.version}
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
              <span className="font-mono text-[11px] text-slate-400 tabular-nums px-0.5">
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
              {currentScreenshot && (
                <>
                  <div className="h-3.5 w-px bg-white/[0.08] mx-1" />
                  <button
                    type="button"
                    onClick={() => setLightboxShot(currentScreenshot)}
                    aria-label={`Expand ${currentProject.title} capture`}
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Unobstructed 16:9 UI Capture */}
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
              className="relative aspect-[16/9] bg-[#04060d] cursor-pointer overflow-hidden"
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
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className={`object-cover transition-opacity duration-500 ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  />
                );
              })}
            </div>
          )}

          {/* Plain-English Summary Bar Underneath */}
          <div className="px-4 sm:px-5 py-3 border-t border-white/[0.07] bg-white/[0.015] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed line-clamp-2">
              {currentProject.generalSummary}
            </p>

            <div className="flex items-center gap-3 shrink-0 text-xs font-medium">
              <Link
                href={`/projects/${currentProject.slug}`}
                className="text-white hover:text-sky-300 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>Specs &amp; {currentProject.screenshots.length} Screens</span>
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
        </SpotlightCard>
      </div>

      {lightboxShot && (
        <Lightbox screenshot={lightboxShot} onClose={() => setLightboxShot(null)} />
      )}
    </div>
  );
}
