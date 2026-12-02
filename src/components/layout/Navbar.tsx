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
        className={`no-print sticky top-0 z-40 w-full border-b border-white/[0.07] transition-all duration-300 ${
          scrolled
            ? "bg-[#040815]/92 backdrop-blur-xl shadow-lg"
            : "bg-[#030612]/60 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-7 h-7 rounded-md border border-white/20 bg-white/[0.05] text-white flex items-center justify-center font-mono font-semibold text-xs group-hover:border-white/40 transition-colors">
              KJ
            </div>
            <div className="leading-tight flex items-baseline gap-2.5">
              <span className="text-sm font-semibold text-white tracking-tight">
                Kartavya Joshi
              </span>
              <span className="text-[11px] font-mono text-slate-400 hidden xl:inline">
                / OT &amp; VAPT
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-4 transition-colors ${
                    active ? "text-white font-semibold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search portfolio"
              className="btn-secondary flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline text-slate-300">Search</span>
              <kbd className="hidden md:inline-block font-mono text-[10px] text-slate-400 border border-white/10 px-1 rounded">
                ⌘K
              </kbd>
            </button>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="btn-solid hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold"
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
