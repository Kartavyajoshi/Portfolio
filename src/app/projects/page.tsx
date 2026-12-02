"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, ArrowUpRight, FolderGit2, Image as ImageIcon } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCategory } from "@/types";
import { Reveal } from "@/components/ui/MotionPrimitives";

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
        <header className="space-y-3 border-b border-white/10 pb-8">
          <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
            Projects Archive · {projects.length} Tools
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Security Projects &amp; GitHub Repositories
          </h1>
          <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
            Consistent visual overviews, plain-English descriptions explaining what each tool solves, architecture notes, and direct GitHub source links.
          </p>
        </header>
      </Reveal>

      {/* Filter & Search Bar */}
      <Reveal delay={60}>
        <div className="clean-card rounded-2xl p-5 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, what they do, or technology..."
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                    active
                      ? "bg-sky-400 border-sky-400 text-[#030612] shadow-sm"
                      : "bg-white/[0.04] border-white/10 text-slate-300 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Consistent Image Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((p, idx) => {
          const cover = p.screenshots[0];
          return (
            <Reveal key={p.slug} delay={idx * 60}>
              <article className="clean-card clean-card-lift rounded-2xl overflow-hidden h-full flex flex-col justify-between group">
                <div>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="block relative aspect-video overflow-hidden bg-[#050814] border-b border-white/10"
                  >
                    {cover && (
                      <Image
                        src={cover.url}
                        alt={cover.caption}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030612]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="badge-accent text-[11px]">{p.category}</span>
                      {p.screenshots.length > 1 && (
                        <span className="px-2 py-0.5 rounded-full bg-black/60 border border-white/15 text-[10px] font-medium text-slate-200 inline-flex items-center gap-1">
                          <ImageIcon className="w-3 h-3 text-sky-400" />
                          <span>{p.screenshots.length}</span>
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Link href={`/projects/${p.slug}`}>
                        <h2 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors inline-flex items-center gap-1.5">
                          <span>{p.title}</span>
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </h2>
                      </Link>
                      <span className="text-[11px] font-medium text-slate-400 shrink-0">
                        {p.status}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-slate-100 leading-relaxed">
                      {p.generalSummary}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.technologies.core.slice(0, 3).map((tech) => (
                        <span key={tech} className="badge-neutral text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between gap-2 bg-white/[0.02] text-xs font-semibold">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white inline-flex items-center gap-1.5"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 text-sky-400" />
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-400" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="clean-card rounded-2xl p-12 text-center space-y-3">
          <p className="text-white text-base font-semibold">No projects match these filters</p>
          <p className="text-xs text-slate-400">
            Try clearing your search input or selecting &ldquo;All&rdquo;.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold mt-2"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
