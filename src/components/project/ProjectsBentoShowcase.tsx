"use client";

import React, { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCategory } from "@/types";
import { InteractiveProjectCard } from "@/components/project/InteractiveProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";

const FILTER_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Security Engineering",
  "Offensive Security",
  "OSINT & Recon",
  "Malware Analysis",
  "Security Automation",
  "Cryptography",
];

export function ProjectsBentoShowcase() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="space-y-6">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter security applications by category"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[#030612] border-white font-semibold shadow-[0_0_20px_-4px_rgba(255,255,255,0.3)]"
                      : "bg-white/[0.03] text-slate-300 border-white/[0.08] hover:bg-white/[0.08] hover:text-white hover:border-white/20"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
            {filteredProjects.length} / {projects.length} shown
          </span>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <InteractiveProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}
