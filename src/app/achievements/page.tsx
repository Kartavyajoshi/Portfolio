import React from "react";
import Link from "next/link";
import { Award, ExternalLink, ArrowRight, ShieldCheck, BookOpen, Star, CheckCircle2 } from "lucide-react";
import { achievements } from "@/data/achievements";

export default function AchievementsPage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const otherAchievements = achievements.filter((a) => a.category !== "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-12">
      
      {/* ── 1. HEADER ── */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-amber-400 twinkle"></span>
          <span>HONORS // {achievements.length} VERIFIED CITATIONS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          Honors & Recognition
        </h1>
        <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
          Official industry acknowledgments for responsible vulnerability disclosure, peer-reviewed academic publications, international cybersecurity credentials, and global offensive rankings.
        </p>
      </div>

      {/* ── 2. SPOTLIGHT: ODOO SECURITY HALL OF FAME ── */}
      {hallOfFame && (
        <div className="viewport hud-corners rounded-2xl p-6 sm:p-10 bg-gradient-to-br from-amber-500/15 via-purple-950/20 to-transparent border border-amber-500/40 space-y-6">
          <div className="scanner-line"></div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/20 pb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 font-mono text-xs font-bold flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                OFFICIAL VULNERABILITY CITATION
              </span>
              <span className="text-xs font-mono text-slate-400">STATUS: {hallOfFame.date}</span>
            </div>
            <span className="space-tag text-amber-300 border-amber-400/30 bg-amber-500/10">
              {hallOfFame.highlightBadge}
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
              {hallOfFame.title}
            </h2>
            <p className="text-amber-300/90 font-mono text-sm">Vendor: {hallOfFame.organization}</p>
          </div>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
            {hallOfFame.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
            <div className="viewport rounded-xl p-3 bg-black/40 border border-amber-500/20">
              <span className="text-slate-500 block uppercase text-[10px]">Vendor Category</span>
              <span className="text-white font-semibold">Enterprise ERP Software</span>
            </div>
            <div className="viewport rounded-xl p-3 bg-black/40 border border-amber-500/20">
              <span className="text-slate-500 block uppercase text-[10px]">Researcher Identity</span>
              <span className="text-purple-300 font-semibold">Kartavya Joshi</span>
            </div>
            <div className="viewport rounded-xl p-3 bg-black/40 border border-amber-500/20">
              <span className="text-slate-500 block uppercase text-[10px]">Ethics Standard</span>
              <span className="text-emerald-400 font-semibold">100% Responsible Disclosure</span>
            </div>
          </div>
        </div>
      )}

      {/* ── 3. OTHER CITATIONS & CREDENTIALS ── */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-white tracking-tight font-sans uppercase flex items-center gap-2">
          <Star className="w-4 h-4 text-purple-400" />
          <span>Research, Credentials & Rankings</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherAchievements.map((item) => (
            <div
              key={item.id}
              className="viewport hud-corners rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4 hover:border-purple-400/40 transition-all"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="space-tag">{item.category}</span>
                  <span className="text-xs font-mono text-slate-400">{item.date}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white font-sans">{item.title}</h3>
                  <p className="text-purple-300 font-mono text-xs mt-1">{item.organization}</p>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-purple-500/10 flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-300 bg-cyan-950/40 border border-cyan-800/40 px-2.5 py-0.5 rounded-full">
                  {item.highlightBadge}
                </span>
                <span className="text-slate-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
