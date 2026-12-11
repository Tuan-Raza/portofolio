"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl, type ProjectItem } from "@/data/portfolioData";
import { ProjectMockupPreview } from "./ProjectMockupPreview";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, content } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const discussUrl = project
    ? buildWhatsAppUrl(
        lang === "id"
          ? `Halo Raza, saya baru melihat studi kasus "${project.title}" dan tertarik diskusi proyek serupa.`
          : `Hi Raza, I just reviewed your "${project.title}" case study and would love to discuss a similar build.`
      )
    : "#";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl dark:border-[rgba(56,189,248,0.25)] dark:bg-[#0E172A] sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={content.projects.modalLabels.close}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600 transition-colors hover:border-royal hover:text-royal dark:border-[rgba(56,189,248,0.2)] dark:bg-[#060B18] dark:text-slate-300 dark:hover:text-cyanGlow"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="pr-10">
              <span className="inline-flex rounded-full bg-royal/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-royal dark:text-cyanGlow">
                {project.categoryLabel}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {project.subtitle}
              </p>
            </div>

            {/* Preview */}
            <div className="mt-5">
              <ProjectMockupPreview project={project} />
            </div>

            {/* Challenge & Solution */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-[rgba(56,189,248,0.14)] dark:bg-[#060B18]/70">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-royal dark:text-cyanGlow">
                  {content.projects.modalLabels.challenge}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 dark:border-[rgba(56,189,248,0.14)] dark:bg-[#060B18]/70">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-royal dark:text-cyanGlow">
                  {content.projects.modalLabels.solution}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Measurable Impact */}
            <div className="mt-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {content.projects.modalLabels.impact}
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.impact.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {content.projects.modalLabels.techStack}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-[rgba(56,189,248,0.18)] dark:bg-[#060B18] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Links & CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-[rgba(56,189,248,0.14)]">
              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-royal hover:text-royal dark:border-[rgba(56,189,248,0.25)] dark:bg-[#060B18] dark:text-slate-200 dark:hover:border-cyanGlow dark:hover:text-cyanGlow"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              <a
                href={discussUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-royal px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-royal/25 transition-colors hover:bg-royal-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{content.projects.modalLabels.discussProject}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
