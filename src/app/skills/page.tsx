import React from "react";
import Link from "next/link";
import { Terminal, Shield, ArrowRight } from "lucide-react";
import { skillCategories } from "@/data/skills";

export default function SkillsPage() {
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8 font-mono text-xs">
      {/* Header */}
      <div className="border border-neutral-800 bg-black p-4 space-y-2">
        <div className="text-neutral-500 text-[11px] flex items-center justify-between border-b border-neutral-900 pb-2">
          <span>MATRIX: /etc/security_capabilities.matrix</span>
          <span className="text-emerald-400">STATUS: VERIFIED_CAPABILITIES</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          TECHNICAL CAPABILITIES MATRIX
        </h1>
        <p className="text-neutral-400 text-xs max-w-3xl leading-relaxed">
          Grounded competencies across web penetration testing, threat modeling, Windows internals, 
          PE reverse engineering, OSINT reconnaissance, and secure systems engineering.
        </p>
      </div>

      {/* Categories Matrix */}
      <div className="space-y-6">
        {skillCategories.map((cat, idx) => (
          <div key={cat.id} className="border border-neutral-800 bg-black space-y-0">
            {/* Category Header Bar */}
            <div className="bg-neutral-950 p-3 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">[{idx + 1}]</span>
                <span className="text-white font-bold">{cat.title}</span>
              </div>
              <span className="text-neutral-500 text-[11px]">{cat.description}</span>
            </div>

            {/* Dense Skills Rows */}
            <div className="divide-y divide-neutral-900">
              {cat.skills.map((skill) => (
                <div key={skill.name} className="p-3.5 hover:bg-neutral-950/60 transition-colors space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-xs">{skill.name}</span>
                      <span className="text-emerald-400">[{skill.depth}]</span>
                    </div>
                  </div>

                  <p className="text-neutral-400 text-xs leading-relaxed">
                    {skill.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                    <span className="text-neutral-600 font-bold">TOOLS:</span>
                    {skill.technologiesOrTools.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.2 bg-neutral-900 border border-neutral-800 text-neutral-300 text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Footer */}
      <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500">
        <Link href="/achievements" className="text-neutral-400 hover:text-white underline">
          &lt;-- /achievements (Hall of Fame & IEEE)
        </Link>
        <Link href="/resume" className="text-emerald-400 hover:underline">
          /resume (ATS / Print Format) --&gt;
        </Link>
      </div>
    </div>
  );
}
