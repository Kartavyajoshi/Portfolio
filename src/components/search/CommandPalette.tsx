"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";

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

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape" && visible) {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [visible, onClose]);

  useEffect(() => {
    if (visible) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [visible]);

  if (!visible) return null;

  const q = query.toLowerCase().trim();
  const fp = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.generalSummary.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
  const fe = experiences.filter(
    (e) =>
      e.role.toLowerCase().includes(q) ||
      e.company.toLowerCase().includes(q) ||
      e.skillsUsed.some((s) => s.toLowerCase().includes(q))
  );
  const fa = achievements.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.organization.toLowerCase().includes(q)
  );

  const go = (url: string) => {
    setQuery("");
    onClose();
    router.push(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-slate-950/50 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="clean-card max-w-2xl w-full rounded-xl overflow-hidden max-h-[68vh] flex flex-col shadow-2xl animate-tab-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--accent)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, experience, credentials..."
            className="flex-1 bg-transparent text-[var(--ink)] text-sm placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            onClick={handleClose}
            className="text-xs font-mono text-[var(--ink-muted)] border border-[var(--border)] px-2 py-0.5 rounded hover:text-[var(--ink)]"
          >
            ESC
          </button>
        </div>

        <div className="overflow-y-auto p-3 space-y-4 max-h-[54vh]">
          {fp.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider px-2.5 pb-1.5">
                Projects ({fp.length})
              </div>
              {fp.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => go(`/projects/${p.slug}`)}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[var(--surface-subtle)] transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="text-[var(--ink)] text-sm font-semibold group-hover:text-[var(--accent)] transition-colors">
                      {p.title}
                    </span>
                    <p className="text-xs text-[var(--ink-muted)] line-clamp-1">
                      {p.generalSummary}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0" />
                </button>
              ))}
            </div>
          )}

          {fe.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider px-2.5 pb-1.5">
                Experience ({fe.length})
              </div>
              {fe.map((e) => (
                <button
                  key={e.company}
                  onClick={() => go("/experience")}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[var(--surface-subtle)] transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="text-[var(--ink)] text-sm font-semibold">{e.company}</span>
                    <span className="text-xs text-[var(--ink-muted)] ml-2">{e.role}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
                </button>
              ))}
            </div>
          )}

          {fa.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider px-2.5 pb-1.5">
                Recognition ({fa.length})
              </div>
              {fa.map((a) => (
                <button
                  key={a.id}
                  onClick={() => go("/achievements")}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[var(--surface-subtle)] transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="text-[var(--gold)] text-sm font-semibold">{a.title}</span>
                    <span className="text-xs text-[var(--ink-muted)] ml-2">{a.organization}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
                </button>
              ))}
            </div>
          )}

          {fp.length === 0 && fe.length === 0 && fa.length === 0 && (
            <div className="py-8 text-center text-sm text-[var(--ink-muted)]">
              No results found for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
