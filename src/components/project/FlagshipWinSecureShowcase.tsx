"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ZoomIn, Check, FolderGit2 } from "lucide-react";
import { projects } from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { ProjectScreenshot } from "@/types";

export function FlagshipWinSecureShowcase() {
  const winsecure = projects.find((p) => p.slug === "winsecure") || projects[0];
  const heuresis = projects.find((p) => p.slug === "heuresis") || projects[1];
  const showcaseList = [winsecure, heuresis];

  const [activeSlug, setActiveSlug] = useState<string>("winsecure");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxScreenshot, setLightboxScreenshot] = useState<ProjectScreenshot | null>(null);

  const activeProject = showcaseList.find((p) => p.slug === activeSlug) || winsecure;
  const activeScreenshot =
    activeProject.screenshots[selectedIndex] || activeProject.screenshots[0];

  const switchProject = (slug: string) => {
    setActiveSlug(slug);
    setSelectedIndex(0);
  };

  return (
    <div className="clean-card rounded-2xl overflow-hidden">
      {/* Top Switcher Bar */}
      <div className="border-b border-white/[0.08] px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
        <div className="text-xs font-semibold text-sky-400">
          Interactive Screenshot Gallery
        </div>
        <div className="flex items-center gap-2">
          {showcaseList.map((proj) => {
            const selected = activeSlug === proj.slug;
            return (
              <button
                key={proj.slug}
                onClick={() => switchProject(proj.slug)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  selected
                    ? "bg-sky-400 text-[#030612] border-sky-400"
                    : "bg-white/[0.04] text-slate-300 border-white/10 hover:text-white"
                }`}
              >
                {proj.title} ({proj.screenshots.length} Captures)
              </button>
            );
          })}
        </div>
      </div>

      <div key={activeProject.slug} className="grid grid-cols-1 lg:grid-cols-12 animate-tab-enter">
        {/* Left: Interactive Capture Viewer */}
        <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/[0.08] space-y-5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>
              {activeProject.title} · {activeProject.version}
            </span>
            <span className="font-mono tabular-nums">
              {selectedIndex + 1} / {activeProject.screenshots.length}
            </span>
          </div>

          <div
            onClick={() => setLightboxScreenshot(activeScreenshot)}
            className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-[#050814] cursor-pointer group"
          >
            <Image
              key={activeScreenshot.url}
              src={activeScreenshot.url}
              alt={activeScreenshot.caption}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02] animate-tab-enter"
            />
            <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="px-3.5 py-2 rounded-lg bg-[#0b1120]/90 border border-white/20 text-xs font-semibold text-white shadow-lg flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5 text-sky-400" />
                <span>View Full Resolution</span>
              </span>
            </div>
          </div>

          <div key={`caption-${activeProject.slug}-${selectedIndex}`} className="space-y-1 animate-tab-enter">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">
                {activeScreenshot.caption}
              </span>
              {activeScreenshot.category && (
                <span className="badge-neutral shrink-0">{activeScreenshot.category}</span>
              )}
            </div>
            {activeScreenshot.description && (
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeScreenshot.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-5 gap-2.5 pt-1">
            {activeProject.screenshots.map((s, idx) => (
              <button
                key={s.url}
                onClick={() => setSelectedIndex(idx)}
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  selectedIndex === idx
                    ? "border-sky-400 opacity-100 scale-[1.02]"
                    : "border-white/10 opacity-50 hover:opacity-90"
                }`}
              >
                <Image
                  src={s.url}
                  alt={s.caption}
                  fill
                  sizes="15vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Plain Summary + Architecture Breakdown */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white/[0.02]">
          <div className="space-y-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-accent">{activeProject.category}</span>
                <span className="badge-neutral">{activeProject.status}</span>
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                {activeProject.title}
              </h3>
              <p className="text-sm font-medium text-slate-100 leading-relaxed">
                {activeProject.generalSummary}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>
            </div>

            {activeProject.metrics && (
              <div className="grid grid-cols-2 gap-3">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <div className="text-[11px] font-medium text-slate-400">{m.label}</div>
                    <div className="text-sm font-bold text-white mt-0.5 tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <ul className="space-y-2 text-xs text-slate-300">
              {activeProject.keyFeatures.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-sky-400 mt-0.5 shrink-0" />
                  <span className="line-clamp-2">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
            <Link
              href={`/projects/${activeProject.slug}`}
              className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Read Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            )}
            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-slate-300 hover:text-sky-400 inline-flex items-center gap-1 ml-auto"
              >
                <span>Live Docs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {lightboxScreenshot && (
        <Lightbox screenshot={lightboxScreenshot} onClose={() => setLightboxScreenshot(null)} />
      )}
    </div>
  );
}
