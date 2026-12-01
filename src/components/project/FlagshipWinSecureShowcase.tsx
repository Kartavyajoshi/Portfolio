"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ZoomIn, Check, FolderGit2 } from "lucide-react";
import { projects } from "@/data/projects";
import { Lightbox } from "@/components/ui/Lightbox";
import { ProjectScreenshot } from "@/types";
import { AnimatedCounter } from "@/components/ui/MotionPrimitives";

export function FlagshipWinSecureShowcase() {
  const winsecure = projects.find((p) => p.slug === "winsecure") || projects[0];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxScreenshot, setLightboxScreenshot] = useState<ProjectScreenshot | null>(null);

  const activeScreenshot = winsecure.screenshots[selectedIndex] || winsecure.screenshots[0];

  return (
    <div className="clean-card rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive 5-Screenshot Viewer */}
        <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[var(--border)] space-y-5">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
            <span>Featured Platform · WinSecure {winsecure.version}</span>
            <span className="font-mono tabular-nums">
              {selectedIndex + 1} / {winsecure.screenshots.length}
            </span>
          </div>

          <div
            onClick={() => setLightboxScreenshot(activeScreenshot)}
            className="relative aspect-video rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-subtle)] cursor-pointer group"
          >
            <Image
              key={activeScreenshot.url}
              src={activeScreenshot.url}
              alt={activeScreenshot.caption}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02] animate-tab-enter"
            />
            <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="px-3.5 py-2 rounded-lg bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] shadow-lg flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>View Full Resolution</span>
              </span>
            </div>
          </div>

          <div key={`caption-${selectedIndex}`} className="space-y-1 animate-tab-enter">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[var(--ink)]">
                {activeScreenshot.caption}
              </span>
              {activeScreenshot.category && (
                <span className="badge-neutral shrink-0">{activeScreenshot.category}</span>
              )}
            </div>
            {activeScreenshot.description && (
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {activeScreenshot.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-5 gap-2.5 pt-1">
            {winsecure.screenshots.map((s, idx) => (
              <button
                key={s.url}
                onClick={() => setSelectedIndex(idx)}
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  selectedIndex === idx
                    ? "border-[var(--accent)] opacity-100 scale-[1.02]"
                    : "border-[var(--border)] opacity-55 hover:opacity-90"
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

        {/* Right: Plain English Summary + Engineering Breakdown */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[var(--surface-subtle)]/35">
          <div className="space-y-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-accent">100% Offline</span>
                <span className="badge-neutral">Read-Only Auditor</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--ink)] tracking-tight">
                WinSecure
              </h3>
              <p className="text-sm font-medium text-[var(--ink)] leading-relaxed">
                {winsecure.generalSummary}
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                {winsecure.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <div className="text-[11px] font-medium text-[var(--ink-muted)]">Subsystems Audited</div>
                <div className="text-lg font-bold text-[var(--accent)] mt-0.5">
                  <AnimatedCounter target={36} suffix=" Core" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <div className="text-[11px] font-medium text-[var(--ink-muted)]">Defensive Checks</div>
                <div className="text-lg font-bold text-[var(--ink)] mt-0.5">
                  <AnimatedCounter target={62} suffix="+" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <div className="text-[11px] font-medium text-[var(--ink-muted)]">Automated Tests</div>
                <div className="text-lg font-bold text-[var(--success)] mt-0.5">
                  <AnimatedCounter target={108} suffix=" Passing" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <div className="text-[11px] font-medium text-[var(--ink-muted)]">Network Telemetry</div>
                <div className="text-lg font-bold text-[var(--ink)] mt-0.5">Zero Calls</div>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
              {[
                "Evaluates LSA protection, Credential Guard, BitLocker, VBS/HVCI",
                "Models Bayesian attack paths and host Blast Radius scores",
                "Generates syntax-validated PowerShell fix and rollback scripts",
                "Exports findings to Splunk, Elastic, Sentinel, and SARIF",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent)] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--border)]">
            <Link
              href="/projects/winsecure"
              className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>Read Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {winsecure.githubUrl && (
              <a
                href={winsecure.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              </a>
            )}
            {winsecure.liveUrl && (
              <a
                href={winsecure.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] inline-flex items-center gap-1 ml-auto"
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
