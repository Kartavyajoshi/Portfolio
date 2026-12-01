"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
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
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
            Projects Archive · {projects.length} Tools
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
            Security Projects &amp; GitHub Repositories
          </h1>
          <p className="text-[var(--ink-secondary)] text-base max-w-3xl leading-relaxed">
            Every project includes a plain-English summary explaining what it does, a full technical architecture breakdown, and direct links to source code on GitHub.
          </p>
        </header>
      </Reveal>

      {/* Filter & Search Bar */}
      <Reveal delay={60}>
        <div className="clean-card rounded-2xl p-5 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, what they do, or technology..."
              className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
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
                      ? "bg-[var(--accent)] border-[var(--accent)] text-white shadow-sm"
                      : "bg-[var(--surface)] border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Projects Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((p, idx) => (
          <Reveal key={p.slug} delay={idx * 60}>
            <article className="clean-card clean-card-lift rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="badge-accent">{p.category}</span>
                  <span className="badge-neutral">{p.status}</span>
                </div>

                <div>
                  <Link href={`/projects/${p.slug}`}>
                    <h2 className="text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2">
                      <span>{p.title}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </h2>
                  </Link>
                  <p className="text-sm font-medium text-[var(--ink)] mt-2 leading-relaxed">
                    {p.generalSummary}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>

                {p.screenshots && p.screenshots.length > 0 && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1 rounded-lg">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{p.screenshots.length} GUI Screenshots Available</span>
                  </div>
                )}

                <ul className="space-y-1.5 pt-2 border-t border-[var(--border)]">
                  {p.keyFeatures.slice(0, 3).map((feat, i) => (
                    <li key={i} className="text-xs text-[var(--ink-secondary)] flex items-start gap-2 pt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                      <span className="line-clamp-1">{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.technologies.core.map((tech) => (
                    <span key={tech} className="badge-neutral text-[11px]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-6 border-t border-[var(--border)]">
                <Link
                  href={`/projects/${p.slug}`}
                  className="btn-solid px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{p.isPrivateRepo ? "Private · GitHub Profile" : "View on GitHub"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="clean-card rounded-2xl p-12 text-center space-y-3">
          <p className="text-[var(--ink)] text-base font-semibold">No projects match these filters</p>
          <p className="text-xs text-[var(--ink-secondary)]">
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
