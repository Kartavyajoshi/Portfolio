"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ArrowUpRight, Moon, Sun } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CommandPalette } from "@/components/search/CommandPalette";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("kj-theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      const raf = requestAnimationFrame(() => setIsDark(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "dark");
      window.localStorage.setItem("kj-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      window.localStorage.setItem("kj-theme", "light");
    }
  };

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
        className={`no-print sticky top-0 z-40 w-full border-b border-[var(--border)] transition-all duration-300 ${
          scrolled
            ? "bg-[var(--surface)]/92 backdrop-blur-md shadow-sm"
            : "bg-[var(--bg)]/85 backdrop-blur-sm"
        }`}
      >
        {/* Clean Factual Status Strip */}
        <div className="border-b border-[var(--border)] px-4 sm:px-6 bg-[var(--surface-subtle)]/60">
          <div className="max-w-7xl mx-auto h-8 flex items-center justify-between text-[11px] font-medium text-[var(--ink-secondary)]">
            <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap">
              <span className="flex items-center gap-1.5 text-[var(--ink)] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[var(--success)] inline-block" />
                <span>ABB Cybersecurity Intern · OT &amp; IT Assessment</span>
              </span>
              <span className="hidden md:inline text-[var(--border-strong)]">|</span>
              <span className="hidden md:inline">M.Tech Cyber Security · NFSU (8.95 CPI)</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[var(--gold)] font-semibold">Odoo Security Hall of Fame</span>
              <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
              <span className="hidden sm:inline text-[var(--accent)] font-medium">TryHackMe Top 1%</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center font-semibold text-sm shadow-sm group-hover:scale-105 transition-transform">
              KJ
            </div>
            <div className="leading-tight">
              <div className="text-sm sm:text-base font-bold text-[var(--ink)] tracking-tight">
                Kartavya Joshi
              </div>
              <div className="text-xs text-[var(--ink-muted)] hidden sm:block">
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
                  className={`px-3 py-2 rounded-lg transition-colors relative ${
                    active
                      ? "text-[var(--accent)] bg-[var(--accent-soft)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]"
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
              <Search className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to night space mode"}
              title={isDark ? "Switch to Clean Light Mode" : "Switch to Night Observatory Mode"}
              className="btn-secondary p-2 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 animate-tab-enter">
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
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold"
                        : "text-[var(--ink-secondary)] border-transparent hover:bg-[var(--surface-subtle)]"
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
