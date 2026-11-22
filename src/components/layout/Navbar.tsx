"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Shield, 
  Terminal, 
  Search, 
  Menu, 
  X, 
  ExternalLink,
  FolderGit2
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CommandPalette } from "@/components/search/CommandPalette";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Skills", href: "/skills" },
    { label: "Achievements", href: "/achievements" },
    { label: "About", href: "/about" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#1b2537] bg-[#080b12]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Identity */}
          <Link 
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400 group-hover:scale-105 transition-all shadow-[0_0_12px_rgba(16,185,129,0.15)]">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold tracking-tight text-neutral-100 group-hover:text-emerald-400 transition-colors">
                  KARTAVYA JOSHI
                </span>
                <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1"></span>
                  CYBERSECURITY
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-mono hidden sm:block">
                VAPT • Penetration Testing • Malware Analysis
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-mono text-xs">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-md transition-colors ${
                    active
                      ? "text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 shadow-[0_0_8px_rgba(16,185,129,0.1)]"
                      : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            {/* Command Palette Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#0e1422] border border-[#23324d] hover:border-emerald-500/40 text-neutral-400 hover:text-neutral-200 transition-colors text-xs font-mono"
              aria-label="Search"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-neutral-800/80 rounded border border-neutral-700 text-neutral-400">
                Ctrl K
              </kbd>
            </button>

            {/* GitHub Profile Link */}
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e1422] border border-[#23324d] hover:border-neutral-600 text-neutral-300 hover:text-white transition-colors text-xs font-mono"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#0e1422] border border-[#23324d] text-neutral-400 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#1b2537] bg-[#0a0e18] px-4 pt-3 pb-5 space-y-1 font-mono text-sm">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md ${
                    active
                      ? "text-emerald-400 bg-emerald-950/40 border border-emerald-500/30"
                      : "text-neutral-300 hover:bg-neutral-800/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-neutral-400 hover:text-cyan-400"
              >
                <FolderGit2 className="w-4 h-4 text-cyan-400" />
                <span>GitHub @kartavyajoshi</span>
              </a>
              <span className="text-[11px] text-amber-400 font-mono">
                Odoo Hall of Fame
              </span>
            </div>
          </div>
        )}
      </header>

      {/* Global Command Palette */}
      <CommandPalette 
        isOpen={searchOpen} 
        onClose={() => setSearchOpen(false)} 
      />
    </>
  );
}
