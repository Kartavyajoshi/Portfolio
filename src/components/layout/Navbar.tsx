"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CommandPalette } from "@/components/search/CommandPalette";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { label: "Overview", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Recognition", href: "/achievements" },
    { label: "Skills", href: "/skills" },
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
      <header
        className={`no-print sticky top-0 z-40 w-full border-b border-white/[0.08] transition-all duration-300 ${
          scrolled
            ? "bg-[#050a18]/90 backdrop-blur-xl shadow-lg"
            : "bg-[#030612]/70 backdrop-blur-md"
        }`}
      >
        {/* Clean Status Bar */}
        <div className="border-b border-white/[0.06] px-4 sm:px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto h-8 flex items-center justify-between text-[11px] font-medium text-slate-300">
            <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap">
              <span className="flex items-center gap-1.5 text-white font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                <span>ABB Cybersecurity Intern · OT &amp; IT Assessment</span>
              </span>
              <span className="hidden md:inline text-white/20">|</span>
              <span className="hidden md:inline text-slate-400">M.Tech Cyber Security · NFSU (8.95 CPI)</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-amber-400 font-semibold">Odoo Security Hall of Fame</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="hidden sm:inline text-sky-400 font-medium">TryHackMe Top 1%</span>
            </div>
          </div>
        </div>

        {/* Navigation Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-sky-400 text-[#030612] flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
              KJ
            </div>
            <div className="leading-tight">
              <div className="text-sm sm:text-base font-bold text-white tracking-tight">
                Kartavya Joshi
              </div>
              <div className="text-xs text-slate-400 hidden sm:block">
                Offensive Security &amp; OT Assessment
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    active
                      ? "text-sky-300 bg-sky-400/15 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search portfolio"
              className="btn-secondary flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="btn-solid hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden btn-secondary p-2 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#050a18]/95 backdrop-blur-xl px-4 py-3 animate-tab-enter">
            <div className="grid grid-cols-2 gap-1.5 text-sm font-medium">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg border transition-colors ${
                      active
                        ? "bg-sky-400/15 text-sky-300 border-sky-400/30 font-semibold"
                        : "text-slate-300 border-transparent hover:bg-white/[0.06]"
                    }`}
                  >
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
