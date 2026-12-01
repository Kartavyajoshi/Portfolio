import React from "react";
import { Award, CheckCircle2, ArrowUpRight } from "lucide-react";
import { achievements } from "@/data/achievements";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function AchievementsPage() {
  const hallOfFame = achievements.find((a) => a.category === "Hall of Fame");
  const otherAchievements = achievements.filter((a) => a.category !== "Hall of Fame");

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      <Reveal>
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
            Verified Recognition · {achievements.length} Entries
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--ink)] tracking-tight">
            Recognition, Research &amp; Credentials
          </h1>
          <p className="text-[var(--ink-secondary)] text-base max-w-3xl leading-relaxed">
            Official vendor acknowledgement for coordinated vulnerability disclosure, peer-reviewed research accepted at IEEE DRAS 2026, active certifications, and practical lab rankings.
          </p>
        </header>
      </Reveal>

      {hallOfFame && (
        <Reveal delay={60}>
          <section className="clean-card rounded-2xl p-6 sm:p-9 border-[var(--gold-border)] bg-[var(--gold-soft)]/40 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--gold)]">
                <Award className="w-4 h-4" />
                <span>Coordinated Vulnerability Disclosure</span>
              </div>
              <span className="badge-gold">{hallOfFame.highlightBadge}</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
                {hallOfFame.title}
              </h2>
              <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                Acknowledged by {hallOfFame.organization}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
              {hallOfFame.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <span className="text-[var(--ink-muted)] block font-medium">Vendor</span>
                <span className="text-[var(--ink)] font-bold mt-0.5 block">Odoo (Enterprise ERP)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <span className="text-[var(--ink-muted)] block font-medium">Researcher</span>
                <span className="text-[var(--ink)] font-bold mt-0.5 block">Kartavya Joshi</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <span className="text-[var(--ink-muted)] block font-medium">Status</span>
                <span className="text-[var(--success)] font-bold mt-0.5 block">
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
          </section>
        </Reveal>
      )}

      <Reveal delay={120}>
        <section className="space-y-5">
          <h2 className="text-sm font-bold text-[var(--ink-muted)] uppercase tracking-wider">
            Publications, Certifications &amp; Rankings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherAchievements.map((item) => (
              <div
                key={item.id}
                className="clean-card clean-card-lift rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge-neutral">{item.category}</span>
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {item.date}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ink)]">{item.title}</h3>
                    <p className="text-xs font-semibold text-[var(--accent)] mt-1">
                      {item.organization}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
                  <span className="badge-accent">{item.highlightBadge}</span>
                  <span className="text-[var(--ink-muted)] flex items-center gap-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
