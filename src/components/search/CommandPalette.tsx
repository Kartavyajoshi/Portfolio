"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { achievements } from "@/data/achievements";
interface CommandPaletteProps { isOpen?: boolean; open?: boolean; onClose: () => void; }
export function CommandPalette({ isOpen, open, onClose }: CommandPaletteProps) {
  const visible = isOpen ?? open ?? false;
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); if (visible) onClose(); } else if (e.key === "Escape" && visible) onClose(); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [visible, onClose]);
  useEffect(() => { if (visible) { setTimeout(() => inputRef.current?.focus(), 50); document.body.style.overflow = "hidden"; } else { document.body.style.overflow = "unset"; setQuery(""); } }, [visible]);
  if (!visible) return null;
  const q = query.toLowerCase().trim();
  const fp = projects.filter((p) => p.title.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
  const fe = experiences.filter((e) => e.role.toLowerCase().includes(q) || e.company.toLowerCase().includes(q));
  const fa = achievements.filter((a) => a.title.toLowerCase().includes(q) || a.organization.toLowerCase().includes(q));
  const go = (url: string) => { onClose(); router.push(url); };
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-[#030014]/80 backdrop-blur-md" onClick={onClose}>
      <div className="viewport hud-corners max-w-2xl w-full rounded-2xl overflow-hidden max-h-[65vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-purple-500/10">
          <Search className="w-4 h-4 text-purple-400" />
          <input ref={inputRef} type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search missions, flight logs, honors..." className="flex-1 bg-transparent text-white text-sm placeholder:text-slate-500 focus:outline-none font-sans" />
          <kbd className="text-[10px] text-slate-500 bg-white/5 px-2 py-1 rounded font-mono">ESC</kbd>
        </div>
        <div className="overflow-y-auto p-3 space-y-3 max-h-[50vh]">
          {fp.length > 0 && (<div>
            <div className="text-[10px] font-mono text-purple-400 uppercase tracking-wider px-2 pb-1">Missions ({fp.length})</div>
            {fp.map((p) => (<button key={p.slug} onClick={() => go(`/projects/${p.slug}`)} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-purple-500/10 transition-colors flex items-center justify-between group">
              <div><span className="text-white text-sm font-medium group-hover:text-purple-200">{p.title}</span><p className="text-xs text-slate-500 line-clamp-1">{p.tagline}</p></div>
              <span className="text-[10px] text-slate-600 group-hover:text-purple-300 font-mono">OPEN →</span>
            </button>))}
          </div>)}
          {fe.length > 0 && (<div>
            <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider px-2 pb-1">Flight Log ({fe.length})</div>
            {fe.map((e) => (<button key={e.company} onClick={() => go("/experience")} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-purple-500/10 transition-colors flex items-center justify-between group">
              <div><span className="text-white text-sm font-medium group-hover:text-purple-200">{e.company}</span><span className="text-xs text-slate-500 ml-2">{e.role}</span></div>
              <span className="text-[10px] text-slate-600 group-hover:text-purple-300 font-mono">VIEW →</span>
            </button>))}
          </div>)}
          {fa.length > 0 && (<div>
            <div className="text-[10px] font-mono text-amber-400 uppercase tracking-wider px-2 pb-1">Honors ({fa.length})</div>
            {fa.map((a) => (<button key={a.id} onClick={() => go("/achievements")} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-purple-500/10 transition-colors flex items-center justify-between group">
              <div><span className="text-amber-300 text-sm font-medium group-hover:text-amber-200">{a.title}</span><span className="text-xs text-slate-500 ml-2">{a.organization}</span></div>
              <span className="text-[10px] text-slate-600 group-hover:text-purple-300 font-mono">VIEW →</span>
            </button>))}
          </div>)}
          <div className="pt-2 border-t border-purple-500/10 px-2 flex flex-wrap items-center gap-3 text-[11px]">
            <span className="text-slate-600">Jump:</span>
            <button onClick={() => go("/resume")} className="text-purple-300 hover:underline">/resume</button>
            <button onClick={() => go("/contact")} className="text-purple-300 hover:underline">/contact</button>
            <button onClick={() => go("/skills")} className="text-purple-300 hover:underline">/skills</button>
          </div>
        </div>
      </div>
    </div>
  );
}
