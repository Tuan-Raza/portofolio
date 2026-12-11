"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CertCategoryId } from "@/data/portfolioData";

const certFilterOrder: CertCategoryId[] = [
  "all",
  "ai-cloud",
  "design-media",
  "leadership-academic",
];

export function CertificationsGrid() {
  const { content } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CertCategoryId>("all");

  const filteredCerts =
    activeFilter === "all"
      ? content.certifications.items
      : content.certifications.items.filter((c) => c.category === activeFilter);

  return (
    <section
      id="certifications"
      className="relative border-y border-slate-200/70 bg-slate-100/50 py-20 dark:border-[rgba(56,189,248,0.12)] dark:bg-[#091124]/60 sm:py-28"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3">
              <Award className="h-3.5 w-3.5" />
              <span>{content.certifications.eyebrow}</span>
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {content.certifications.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {content.certifications.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Certification Filters"
            className="flex flex-wrap gap-2"
          >
            {certFilterOrder.map((catId) => {
              const selected = activeFilter === catId;
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(catId)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selected
                      ? "bg-royal text-white shadow-md shadow-royal/30"
                      : "border border-slate-200/90 bg-white/80 text-slate-600 hover:border-royal/40 hover:text-royal dark:border-[rgba(56,189,248,0.18)] dark:bg-[#0E172A]/80 dark:text-slate-300 dark:hover:text-cyanGlow"
                  }`}
                >
                  {content.certifications.filters[catId]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24 }}
                className={`glass-card glass-card-hover flex flex-col justify-between p-5 ${
                  cert.highlight
                    ? "ring-1 ring-gold/35 dark:border-gold/35"
                    : ""
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-royal/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-royal dark:text-cyanGlow">
                      {cert.highlight ? (
                        <ShieldCheck className="h-3 w-3 text-gold" />
                      ) : (
                        <BadgeCheck className="h-3 w-3" />
                      )}
                      {cert.categoryLabel}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold leading-snug text-slate-900 dark:text-white sm:text-base">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                </div>

                {(cert.verificationCode || cert.link) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-[rgba(56,189,248,0.12)]">
                    {cert.verificationCode && (
                      <span className="break-all rounded-md border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-[10px] font-semibold text-slate-700 dark:border-[rgba(56,189,248,0.2)] dark:bg-[#060B18] dark:text-cyanGlow">
                        {content.certifications.verificationLabel}:{" "}
                        {cert.verificationCode}
                      </span>
                    )}
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:underline dark:text-cyanGlow"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
