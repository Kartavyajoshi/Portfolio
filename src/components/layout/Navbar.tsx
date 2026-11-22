"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Terminal, Menu, X, Shield, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CommandPalette } from "@/components/search/CommandPalette";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { num: "0", label: "overview", href: "/" },
    { num: "1", label: "projects", href: "/projects" },
    { num: "2", label: "experience", href: "/experience" },
    { num: "3", label: "achievements", href: "/achievements" },
    { num: "4", label: "skills", href: "/skills" },
    { num: "5", label: "resume", href: "/resume" },
    { num: "6", label: "contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-black font-mono text-xs">
        {/* Tmux Session Header Strip */}
        <div className="border-b border-neutral-900 bg-neutral-950 px-3 py-1 flex items-center justify-between text-[11px] text-neutral-500">
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 inline-block animate-pulse"></span>
              SESSION: KJ-OFFENSIVE
            </span>
            <span className="hidden sm:inline text-neutral-700">|</span>
            <span className="hidden sm:inline text-neutral-400">USER: kartavya@nfsu</span>
            <span className="hidden md:inline text-neutral-700">|</span>
            <span className="hidden md:inline text-neutral-400">ROLE: Cybersecurity Intern @ ABB</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-400 hidden sm:inline">[ODOO: HALL_OF_FAME]</span>
            <span className="text-cyan-400 hidden sm:inline">[THM: TOP 1%]</span>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>gh/kartavyajoshi</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>

        {/* Main Workstation Navigation & Tabs */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-12 flex items-center justify-between">
          {/* Identity Prompt */}
          <Link href="/" className="flex items-center gap-2 text-white font-bold tracking-tight hover:text-emerald-400 transition-colors shrink-0">
            <span className="text-emerald-400">#</span>
            <span>KARTAVYA_JOSHI</span>
          </Link>

          {/* Tmux Window Tabs (Desktop) */}
          <nav className="hidden lg:flex items-center gap-0.5 text-xs">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-1 transition-colors border-r border-neutral-900 flex items-center gap-1.5 ${
                    active
                      ? "bg-emerald-400 text-black font-bold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <span className={active ? "text-neutral-900" : "text-neutral-600"}>{link.num}:</span>
                  <span>{link.label}</span>
                  {active && <span className="text-[10px]">*</span>}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Search / Command Palette */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white transition-colors text-xs"
              aria-label="Search"
            >
              <Search className="w-3 h-3 text-emerald-400" />
              <span className="hidden sm:inline">FIND</span>
              <span className="text-[10px] text-neutral-500">[Ctrl+K]</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Window Tabs Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-800 bg-black p-3 space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-1.5 text-xs ${
                    active
                      ? "bg-emerald-400 text-black font-bold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  {link.num}:{link.label} {active && "*"}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Global Command Palette */}
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
