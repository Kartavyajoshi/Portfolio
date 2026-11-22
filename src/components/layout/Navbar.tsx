"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CommandPalette } from "@/components/search/CommandPalette";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Mission Base", href: "/" },
    { label: "Missions", href: "/projects" },
    { label: "Flight Log", href: "/experience" },
    { label: "Honors", href: "/achievements" },
    { label: "Systems", href: "/skills" },
    { label: "Dossier", href: "/about" },
    { label: "Personnel", href: "/resume" },
    { label: "Comms", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          scrolled
            ? "bg-[#030014]/80 backdrop-blur-xl border-b border-purple-500/10 shadow-[0_4px_30px_rgba(139,92,246,0.05)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Telemetry Strip */}
        <div className="border-b border-white/5 px-4 py-1 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse inline-block"></span>
              <span className="text-purple-300">SYS.ONLINE</span>
            </span>
            <span className="text-slate-600">|</span>
            <span className="hidden sm:inline">STATION: KJ-ORBITAL-SEC</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="text-cyan-400 font-semibold">ABB.CYBERSEC.ACTIVE</span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping inline-block"></span>
              OT.ASSESSMENT.ACTIVE
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-400 flex items-center gap-1">★ ODOO HALL OF FAME</span>
            <span className="text-cyan-400 hidden sm:inline">THM: TOP 1%</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-full border border-purple-500/30 flex items-center justify-center bg-purple-500/10 group-hover:border-purple-400/60 transition-all group-hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]">
              <span className="text-purple-300 font-bold text-sm font-mono">KJ</span>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#030014]"></div>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-white group-hover:text-purple-200 transition-colors tracking-tight">KARTAVYA JOSHI</div>
              <div className="text-[10px] font-mono text-slate-500">Cybersecurity Engineer</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 font-mono text-[11px]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link key={link.href} href={link.href}
                  className={`px-3 py-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "bg-purple-500/20 text-purple-200 border border-purple-500/30 shadow-[0_0_10px_rgba(139,92,246,0.15)]"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearchOpen(true)}
              className="btn-glass flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono">
              <Search className="w-3.5 h-3.5 text-purple-300" />
              <span className="hidden sm:inline text-slate-300">Search</span>
              <kbd className="hidden sm:inline text-[9px] text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">⌘K</kbd>
            </button>
            <a href={siteConfig.github} target="_blank" rel="noreferrer"
              className="btn-glass px-2.5 py-1.5 rounded-full text-xs font-mono text-slate-300 hover:text-purple-200 hidden sm:flex items-center gap-1.5">
              <span>GitHub</span><ExternalLink className="w-3 h-3" />
            </a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden btn-glass p-2 rounded-full">
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-purple-500/10 bg-[#030014]/95 backdrop-blur-xl">
            <div className="p-4 space-y-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-mono transition-all ${
                      active ? "bg-purple-500/15 text-purple-200 border border-purple-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
