"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Palette, TrendingUp, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { SkillCategory } from "@/data/portfolioData";

const iconMap: Record<SkillCategory["icon"], React.ReactNode> = {
  code: <Code2 className="h-5 w-5" />,
  cpu: <Cpu className="h-5 w-5" />,
  palette: <Palette className="h-5 w-5" />,
  trending: <TrendingUp className="h-5 w-5" />,
};

export function SkillsMatrix() {
  const { content } = useLanguage();

  return (
    <section
      id="skills"
      className="relative border-y border-slate-200/70 bg-slate-100/50 py-20 dark:border-[rgba(56,189,248,0.12)] dark:bg-[#091124]/60 sm:py-28"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-3xl"
        >
          <p className="section-eyebrow mb-3">
            <Layers className="h-3.5 w-3.5" />
            <span>{content.skills.eyebrow}</span>
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {content.skills.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            {content.skills.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {content.skills.categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover group p-6 sm:p-7"
            >
              <div className="mb-4 flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal/20 to-cyanGlow/20 text-royal ring-1 ring-royal/20 transition-transform duration-300 group-hover:scale-105 dark:text-cyanGlow dark:ring-cyanGlow/25">
                  {iconMap[cat.icon]}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200/90 bg-white/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-royal/50 hover:text-royal dark:border-[rgba(56,189,248,0.18)] dark:bg-[#060B18]/75 dark:text-slate-200 dark:hover:border-cyanGlow/50 dark:hover:text-cyanGlow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
