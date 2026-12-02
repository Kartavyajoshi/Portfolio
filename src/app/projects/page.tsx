"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCategory } from "@/types";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { InteractiveProjectCard } from "@/components/project/InteractiveProjectCard";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Security Engineering",
  "Offensive Security",
  "OSINT & Recon",
  "Malware Analysis",
  "Security Automation",
  "Cryptography",
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.generalSummary.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q)) ||
        project.technologies.core.some((t) => t.toLowerCase().includes(q)) ||
        project.technologies.security.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-10">
      <Reveal>
        <header className="space-y-4 border-b border-white/[0.08] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
            <span>Projects Archive · {projects.length} Tools</span>
          </div>
          <h1 className="linear-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Security Projects &amp; GitHub Repositories
          </h1>
          <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
            Consistent visual overviews, plain-English descriptions explaining what each tool solves, architecture notes, and direct GitHub source links.
          </p>
        </header>
      </Reveal>

      {/* Filter & Search Bar */}
      <Reveal delay={60}>
        <SpotlightCard className="rounded-2xl p-5">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by name, what they do, or technology..."
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
              <span className="font-mono text-xs text-slate-400 shrink-0 tabular-nums">
                {filteredProjects.length} / {projects.length} tools
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                      active
                        ? "bg-white border-white text-[#030612] font-semibold shadow-sm"
                        : "bg-white/[0.03] border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      {/* Consistent Multi-Screen Image Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((p, idx) => (
          <Reveal key={p.slug} delay={(idx % 2) * 70}>
            <InteractiveProjectCard project={p} index={idx} />
          </Reveal>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <SpotlightCard className="rounded-2xl p-12 text-center">
          <div className="space-y-3">
            <p className="text-white text-base font-semibold">No projects match these filters</p>
            <p className="text-xs text-slate-400">
              Try clearing your search input or selecting &ldquo;All&rdquo;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold mt-2"
            >
              Reset Filters
            </button>
          </div>
        </SpotlightCard>
      )}
    </div>
  );
}
