"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  Terminal, 
  FolderGit2, 
  Briefcase, 
  Award, 
  Layers, 
  ExternalLink, 
  Copy, 
  Check, 
  X,
  Mail
} from "lucide-react";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { siteConfig } from "@/data/siteConfig";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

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
      e.company.toLowerCase().includes(q) ||
      e.skillsUsed.some((s) => s.toLowerCase().includes(q))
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.primaryEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-[#0d121f] border border-[#23334f] rounded-xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#23334f] bg-[#090d16]">
          <Search className="w-5 h-5 text-emerald-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, experience, skills, certifications, Hall of Fame..."
            className="w-full bg-transparent text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery("")}
              className="p-1 text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block ml-3 px-2 py-0.5 text-[11px] font-mono text-neutral-400 bg-neutral-800/80 border border-neutral-700 rounded">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4 text-xs font-mono">
          {/* Quick Actions */}
          <div>
            <div className="px-2 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
              Quick Actions
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
              <button
                onClick={handleCopyEmail}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/60 hover:bg-emerald-950/40 hover:border-emerald-500/30 border border-neutral-800/80 text-left transition-colors"
              >
                <div className="flex items-center gap-2 text-neutral-300">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copy Email: {siteConfig.primaryEmail}</span>
                </div>
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-neutral-500" />}
              </button>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/60 hover:bg-neutral-800 border border-neutral-800/80 text-neutral-300 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Open GitHub Profile</span>
                </div>
                <span className="text-[10px] text-neutral-500">@Kartavyajoshi</span>
              </a>
            </div>
          </div>

          {/* Navigation Items */}
          {(!q || "navigation pages overview about resume experience skills achievements contact".includes(q)) && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                Platform Navigation
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-1">
                {siteConfig.navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleSelect(item.href)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-900/40 hover:bg-emerald-950/30 border border-neutral-800/60 text-neutral-300 hover:text-emerald-400 text-left transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                <FolderGit2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Security Tools & Frameworks ({filteredProjects.length})</span>
              </div>
              <div className="space-y-1 mt-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.slug}
                    onClick={() => handleSelect(`/projects/${p.slug}`)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/40 hover:bg-neutral-800/80 border border-neutral-800/60 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Terminal className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="font-semibold text-neutral-200 group-hover:text-emerald-300">
                          {p.title}
                        </div>
                        <div className="text-[11px] text-neutral-400 font-sans truncate max-w-md">
                          {p.tagline}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-800 text-neutral-300 border border-neutral-700">
                      {p.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Experience Results */}
          {filteredExperiences.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                <span>Experience ({filteredExperiences.length})</span>
              </div>
              <div className="space-y-1 mt-1">
                {filteredExperiences.map((e) => (
                  <button
                    key={e.company}
                    onClick={() => handleSelect("/experience")}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/40 hover:bg-neutral-800/80 border border-neutral-800/60 text-left transition-colors group"
                  >
                    <div>
                      <div className="font-semibold text-neutral-200 group-hover:text-cyan-300">
                        {e.role} — {e.company}
                      </div>
                      <div className="text-[11px] text-neutral-400 font-sans">
                        {e.period} • {e.location}
                      </div>
                    </div>
                    <span className="text-[10px] text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/50">
                      View
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Achievements Results */}
          {filteredAchievements.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Achievements & Hall of Fame ({filteredAchievements.length})</span>
              </div>
              <div className="space-y-1 mt-1">
                {filteredAchievements.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => handleSelect("/achievements")}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-900/40 hover:bg-neutral-800/80 border border-neutral-800/60 text-left transition-colors group"
                  >
                    <div>
                      <div className="font-semibold text-neutral-200 group-hover:text-amber-300">
                        {a.title}
                      </div>
                      <div className="text-[11px] text-neutral-400 font-sans">
                        {a.organization} • {a.category}
                      </div>
                    </div>
                    {a.highlightBadge && (
                      <span className="text-[10px] text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/50">
                        {a.highlightBadge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {q && filteredProjects.length === 0 && filteredExperiences.length === 0 && filteredAchievements.length === 0 && (
            <div className="py-8 text-center text-neutral-500">
              <p>No matching projects or entries found for &quot;{query}&quot;.</p>
              <p className="mt-1 text-[11px]">Try searching &quot;WinSecure&quot;, &quot;OSINT&quot;, &quot;ABB&quot;, &quot;Odoo&quot;, or &quot;VAPT&quot;.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-[#23334f] bg-[#070a10] flex items-center justify-between text-[11px] text-neutral-500 font-mono">
          <span>Tip: Press ESC to exit or click outside</span>
          <span>Portfolio Index</span>
        </div>
      </div>
    </div>
  );
}
