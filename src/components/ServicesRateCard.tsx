"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Briefcase,
  Check,
  Globe,
  GraduationCap,
  MessageCircle,
  Star,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, type ServicePillar } from "@/data/portfolioData";
import { TiltCard } from "./TiltCard";

const pillarIcons: Record<ServicePillar["icon"], React.ReactNode> = {
  globe: <Globe className="h-5 w-5" />,
  bot: <Bot className="h-5 w-5" />,
  graduation: <GraduationCap className="h-5 w-5" />,
};

export function ServicesRateCard() {
  const { content } = useLanguage();

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-3xl"
        >
          <p className="section-eyebrow mb-3">
            <Briefcase className="h-3.5 w-3.5" />
            <span>{content.services.eyebrow}</span>
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {content.services.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            {content.services.subtitle}
          </p>
        </motion.div>

        <div className="space-y-12">
          {content.services.pillars.map((pillar) => (
            <div key={pillar.id} className="space-y-5">
              {/* Pillar Heading */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal/15 text-royal ring-1 ring-royal/25 dark:text-cyanGlow dark:ring-cyanGlow/25">
                  {pillarIcons[pillar.icon]}
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>

              {/* Tier Cards */}
              <div
                className={`grid grid-cols-1 gap-6 ${
                  pillar.tiers.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {pillar.tiers.map((tier) => (
                  <TiltCard key={tier.name} className="h-full">
                    <div
                      className={`glass-card glass-card-hover relative flex h-full flex-col justify-between p-6 ${
                        tier.isBestValue
                          ? "border-gold/50 ring-1 ring-gold/40 dark:border-gold/50"
                          : ""
                      }`}
                    >
                      <div>
                        {/* Badge */}
                        <div className="mb-4 flex items-center justify-between gap-2">
                          {tier.badge && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                                tier.isBestValue
                                  ? "bg-gold/15 text-amber-600 dark:text-gold"
                                  : "bg-royal/10 text-royal dark:text-cyanGlow"
                              }`}
                            >
                              {tier.isBestValue && (
                                <Star className="h-3 w-3 fill-current" />
                              )}
                              {tier.badge}
                            </span>
                          )}
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                          {tier.name}
                        </h4>

                        {/* Pricing */}
                        <div className="mt-3 flex flex-wrap items-baseline gap-2">
                          <span className="font-mono text-xl font-extrabold text-royal dark:text-cyanGlow sm:text-2xl">
                            {tier.price}
                          </span>
                          {tier.originalPrice && (
                            <span className="font-mono text-xs text-slate-400 line-through">
                              {tier.originalPrice}
                            </span>
                          )}
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                          {tier.description}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-[rgba(56,189,248,0.12)]">
                          {tier.features.map((feat, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 sm:text-sm"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={buildWhatsAppUrl(tier.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                          tier.isBestValue
                            ? "bg-gradient-to-r from-royal to-royal-deep text-white shadow-lg shadow-royal/30 hover:brightness-110"
                            : "border border-slate-300 bg-white text-slate-800 hover:border-royal hover:bg-royal hover:text-white dark:border-[rgba(56,189,248,0.25)] dark:bg-[#060B18] dark:text-slate-100 dark:hover:border-royal dark:hover:bg-royal"
                        }`}
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{tier.ctaLabel}</span>
                      </a>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
