"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FolderGit2, Search, ExternalLink, ArrowRight, Compass, Shield, Image as ImageIcon } from "lucide-react";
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
    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-10">
      
      {/* ── 1. MISSION ARCHIVES HEADER ── */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-purple-400 twinkle"></span>
          <span>MISSION ARCHIVES // {projects.length} REPOSITORIES INDEXED</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          Missions & Security Tooling
        </h1>
        <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
          Original security tools developed from scratch. Covering Windows configuration auditing, automated exploitation harnesses, PE binary inspection, passive intelligence gathering, and cryptographic lockers.
        </p>
      </div>

      {/* ── 2. SEARCH & FILTER CONTROLS ── */}
      <div className="viewport rounded-2xl p-5 space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-purple-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search missions by name, technology, or capability..."
            className="w-full bg-white/5 border border-purple-500/20 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors font-sans"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                  active
                    ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(167,139,250,0.5)] font-semibold"
                    : "bg-white/5 text-slate-400 hover:text-white border border-white/10 hover:border-purple-500/30"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 3. PROJECTS GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((p) => (
          <div
            key={p.slug}
            className="viewport hud-corners rounded-2xl p-6 sm:p-7 flex flex-col justify-between group hover:border-purple-400/50 transition-all duration-300"
          >
            <div className="space-y-4">
              {/* Category & Status */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="space-tag">{p.category}</span>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-800/40 px-2.5 py-0.5 rounded-full">
                  {p.status}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <Link href={`/projects/${p.slug}`}>
                  <h2 className="text-2xl font-bold text-white group-hover:text-purple-200 transition-colors flex items-center gap-2 font-sans">
                    <span>{p.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-purple-400" />
                  </h2>
                </Link>
                <p className="text-xs text-purple-300 font-mono mt-1">{p.tagline}</p>
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm leading-relaxed">
                {p.description}
              </p>

              {/* Visual captures badge if available */}
              {p.screenshots && p.screenshots.length > 0 && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-300/90 bg-cyan-950/30 border border-cyan-500/20 px-3 py-1.5 rounded-lg w-fit">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{p.screenshots.length} GUI Intelligence Captures Included</span>
                </div>
              )}

              {/* Key Features bullet points */}
              <div className="space-y-1.5 pt-1">
                {p.keyFeatures.slice(0, 3).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className="w-1 h-1 rounded-full bg-purple-400 mt-1.5 shrink-0"></span>
                    <span className="line-clamp-1">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Core Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {p.technologies.core.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-purple-500/10">
              <Link
                href={`/projects/${p.slug}`}
                className="btn-glow px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-1.5"
              >
                <span>Mission Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass px-3.5 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1.5"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Repository</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="viewport rounded-2xl p-12 text-center space-y-3">
          <p className="text-white text-base font-semibold">No missions match the current filters</p>
          <p className="text-xs text-slate-400">Try adjusting your search query or selecting &quot;All&quot; categories.</p>
          <button
            onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
            className="btn-glass px-4 py-2 rounded-xl text-xs font-mono text-purple-300 mt-2"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
}
