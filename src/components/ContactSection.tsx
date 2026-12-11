"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Globe,
  Mail,
  MessageCircle,
  Send,
  Share2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, type OfficialLink } from "@/data/portfolioData";

const linkIcons: Record<OfficialLink["category"], React.ReactNode> = {
  direct: <MessageCircle className="h-4 w-4" />,
  platform: <Globe className="h-4 w-4" />,
  social: <Share2 className="h-4 w-4" />,
  academic: <BookOpen className="h-4 w-4" />,
};

export function ContactSection() {
  const { lang, content } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(content.contact.topics[0] ?? "");
  const [message, setMessage] = useState("");

  // Keep selected topic synchronized when switching ID <-> EN
  useEffect(() => {
    setTopic(content.contact.topics[0] ?? "");
  }, [lang, content.contact.topics]);

  const composeFormattedMessage = () => {
    if (lang === "id") {
      return [
        "Halo Raza Ikhsan Al Fitrah,",
        `Nama: ${name || "-"}`,
        `Email: ${email || "-"}`,
        `Topik: ${topic}`,
        `Pesan: ${message || "Saya ingin berdiskusi lebih lanjut."}`,
      ].join("\n");
    }
    return [
      "Hi Raza Ikhsan Al Fitrah,",
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Topic: ${topic}`,
      `Message: ${message || "I would love to discuss a potential collaboration."}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(composeFormattedMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const mailtoHref = `mailto:azaadesigns.id@gmail.com?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${topic}`
  )}&body=${encodeURIComponent(composeFormattedMessage())}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-3xl"
        >
          <p className="section-eyebrow mb-3">
            <Send className="h-3.5 w-3.5" />
            <span>{content.contact.eyebrow}</span>
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {content.contact.headline}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            {content.contact.subtext}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {content.contact.formTitle}
            </h3>

            <form onSubmit={handleWhatsAppSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {content.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={content.contact.namePlaceholder}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20 dark:border-[rgba(56,189,248,0.2)] dark:bg-[#060B18] dark:text-white dark:focus:border-cyanGlow"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {content.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={content.contact.emailPlaceholder}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20 dark:border-[rgba(56,189,248,0.2)] dark:bg-[#060B18] dark:text-white dark:focus:border-cyanGlow"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {content.contact.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20 dark:border-[rgba(56,189,248,0.2)] dark:bg-[#060B18] dark:text-white dark:focus:border-cyanGlow"
                >
                  {content.contact.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {content.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={content.contact.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20 dark:border-[rgba(56,189,248,0.2)] dark:bg-[#060B18] dark:text-white dark:focus:border-cyanGlow"
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-bold text-white shadow-lg shadow-royal/25 transition-all hover:bg-royal-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{content.contact.submitWhatsappLabel}</span>
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-royal hover:text-royal dark:border-[rgba(56,189,248,0.25)] dark:bg-[#060B18] dark:text-slate-200 dark:hover:border-cyanGlow dark:hover:text-cyanGlow"
                >
                  <Mail className="h-4 w-4" />
                  <span>{content.contact.submitEmailLabel}</span>
                </a>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {content.contact.formNote}
              </p>
            </form>
          </motion.div>

          {/* Verified Official Links Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {content.contact.linksTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              {content.contact.linksSubtitle}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {content.contact.officialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    item.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/75 px-3.5 py-2.5 transition-all hover:border-royal/50 hover:bg-white dark:border-[rgba(56,189,248,0.14)] dark:bg-[#060B18]/70 dark:hover:border-cyanGlow/45 dark:hover:bg-[#0E172A]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-royal/10 text-royal dark:text-cyanGlow">
                      {linkIcons[item.category]}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal dark:group-hover:text-cyanGlow" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
