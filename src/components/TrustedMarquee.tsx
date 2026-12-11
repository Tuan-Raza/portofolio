"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function TrustedMarquee() {
  const { content } = useLanguage();
  const items = content.marquee.institutions;

  return (
    <section
      aria-label={content.marquee.eyebrow}
      className="relative overflow-hidden border-y border-slate-200/80 bg-white/70 py-10 dark:border-[rgba(56,189,248,0.14)] dark:bg-[#0E172A]/50"
    >
      <div className="section-container mb-6 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-cyanGlow/80">
          {content.marquee.eyebrow}
        </p>
      </div>

      {/* Edge fade masks */}
      <div className="relative flex overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent dark:from-[#060B18] sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#060B18] sm:w-28"
        />

        <div className="flex w-max animate-marquee items-center gap-4">
          {[...items, ...items].map((institution, index) => (
            <div
              key={`${institution}-${index}`}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm dark:border-[rgba(56,189,248,0.18)] dark:bg-[#060B18]/85 dark:text-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-royal dark:bg-cyanGlow" />
              <span className="whitespace-nowrap">{institution}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
