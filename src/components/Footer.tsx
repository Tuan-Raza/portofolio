"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-slate-200/80 bg-white/80 py-8 dark:border-[rgba(56,189,248,0.14)] dark:bg-[#060B18]">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-center text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-left">
          {content.footer.copyright}
        </p>

        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-100/80 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-royal hover:text-royal dark:border-[rgba(56,189,248,0.2)] dark:bg-[#0E172A] dark:text-slate-300 dark:hover:border-cyanGlow dark:hover:text-cyanGlow"
        >
          <span>{content.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
