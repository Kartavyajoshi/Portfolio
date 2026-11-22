"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FolderGit2, Search, ExternalLink, Terminal, Shield, ArrowRight } from "lucide-react";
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
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-6 font-mono text-xs">
      {/* Directory Header */}
      <div className="border border-neutral-800 bg-black p-4 space-y-2">
        <div className="text-neutral-500 text-[11px] flex items-center justify-between border-b border-neutral-900 pb-2">
          <span>DIR_VIEW: /usr/bin/security-tools</span>
          <span className="text-emerald-400">STATUS: VERIFIED_REPOSITORIES ({projects.length})</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          SECURITY TOOLS & REPOSITORIES
        </h1>
        <p className="text-neutral-400 text-xs max-w-3xl leading-relaxed">
          Original cybersecurity tools pushed to GitHub. Includes Windows hardening, 
          automated VAPT harnesses, PE binary reverse-engineering engines, and passive OSINT reconnaissance platforms.
        </p>
      </div>

      {/* Filter and Shell Query Bar */}
      <div className="border border-neutral-800 bg-neutral-950 p-3 space-y-3">
        {/* Search */}
        <div className="flex items-center gap-2 bg-black border border-neutral-800 px-3 py-1.5">
          <span className="text-emerald-400 font-bold shrink-0">grep -i</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="search by tool, cve, target, or technology..."
            className="w-full bg-transparent text-white focus:outline-none text-xs placeholder:text-neutral-700 font-mono"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-neutral-500 hover:text-white text-[11px]"
            >
              [clear]
            </button>
          )}
        </div>

        {/* Category Filter Flags */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-neutral-600 font-bold mr-1">FLAGS:</span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-0.5 border transition-colors ${
                  active
                    ? "bg-emerald-400 text-black border-emerald-400 font-bold"
                    : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white hover:bg-neutral-800"
                }`}
              >
                {cat === "All" ? "--all" : `--${cat.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-")}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Table / High-Density List */}
      <div className="border border-neutral-800 bg-black">
        <div className="bg-neutral-950 px-3 py-2 border-b border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500">
          <span>MATCHING ENTRIES: {filteredProjects.length}</span>
          <span>OUTPUT: HIGH_DENSITY_SPEC</span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="p-8 text-center text-neutral-600 text-xs">
            No matching tools found for current query. Type <span className="text-emerald-400">clear</span> to reset.
          </div>
        ) : (
          <div className="divide-y divide-neutral-900">
            {filteredProjects.map((p, idx) => (
              <div key={p.slug} className="p-4 hover:bg-neutral-950/80 transition-colors space-y-2">
                {/* Row Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-neutral-600 font-bold text-[11px]">[{idx + 1}]</span>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="text-white hover:text-emerald-400 font-bold text-sm tracking-tight hover:underline flex items-center gap-1.5"
                    >
                      <span>{p.title}</span>
                      {p.version && <span className="text-neutral-500 text-[10px]">{p.version}</span>}
                    </Link>
                    <span className="text-emerald-400 text-[11px]">[{p.category}]</span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="text-neutral-500">[{p.status}]</span>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="px-2 py-0.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white"
                    >
                      Inspect Spec
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2 py-0.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-emerald-400 hover:border-emerald-400 flex items-center gap-1"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Tagline & Description */}
                <p className="text-neutral-300 text-xs leading-relaxed">
                  {p.description}
                </p>

                {/* Tech & Capabilities Bar */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-neutral-500 pt-1">
                  <div>
                    <span className="text-neutral-600">STACK:</span>{" "}
                    <span className="text-neutral-300">{p.technologies.core.join(", ")}</span>
                  </div>
                  {p.screenshots && p.screenshots.length > 0 && (
                    <div>
                      <span className="text-neutral-600">SCREENSHOTS:</span>{" "}
                      <Link href={`/projects/${p.slug}`} className="text-emerald-400 underline">
                        {p.screenshots.length} Verified Captures
                      </Link>
                    </div>
                  )}
                  {p.metrics && p.metrics.length > 0 && (
                    <div>
                      <span className="text-neutral-600">METRIC:</span>{" "}
                      <span className="text-cyan-400">{p.metrics[0].value} {p.metrics[0].label}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
