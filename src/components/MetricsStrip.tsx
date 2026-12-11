"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { MetricItem } from "@/data/portfolioData";

function AnimatedCounter({
  metric,
  lang,
}: {
  metric: MetricItem;
  lang: "id" | "en";
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (metric.target === 0) {
      setValue(0);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(metric.target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(metric.target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, metric.target]);

  const formattedNumber = metric.decimals
    ? value.toFixed(metric.decimals).replace(".", lang === "id" ? "," : ".")
    : Math.round(value).toString();

  return (
    <span ref={ref} className="font-mono text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
      {metric.prefix ?? ""}
      {formattedNumber}
      {metric.suffix}
    </span>
  );
}

export function MetricsStrip() {
  const { lang, content } = useLanguage();

  return (
    <section
      aria-label={content.metrics.eyebrow}
      className="relative border-y border-slate-200/80 bg-white/60 py-12 backdrop-blur-md dark:border-[rgba(56,189,248,0.14)] dark:bg-[#0E172A]/45"
    >
      <div className="section-container">
        <p className="mb-6 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-cyanGlow/80">
          {content.metrics.eyebrow}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.metrics.items.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card glass-card-hover flex flex-col justify-between p-5"
            >
              <div className="mb-2 flex items-center justify-between">
                <AnimatedCounter metric={metric} lang={lang} />
                <span className="h-2 w-2 rounded-full bg-royal dark:bg-cyanGlow" />
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
