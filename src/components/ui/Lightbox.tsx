"use client";

import React, { useEffect } from "react";
import { X, ZoomIn } from "lucide-react";
import { ProjectScreenshot } from "@/types";

interface LightboxProps {
  screenshot: ProjectScreenshot | null;
  onClose: () => void;
}

export function Lightbox({ screenshot, onClose }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (screenshot) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [screenshot, onClose]);

  if (!screenshot) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-2 sm:p-6 font-mono"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl w-full bg-black border border-neutral-700 overflow-hidden flex flex-col max-h-[95vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-800 bg-neutral-950 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 inline-block"></span>
            <span className="text-emerald-400 font-bold">[BUFFER_VIEW]</span>
            <span className="text-white truncate max-w-xs sm:max-w-md">
              {screenshot.caption}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-neutral-500 text-[11px] hidden sm:inline">[PRESS ESC TO EXIT]</span>
            <button 
              onClick={onClose}
              className="text-neutral-400 hover:text-white px-1.5 py-0.5 bg-neutral-900 border border-neutral-800"
              aria-label="Close image viewer"
            >
              [X]
            </button>
          </div>
        </div>

        {/* Image Frame */}
        <div className="relative flex-1 min-h-[300px] max-h-[75vh] w-full bg-black overflow-auto flex items-center justify-center p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={screenshot.url} 
            alt={screenshot.caption}
            className="max-w-full max-h-[72vh] object-contain border border-neutral-900"
          />
        </div>

        {/* Footer Meta */}
        {screenshot.description && (
          <div className="px-3 py-2 bg-neutral-950 border-t border-neutral-800 text-xs text-neutral-400 leading-relaxed">
            <span className="text-emerald-400 font-bold mr-1">&gt;</span>
            {screenshot.description}
          </div>
        )}
      </div>
    </div>
  );
}
