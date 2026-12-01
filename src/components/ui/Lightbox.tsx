"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { ProjectScreenshot } from "@/types";

interface LightboxProps {
  screenshot: ProjectScreenshot | null;
  onClose: () => void;
}

export function Lightbox({ screenshot, onClose }: LightboxProps) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (screenshot) {
      window.addEventListener("keydown", h);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = "unset";
    };
  }, [screenshot, onClose]);

  if (!screenshot) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="clean-card max-w-5xl w-full rounded-xl overflow-hidden flex flex-col max-h-[92vh] animate-tab-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)]">
          <div className="flex items-center gap-2.5">
            {screenshot.category && (
              <span className="badge-accent">{screenshot.category}</span>
            )}
            <span className="text-sm text-[var(--ink)] font-semibold truncate max-w-md">
              {screenshot.caption}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close lightbox"
            className="btn-secondary p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full h-[68vh] bg-[var(--surface-subtle)] p-4">
          <Image
            src={screenshot.url}
            alt={screenshot.caption}
            fill
            sizes="90vw"
            className="object-contain p-2"
          />
        </div>

        {screenshot.description && (
          <div className="px-5 py-3.5 border-t border-[var(--border)] text-xs text-[var(--ink-secondary)]">
            {screenshot.description}
          </div>
        )}
      </div>
    </div>
  );
}
