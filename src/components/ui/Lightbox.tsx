"use client";
import React, { useEffect } from "react";
import { X } from "lucide-react";
import { ProjectScreenshot } from "@/types";
interface LightboxProps { screenshot: ProjectScreenshot | null; onClose: () => void; }
export function Lightbox({ screenshot, onClose }: LightboxProps) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (screenshot) { window.addEventListener("keydown", h); document.body.style.overflow = "hidden"; }
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = "unset"; };
  }, [screenshot, onClose]);
  if (!screenshot) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030014]/90 backdrop-blur-lg p-4" onClick={onClose}>
      <div className="viewport hud-corners max-w-5xl w-full rounded-2xl overflow-hidden flex flex-col max-h-[92vh]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-purple-500/15">
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-400"></span><span className="text-sm text-white font-medium truncate max-w-md">{screenshot.caption}</span></div>
          <button onClick={onClose} className="btn-glass p-1.5 rounded-lg text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
        </div>
        <div className="flex-1 overflow-auto flex items-center justify-center p-3 bg-black/30">
          <img src={screenshot.url} alt={screenshot.caption} className="max-w-full max-h-[75vh] object-contain rounded-lg" />
        </div>
        {screenshot.description && (<div className="px-5 py-3 border-t border-purple-500/10 text-xs text-slate-400">{screenshot.description}</div>)}
      </div>
    </div>
  );
}
