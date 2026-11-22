"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, ExternalLink, X, Terminal, CornerDownLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { siteConfig } from "@/data/siteConfig";

interface CommandPaletteProps {
  isOpen?: boolean;
  open?: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, open, onClose }: CommandPaletteProps) {
  const visible = isOpen ?? open ?? false;
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (visible) {
          onClose();
        }
      } else if (e.key === "Escape" && visible) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible, onClose]);

  useEffect(() => {
    if (visible) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
    }
  }, [visible]);

  if (!visible) return null;

  const q = query.toLowerCase().trim();

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );

  const filteredExperiences = experiences.filter(
    (e) =>
      e.role.toLowerCase().includes(q) ||
      e.company.toLowerCase().includes(q)
  );

  const filteredAchievements = achievements.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.organization.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
  );

  const handleSelect = (url: string) => {
    onClose();
    router.push(url);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/90 font-mono text-xs"
      onClick={onClose}
    >
      <div 
        className="relative max-w-2xl w-full bg-black border border-neutral-700 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-neutral-950 border-b border-neutral-800 text-[11px] text-neutral-500">
          <span className="text-emerald-400 font-bold">[BUFFER_LOOKUP // CTRL+K]</span>
          <span>[ESC TO CLOSE]</span>
        </div>

        {/* Input Field */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-neutral-900 border-b border-neutral-800">
          <Search className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type tool name, experience, CVE, or credential..."
            className="w-full bg-transparent text-white focus:outline-none text-xs placeholder:text-neutral-600 font-mono"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-neutral-500 hover:text-white text-[11px]"
            >
              [CLEAR]
            </button>
          )}
        </div>

        {/* Search Results Body */}
        <div className="overflow-y-auto divide-y divide-neutral-900 max-h-[60vh] p-2 space-y-2">
          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] text-neutral-500 px-2 uppercase font-bold">
                Tools & Repositories ({filteredProjects.length})
              </div>
              {filteredProjects.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => handleSelect(`/projects/${p.slug}`)}
                  className="w-full text-left px-2 py-1.5 hover:bg-neutral-900 flex items-center justify-between group transition-colors"
                >
                  <div>
                    <span className="text-white group-hover:text-emerald-400 font-bold">
                      {p.title}
                    </span>{" "}
                    <span className="text-neutral-500 text-[11px]">[{p.category}]</span>
                    <p className="text-neutral-400 text-[11px] line-clamp-1">{p.tagline}</p>
                  </div>
                  <span className="text-neutral-600 group-hover:text-neutral-300 text-[10px]">
                    INSPECT ↗
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Experiences */}
          {filteredExperiences.length > 0 && (
            <div className="space-y-1 pt-1">
              <div className="text-[10px] text-neutral-500 px-2 uppercase font-bold">
                Experience Log ({filteredExperiences.length})
              </div>
              {filteredExperiences.map((e) => (
                <button
                  key={e.company}
                  onClick={() => handleSelect("/experience")}
                  className="w-full text-left px-2 py-1.5 hover:bg-neutral-900 flex items-center justify-between group transition-colors"
                >
                  <div>
                    <span className="text-white group-hover:text-emerald-400 font-bold">
                      {e.company}
                    </span>{" "}
                    <span className="text-neutral-400 text-[11px]">({e.role})</span>
                    <p className="text-neutral-500 text-[11px]">{e.period} • {e.location}</p>
                  </div>
                  <span className="text-neutral-600 group-hover:text-neutral-300 text-[10px]">
                    VIEW ↗
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Achievements */}
          {filteredAchievements.length > 0 && (
            <div className="space-y-1 pt-1">
              <div className="text-[10px] text-neutral-500 px-2 uppercase font-bold">
                Honors & Credentials ({filteredAchievements.length})
              </div>
              {filteredAchievements.map((a) => (
                <button
                  key={a.id}
                  onClick={() => handleSelect("/achievements")}
                  className="w-full text-left px-2 py-1.5 hover:bg-neutral-900 flex items-center justify-between group transition-colors"
                >
                  <div>
                    <span className="text-amber-400 font-bold">{a.title}</span>{" "}
                    <span className="text-neutral-400 text-[11px]">[{a.organization}]</span>
                    <p className="text-neutral-500 text-[11px]">{a.category}</p>
                  </div>
                  <span className="text-neutral-600 group-hover:text-neutral-300 text-[10px]">
                    VIEW ↗
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Quick Direct Links */}
          <div className="pt-2 border-t border-neutral-900 px-2 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="text-neutral-600">DIRECT:</span>
            <button
              onClick={() => handleSelect("/resume")}
              className="text-emerald-400 hover:underline"
            >
              /resume
            </button>
            <span className="text-neutral-700">•</span>
            <button
              onClick={() => handleSelect("/contact")}
              className="text-emerald-400 hover:underline"
            >
              /contact
            </button>
            <span className="text-neutral-700">•</span>
            <button
              onClick={() => handleSelect("/skills")}
              className="text-emerald-400 hover:underline"
            >
              /skills
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
