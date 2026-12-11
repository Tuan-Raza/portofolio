"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Compass,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { TimelineTabId } from "@/data/portfolioData";

export function AboutBento() {
  const { content } = useLanguage();
  const [activeTab, setActiveTab] = useState<TimelineTabId>("work");

  const filteredTimeline = content.about.timelineEntries.filter(
    (entry) => entry.tab === activeTab
  );

  const tabIcons: Record<TimelineTabId, React.ReactNode> = {
    work: <Briefcase className="h-3.5 w-3.5" />,
    leadership: <Users className="h-3.5 w-3.5" />,
    education: <GraduationCap className="h-3.5 w-3.5" />,
  };

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-3xl"
        >
          <p className="section-eyebrow mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{content.about.eyebrow}</span>
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {content.about.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            {content.about.subtitle}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Executive Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-hover flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {content.about.storyTitle}
                </h3>
                <span className="rounded-full border border-royal/30 bg-royal/10 px-3 py-1 font-mono text-xs font-semibold text-royal dark:text-cyanGlow">
                  {content.about.storyBadge}
                </span>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {content.about.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-[rgba(56,189,248,0.14)]">
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                STTI Sony Sugema · S1 TI
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                MA Nurul Hasby · Alumni
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                SEMA Kominfo Lead
              </span>
            </div>
          </motion.div>

          {/* Card 2: Core Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card glass-card-hover p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/15 text-royal dark:text-cyanGlow">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {content.about.philosophyTitle}
                </h3>
              </div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
                {content.about.philosophyBadge}
              </span>
            </div>

            <div className="space-y-4">
              {content.about.philosophyPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[rgba(56,189,248,0.12)] dark:bg-[#060B18]/60"
                >
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Vision & Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card glass-card-hover flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-royal dark:text-cyanGlow">
                  <Compass className="h-4 w-4" />
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest">
                    {content.about.visionTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
                  {content.about.visionText}
                </p>
              </div>

              <div className="border-t border-slate-200/80 pt-5 dark:border-[rgba(56,189,248,0.14)]">
                <div className="mb-3 flex items-center gap-2 text-gold">
                  <Target className="h-4 w-4" />
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest">
                    {content.about.missionTitle}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {content.about.missionItems.map((mission, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-royal/15 font-mono text-[11px] font-bold text-royal dark:text-cyanGlow">
                        0{index + 1}
                      </span>
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Interactive Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="glass-card glass-card-hover p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {content.about.timelineTitle}
              </h3>

              {/* Interactive Timeline Tabs */}
              <div
                role="tablist"
                aria-label={content.about.timelineTitle}
                className="inline-flex rounded-xl border border-slate-200/90 bg-slate-100/90 p-1 dark:border-[rgba(56,189,248,0.16)] dark:bg-[#060B18]/80"
              >
                {(["work", "leadership", "education"] as const).map((tab) => {
                  const selected = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab)}
                      className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="timeline-tab-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-royal shadow-sm"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        {tabIcons[tab]}
                        {content.about.timelineTabs[tab]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline Items */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="relative space-y-5 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-slate-200 dark:before:bg-[rgba(56,189,248,0.2)]"
              >
                {filteredTimeline.map((item) => (
                  <div key={item.id} className="relative pl-8">
                    <span className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-royal bg-white dark:border-cyanGlow dark:bg-[#060B18]">
                      <span className="h-2 w-2 rounded-full bg-royal dark:bg-cyanGlow" />
                    </span>

                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[rgba(56,189,248,0.12)] dark:bg-[#060B18]/55">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                          {item.role}
                        </h4>
                        <span className="rounded-md bg-royal/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-royal dark:text-cyanGlow">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-royal dark:text-cyanGlow/90">
                        {item.organization}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
