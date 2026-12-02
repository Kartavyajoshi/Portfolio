import React from "react";
import { Award, CheckCircle2, ArrowUpRight } from "lucide-react";
import { achievements } from "@/data/achievements";
import { Reveal, SpotlightCard } from "@/components/ui/MotionPrimitives";

export default function AchievementsPage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const otherAchievements = achievements.filter((a) => a.category !== "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <Reveal>
        <header className="space-y-4 border-b border-white/[0.08] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
            <span>Verified Recognition · {achievements.length} Entries</span>
          </div>
          <h1 className="linear-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Recognition, Research &amp; Credentials
          </h1>
          <p className="text-slate-300 text-base max-w-3xl leading-relaxed">
            Official vendor acknowledgement for coordinated vulnerability disclosure, peer-reviewed research accepted at IEEE DRAS 2026, active certifications, and practical lab rankings.
          </p>
        </header>
      </Reveal>

      {hallOfFame && (
        <Reveal delay={60}>
          <SpotlightCard className="rounded-2xl p-6 sm:p-9 border-amber-400/25 bg-amber-500/[0.03]">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <Award className="w-4 h-4" />
                  <span>Coordinated Vulnerability Disclosure</span>
                </div>
                <span className="badge-gold">{hallOfFame.highlightBadge}</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {hallOfFame.title}
                </h2>
                <p className="text-xs font-mono text-slate-300">
                  Acknowledged by {hallOfFame.organization}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {hallOfFame.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <span className="text-slate-400 block font-medium">Vendor</span>
                  <span className="text-white font-bold mt-0.5 block">Odoo (Enterprise ERP)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <span className="text-slate-400 block font-medium">Researcher</span>
                  <span className="text-white font-bold mt-0.5 block">Kartavya Joshi</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <span className="text-slate-400 block font-medium">Status</span>
                  <span className="text-emerald-400 font-bold mt-0.5 block">
                    Listed in Hall of Fame
                  </span>
                </div>
              </div>

              {hallOfFame.link && (
                <div>
                  <a
                    href={hallOfFame.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <span>Visit Vendor Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </SpotlightCard>
        </Reveal>
      )}

      <Reveal delay={120}>
        <section className="space-y-5">
          <h2 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
            Publications, Certifications &amp; Rankings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherAchievements.map((item) => (
              <SpotlightCard
                key={item.id}
                className="rounded-2xl clean-card-lift p-6 h-full"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-medium">
                      {item.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {item.date}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-xs font-medium text-slate-300 mt-1">
                      {item.organization}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-[#030612] border border-white font-semibold">
                    {item.highlightBadge}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Verified</span>
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
