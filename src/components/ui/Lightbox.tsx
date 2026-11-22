"use client";

import React, { useEffect } from "react";
import Image from "next/image";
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl w-full bg-[#0d121e] border border-[#23324d] rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#23324d] bg-[#090d16]">
          <div className="flex items-center gap-2.5">
            <ZoomIn className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              {screenshot.category || "Evidence Screenshot"}
            </span>
            <span className="text-neutral-500">•</span>
            <span className="text-sm font-medium text-neutral-200 truncate max-w-md">
              {screenshot.caption}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            aria-label="Close image viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative flex-1 min-h-[300px] max-h-[75vh] w-full bg-black/50 overflow-auto flex items-center justify-center p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={screenshot.url} 
            alt={screenshot.caption}
            className="max-w-full max-h-[70vh] object-contain rounded border border-neutral-800/80"
          />
        </div>

        {screenshot.description && (
          <div className="px-5 py-3 bg-[#090d16] border-t border-[#23324d] text-xs text-neutral-400 leading-relaxed">
            {screenshot.description}
          </div>
        )}
      </div>
    </div>
  );
}
