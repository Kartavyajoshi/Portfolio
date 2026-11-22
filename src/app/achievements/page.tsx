import React from "react";
import Link from "next/link";
import { 
  Award, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  FileText, 
  Star,
  Terminal,
  ArrowRight
} from "lucide-react";
import { achievements } from "@/data/achievements";

export default function AchievementsPage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const otherAchievements = achievements.filter((a) => a.category !== "Hall of Fame");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/30 text-xs font-mono text-amber-400">
          <Award className="w-3.5 h-3.5" />
          <span>RECOGNITION, HONORS & CERTIFICATIONS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100 font-sans">
          Hall of Fame & Achievements
        </h1>
        <p className="text-base text-neutral-300 font-sans leading-relaxed">
          Industry recognitions for responsible vulnerability disclosure, global offensive security rankings, 
          academic conference publications, and professional security certifications.
        </p>
      </div>

      {/* Featured Card: Odoo Security Hall of Fame */}
      {hallOfFame && (
        <div className="bg-gradient-to-r from-[#17140b] via-[#1c180d] to-[#0f1422] border-2 border-amber-500/40 rounded-2xl p-6 sm:p-10 space-y-4 relative overflow-hidden shadow-[0_0_30px_rgba(245,158,11,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{hallOfFame.highlightBadge}</span>
            </span>
            <span className="text-amber-400/80 font-semibold">{hallOfFame.organization}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-neutral-100 font-sans tracking-tight">
            {hallOfFame.title}
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 font-sans leading-relaxed max-w-3xl">
            {hallOfFame.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs">
            <span className="text-neutral-400">
              Acknowledged for proactive defensive discovery and adhering to ethical disclosure practices.
            </span>
          </div>
        </div>
      )}

      {/* Grid of Other Certifications & Publications */}
      <div className="space-y-6 pt-4 border-t border-[#1c273c]">
        <h2 className="text-2xl font-bold text-neutral-100 font-sans">
          Certifications, Publications & Global Rankings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherAchievements.map((item) => (
            <div
              key={item.id}
              className="bg-[#0c111e] border border-[#1e2a40] hover:border-neutral-600 rounded-xl p-6 flex flex-col justify-between space-y-4 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-neutral-300 font-semibold">
                    {item.category}
                  </span>
                  <span className="text-neutral-400 text-[11px]">{item.date}</span>
                </div>

                <h3 className="text-lg font-bold text-neutral-100 font-sans">
                  {item.title}
                </h3>

                <div className="font-mono text-xs text-emerald-400 font-semibold">
                  {item.organization}
                </div>

                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.highlightBadge && (
                <div className="pt-3 border-t border-[#182337] flex items-center justify-between font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#090d16] text-neutral-300 border border-neutral-800 text-[11px]">
                    {item.highlightBadge}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
