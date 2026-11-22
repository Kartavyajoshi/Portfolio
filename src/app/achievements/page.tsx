import React from "react";
import Link from "next/link";
import { Award, ExternalLink, ArrowRight, Star, ShieldCheck, Check } from "lucide-react";
import { achievements } from "@/data/achievements";

export default function AchievementsPage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const otherAchievements = achievements.filter((a) => a.category !== "Hall of Fame");

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* Header */}
      <div className="border border-neutral-800 bg-black p-4 space-y-2">
        <div className="text-neutral-500 text-[11px] flex items-center justify-between border-b border-neutral-900 pb-2">
          <span>DIR: /etc/security_advisories</span>
          <span className="text-amber-400">STATUS: VERIFIED_RECOGNITION</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          HALL OF FAME & SECURITY RECOGNITION
        </h1>
        <p className="text-neutral-400 text-xs max-w-3xl leading-relaxed">
          Official industry acknowledgments for responsible vulnerability disclosure, 
          academic peer-reviewed conference publications, international certifications, and global offensive rankings.
        </p>
      </div>

      {/* Featured Bulletin: Odoo Security Hall of Fame */}
      {hallOfFame && (
        <div className="border border-amber-500/60 bg-black p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/30 pb-3 text-[11px]">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-black px-1.5 py-0.2 font-bold text-[10px]">
                OFFICIAL_BULLETIN
              </span>
              <span className="text-amber-400 font-bold text-sm">
                ODOO SECURITY HALL OF FAME
              </span>
            </div>
            <span className="text-neutral-500">CATEGORY: [RESPONSIBLE DISCLOSURE]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] bg-neutral-950 p-3 border border-neutral-800">
            <div>
              <span className="text-neutral-500 block">VENDOR:</span>
              <span className="text-white font-bold">{hallOfFame.organization}</span>
            </div>
            <div>
              <span className="text-neutral-500 block">RESEARCHER:</span>
              <span className="text-emerald-400 font-bold">Kartavya Joshi</span>
            </div>
            <div>
              <span className="text-neutral-500 block">VERIFICATION:</span>
              <span className="text-amber-400 font-bold">Publicly Listed in Hall of Fame</span>
            </div>
          </div>

          <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
            {hallOfFame.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-900 text-[11px]">
            <span className="text-neutral-500">
              DISCLOSURE METHOD: Coordinated Vulnerability Disclosure (CVD)
            </span>
            <a
              href="https://www.odoo.com"
              target="_blank"
              rel="noreferrer"
              className="text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>Visit Odoo Security</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Publications, Certifications, and Global Rankings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
          <span className="text-white font-bold text-xs flex items-center gap-2">
            <span className="text-emerald-400">#</span>
            <span>PUBLICATIONS, CERTIFICATIONS & COMPETITIVE RANKINGS</span>
          </span>
          <span className="text-neutral-500 text-[11px]">[{otherAchievements.length} VERIFIED ENTRIES]</span>
        </div>

        <div className="border border-neutral-800 bg-black divide-y divide-neutral-900">
          {otherAchievements.map((item, idx) => (
            <div key={item.id} className="p-4 hover:bg-neutral-950/60 transition-colors space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900 pb-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="text-neutral-600 font-bold">0{idx + 1}</span>
                  <span className="text-white font-bold text-sm">{item.title}</span>
                  <span className="text-emerald-400">[{item.category}]</span>
                </div>
                <div className="text-neutral-500">
                  {item.date} • <span className="text-neutral-300">{item.organization}</span>
                </div>
              </div>

              <p className="text-neutral-400 text-xs leading-relaxed">
                {item.description}
              </p>

              {item.highlightBadge && (
                <div className="pt-1 flex items-center gap-2 text-[11px]">
                  <span className="text-neutral-600">HIGHLIGHT:</span>
                  <span className="text-emerald-400 font-bold bg-neutral-900 px-1.5 py-0.2 border border-neutral-800">
                    {item.highlightBadge}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500">
        <Link href="/experience" className="text-neutral-400 hover:text-white underline">
          &lt;-- /experience (Industry Deployments)
        </Link>
        <Link href="/skills" className="text-emerald-400 hover:underline">
          /skills (Capabilities Matrix) --&gt;
        </Link>
      </div>
    </div>
  );
}
