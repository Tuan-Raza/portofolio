"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  BadgeCheck,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BackgroundCanvas } from "./BackgroundCanvas";

export function Hero() {
  const { content } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pt-40"
    >
      {/* Interactive 3D WebGL Background */}
      <BackgroundCanvas />

      {/* Subtle ambient royal/cyan gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 -z-10 h-96 w-96 rounded-full bg-royal/20 blur-[120px] dark:bg-royal/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-cyanGlow/15 blur-[120px]"
      />

      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Executive Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Status Badge */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>{content.hero.statusBadge}</span>
            </div>

            {/* Superhead */}
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal dark:text-cyanGlow">
              {content.hero.superhead}
            </p>

            {/* Headline */}
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              {content.hero.headline}
            </h1>

            {/* Sub-headline */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {content.hero.subheadlineLead}{" "}
              <strong className="font-bold text-slate-900 dark:text-white">
                {content.hero.subheadlineHighlight}
              </strong>{" "}
              {content.hero.subheadlineRest}
            </p>

            {/* Dual CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-royal/30 transition-all hover:-translate-y-0.5 hover:bg-royal-deep hover:shadow-royal/45"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={content.hero.secondaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-800 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-royal/50 hover:text-royal dark:border-[rgba(56,189,248,0.28)] dark:bg-[#0E172A]/80 dark:text-slate-100 dark:hover:border-cyanGlow dark:hover:text-cyanGlow"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span>{content.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Authority Micro-Bar */}
            <div className="mt-9 border-t border-slate-200/80 pt-6 dark:border-[rgba(56,189,248,0.14)]">
              <div className="flex flex-wrap gap-2">
                {content.hero.authorityBar.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-[rgba(56,189,248,0.16)] dark:bg-[#0E172A]/70 dark:text-slate-300"
                  >
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-royal dark:text-cyanGlow" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Framed Founder Portrait + Floating Glass Metric Chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-slate-200/90 bg-gradient-to-b from-royal/15 via-white to-slate-100 p-3 shadow-2xl dark:border-[rgba(56,189,248,0.25)] dark:from-royal/25 dark:via-[#0E172A] dark:to-[#060B18]">
              {/* Portrait Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2454] via-[#0E172A] to-[#060B18]">
                {!imgFailed ? (
                  <img
                    src="/images/raza-profile.png"
                    alt="Raza Ikhsan Al Fitrah — Founder Azaadesigns ID"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-royal to-cyanGlow font-mono text-3xl font-extrabold text-white shadow-xl shadow-royal/40">
                      RZ
                    </div>
                    <p className="text-lg font-bold text-white">
                      Raza Ikhsan Al Fitrah
                    </p>
                    <p className="mt-1 font-mono text-xs text-cyanGlow">
                      /public/images/raza-profile.png
                    </p>
                  </div>
                )}

                {/* Bottom Gradient Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060B18]/90 via-[#060B18]/40 to-transparent" />

                {/* Portrait Footer Caption */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {content.hero.portraitCaption}
                    </p>
                    <p className="font-mono text-[11px] text-cyanGlow">
                      {content.hero.portraitSubcaption}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyanGlow/30 bg-royal/30 text-cyanGlow backdrop-blur-md">
                    <Sparkles className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Chip 1: Top Left */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card absolute -left-3 top-6 z-10 flex items-center gap-3 px-3.5 py-2.5 sm:-left-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                  {content.hero.chipTopValue}
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {content.hero.chipTopLabel}
                </p>
              </div>
            </motion.div>

            {/* Floating Chip 2: Bottom Right */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="glass-card absolute -bottom-4 -right-2 z-10 flex items-center gap-3 px-3.5 py-2.5 sm:-right-6"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyanGlow/15 text-royal dark:text-cyanGlow">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                  {content.hero.chipBottomValue}
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {content.hero.chipBottomLabel}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
