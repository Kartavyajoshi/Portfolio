"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { 
  FolderGit2, 
  Search, 
  ArrowRight, 
  ExternalLink, 
  Terminal
} from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCategory } from "@/types";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Security Engineering",
  "Offensive Security",
  "OSINT & Recon",
  "Malware Analysis",
  "Security Automation",
  "Cryptography"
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
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q)) ||
        project.technologies.core.some((t) => t.toLowerCase().includes(q)) ||
        project.technologies.security.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs font-mono text-emerald-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>GITHUB REPOSITORIES & SECURITY TOOLS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100 font-sans">
          Security Platforms & Tools
        </h1>
        <p className="text-base text-neutral-400 font-sans leading-relaxed">
          Custom-built offensive security tools, Windows configuration assessment platforms, 
          malware static analyzers, and passive OSINT reconnaissance frameworks.
        </p>
      </div>

      {/* Filter and Search Controls */}
      <div className="space-y-4 pt-2 border-t border-[#1a2334]">
        {/* Search Input */}
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by tool name, tag, or technology..."
            className="w-full bg-[#0b101c] border border-[#1e2a40] focus:border-emerald-500/50 rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-neutral-100 placeholder-neutral-500 focus:outline-none"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-neutral-500 text-[11px] mr-1 hidden sm:inline">Category:</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                selectedCategory === cat
                  ? "bg-emerald-500 text-neutral-950 font-bold shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                  : "bg-[#0b101c] border border-[#1e2a40] text-neutral-400 hover:text-neutral-200 hover:bg-[#111828]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-xl">
          <p>No projects match your filter criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-3 text-emerald-400 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="bg-[#0c111e] border border-[#1e2a40] hover:border-[#2d3e5e] rounded-xl overflow-hidden flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Visual Screenshot Header if available */}
                {project.screenshots.length > 0 && (
                  <div className="relative h-56 w-full bg-[#070b13] border-b border-[#1a2538] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.screenshots[0].url}
                      alt={project.screenshots[0].caption}
                      className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-102 transition-all duration-300"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-black/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/80 backdrop-blur-md text-neutral-300 border border-neutral-700">
                        {project.category}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-neutral-100 group-hover:text-emerald-400 transition-colors font-sans">
                          {project.title}
                        </h2>
                        {project.version && (
                          <span className="text-[11px] font-mono text-neutral-400">
                            {project.version}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-emerald-400/90 mt-1">
                        {project.tagline}
                      </p>
                    </div>
                    {project.screenshots.length === 0 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-400 border border-neutral-800 shrink-0">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>

                  {/* Metrics strip if available */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 py-2 border-y border-[#172236] font-mono text-xs">
                      {project.metrics.slice(0, 2).map((m) => (
                        <div key={m.label} className="bg-[#090d17] p-2 rounded border border-[#162033]">
                          <span className="text-emerald-400 font-semibold">{m.value}</span>
                          <div className="text-[10px] text-neutral-400">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Links */}
              <div className="p-6 pt-0 border-t border-[#182337] mt-4 flex items-center justify-between font-mono text-xs">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <span>Read Architecture Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-neutral-400 hover:text-white flex items-center gap-1"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
