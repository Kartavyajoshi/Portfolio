"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderGit2,
  Maximize2,
} from "lucide-react";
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

interface OrbitPlacement {
  radiusPct: number;
  angleDeg: number;
}

// 6 nodes distributed across 3 concentric rings (2 opposite per ring) at 60° intervals
const ORBIT_PLACEMENTS: OrbitPlacement[] = [
  { radiusPct: 27, angleDeg: -150 }, // 01 WinSecure (inner, upper-left)
  { radiusPct: 27, angleDeg: 30 },   // 02 Heuresis (inner, lower-right)
  { radiusPct: 36, angleDeg: -30 },  // 03 IntelCore (middle, upper-right)
  { radiusPct: 36, angleDeg: 150 },  // 04 MalwareScope (middle, lower-left)
  { radiusPct: 44, angleDeg: -90 },  // 05 Log Analyser (outer, top)
  { radiusPct: 44, angleDeg: 90 },   // 06 Secura-Vault (outer, bottom)
];

function polarToPercent(radiusPct: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((50 + radiusPct * Math.cos(rad)).toFixed(2)),
    y: Number((50 + radiusPct * Math.sin(rad)).toFixed(2)),
  };
}

const NODE_COORDS = ORBIT_PLACEMENTS.map((p) => polarToPercent(p.radiusPct, p.angleDeg));

export function OrbitalSystemHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [lockedByClick, setLockedByClick] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  useEffect(() => {
    if (hovered || lockedByClick || lightboxShot) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 5200);

    return () => clearInterval(timer);
  }, [hovered, lockedByClick, lightboxShot]);

  const currentProject = projects[activeIndex] || projects[0];
  const currentScreenshot = currentProject.screenshots[0];
  const currentShortName = SHORT_NAMES[currentProject.slug] || currentProject.title;
  const activeCoord = NODE_COORDS[activeIndex] || NODE_COORDS[0];

  const handleSelectNode = (idx: number) => {
    setActiveIndex(idx);
    setLockedByClick(true);
  };

  const prevSlide = () => {
    setLockedByClick(true);
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const nextSlide = () => {
    setLockedByClick(true);
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
    >
      {/* Left: Interactive Concentric Orbital Solar-System Navigator */}
      <div className="lg:col-span-5 flex flex-col items-center gap-4">
        <div className="relative aspect-square max-w-[370px] mx-auto w-full flex items-center justify-center select-none">
          {/* Ambient Core Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.11) 0%, rgba(12, 23, 51, 0.14) 48%, transparent 74%)",
            }}
          />

          {/* Faint Observatory Crosshair Axes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[94%] h-px bg-white/[0.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[94%] w-px bg-white/[0.05]"
          />

          {/* 3 Concentric Hairline / Dashed Orbital Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[54%] h-[54%] rounded-full border border-white/[0.12]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[72%] h-[72%] rounded-full border border-dashed border-white/[0.12] animate-orbit-reverse"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[88%] h-[88%] rounded-full border border-white/[0.12]"
          />

          {/* Subtle Rotating Observatory Radar Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[88%] h-[88%] rounded-full animate-orbit-slow opacity-55"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(125, 211, 252, 0.14) 0deg, rgba(56, 189, 248, 0.03) 34deg, transparent 68deg, transparent 360deg)",
            }}
          />

          {/* SVG Target Vector Lines (Baseline + Illuminated Active Vector) */}
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            {NODE_COORDS.map((coord, idx) => (
              <line
                key={`guide-${projects[idx]?.slug || idx}`}
                x1="50"
                y1="50"
                x2={coord.x}
                y2={coord.y}
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="0.25"
                strokeDasharray="1 1.4"
              />
            ))}
            <line
              x1="50"
              y1="50"
              x2={activeCoord.x}
              y2={activeCoord.y}
              stroke="rgba(56, 189, 248, 0.25)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <line
              x1="50"
              y1="50"
              x2={activeCoord.x}
              y2={activeCoord.y}
              stroke="rgba(125, 211, 252, 0.85)"
              strokeWidth="0.45"
              strokeLinecap="round"
            />
          </svg>

          {/* Central Celestial Core (KJ · SEC) */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 flex items-center justify-center"
          >
            <div className="absolute w-[74px] h-[74px] rounded-full border border-white/[0.09]" />
            <div className="w-[60px] h-[60px] rounded-full bg-[#040814]/95 border border-sky-200/25 shadow-[0_0_26px_rgba(56,189,248,0.18),inset_0_1px_0_rgba(255,255,255,0.14)] flex flex-col items-center justify-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white leading-none">
                KJ · SEC
              </span>
              <span className="font-mono text-[8px] tracking-[0.18em] text-sky-300/75 mt-1 leading-none">
                CORE
              </span>
            </div>
          </div>

          {/* 6 Interactive Orbiting Tool Nodes */}
          {projects.map((proj, idx) => {
            const coord = NODE_COORDS[idx] || { x: 50, y: 50 };
            const shortName = SHORT_NAMES[proj.slug] || proj.title;
            const isActive = idx === activeIndex;

            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => handleSelectNode(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                aria-label={`Lock telemetry on ${shortName} (${proj.category})`}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 ${
                  isActive ? "z-30" : "z-20"
                }`}
              >
                {/* Node Reticle + Core Dot */}
                <span
                  className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 h-6 border border-sky-300 bg-sky-400/10 shadow-[0_0_14px_rgba(56,189,248,0.5)]"
                      : "w-3.5 h-3.5 border border-white/25 bg-[#050914]/90 group-hover:border-sky-300/70 group-hover:scale-110"
                  }`}
                >
                  <span
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-2 h-2 bg-sky-300 shadow-[0_0_8px_#7dd3fc]"
                        : "w-1.5 h-1.5 bg-slate-300/80 group-hover:bg-sky-200"
                    }`}
                  />
                </span>

                {/* Crisp Node Label */}
                <span
                  className={`pointer-events-auto absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded font-mono text-[10px] leading-tight whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "border border-sky-300/45 bg-[#071124]/95 text-white font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.7)]"
                      : "border border-white/[0.08] bg-[#050812]/85 text-slate-300 group-hover:text-white group-hover:border-white/25"
                  }`}
                >
                  {shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Monospace Telemetry Badge Below Orbit */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.1] bg-[#060a14]/85 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#7dd3fc] shrink-0"
          />
          <span className="font-mono text-[10px] tracking-[0.11em] text-slate-200 uppercase truncate max-w-[330px]">
            LOCKED // {String(activeIndex + 1).padStart(2, "0")}{" "}
            {currentShortName.toUpperCase()} · {currentProject.category.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Right: SpotlightCard Live App Frame */}
      <div className="lg:col-span-7 relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-[82%] h-20 rounded-full blur-2xl opacity-75"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(226, 232, 240, 0.22) 0%, rgba(56, 189, 248, 0.16) 45%, transparent 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-sky-200/55 to-transparent z-20"
        />

        <SpotlightCard className="rounded-xl shadow-[0_32px_90px_-18px_rgba(0,0,0,0.92)]">
          {/* Clean Minimalist Dark App Frame Header */}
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

          {/* Unobstructed 16:9 Screenshot Crossfade Stack */}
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
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className={`object-cover transition-opacity duration-300 ${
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
