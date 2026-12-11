"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const { lang, setLang, content } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = content.nav.links.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content.nav.links]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 py-3 shadow-sm backdrop-blur-xl dark:border-[rgba(56,189,248,0.14)] dark:bg-[#060B18]/85"
          : "bg-transparent py-4"
      }`}
    >
      <div className="section-container flex items-center justify-between gap-3">
        {/* Left Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Raza Ikhsan Al Fitrah Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-royal to-royal-deep font-mono text-xs font-bold tracking-tighter text-white shadow-lg shadow-royal/30 transition-transform duration-200 group-hover:scale-105">
            RZ
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-cyanGlow ring-2 ring-white dark:ring-[#060B18]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              Raza Ikhsan
              <span className="text-royal dark:text-cyanGlow">.</span>
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
              RAZA · AZAADESIGNS
            </span>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 px-2 py-1.5 backdrop-blur-md dark:border-[rgba(56,189,248,0.14)] dark:bg-[#0E172A]/75 lg:flex"
        >
          {content.nav.links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-royal shadow-md shadow-royal/30"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Pill Language Toggle (ID | EN) */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/90 p-1 font-mono text-xs dark:border-[rgba(56,189,248,0.2)] dark:bg-[#0E172A]/90"
          >
            <Globe className="ml-1.5 h-3.5 w-3.5 text-royal dark:text-cyanGlow" />
            {(["id", "en"] as const).map((code) => {
              const selected = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={selected}
                  className={`relative rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    selected
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lang-pill-bg"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-royal shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={content.nav.themeToggleLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-royal/40 hover:text-royal dark:border-[rgba(56,189,248,0.2)] dark:bg-[#0E172A]/80 dark:text-slate-300 dark:hover:text-cyanGlow"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Primary WhatsApp CTA */}
          <a
            href={content.nav.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-royal/25 transition-all hover:bg-royal-deep hover:shadow-royal/40 sm:inline-flex"
          >
            <span>{content.nav.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? content.nav.menuCloseLabel
                : content.nav.menuOpenLabel
            }
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 dark:border-[rgba(56,189,248,0.2)] dark:bg-[#0E172A]/80 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-[rgba(56,189,248,0.16)] dark:bg-[#060B18]/95 lg:hidden"
          >
            <div className="section-container flex flex-col gap-2 py-4">
              {content.nav.links.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-royal dark:text-slate-200 dark:hover:bg-[#0E172A] dark:hover:text-cyanGlow"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={content.nav.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-royal px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-royal/25"
              >
                <span>{content.nav.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
