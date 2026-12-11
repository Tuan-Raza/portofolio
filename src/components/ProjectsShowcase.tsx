"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectCategoryId, ProjectItem } from "@/data/portfolioData";
import { TiltCard } from "./TiltCard";
import { ProjectMockupPreview } from "./ProjectMockupPreview";
import { ProjectModal } from "./ProjectModal";

const filterOrder: ProjectCategoryId[] = [
  "all",
  "techpreneur",
  "web",
  "ai",
  "affiliate",
  "trainer",
];

export function ProjectsShowcase() {
  const { content } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryId>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? content.projects.items
      : content.projects.items.filter((p) => p.category === activeFilter);

  // Resolve selected project from current language content so switching ID/EN while modal is open translates instantly!
  const selectedProject: ProjectItem | null = selectedProjectId
    ? content.projects.items.find((p) => p.id === selectedProjectId) ?? null
    : null;

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3">
              <FolderKanban className="h-3.5 w-3.5" />
              <span>{content.projects.eyebrow}</span>
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {content.projects.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {content.projects.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Project Category Filters"
            className="flex flex-wrap gap-2"
          >
            {filterOrder.map((catId) => {
              const isSelected = activeFilter === catId;
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(catId)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-royal text-white shadow-md shadow-royal/30"
                      : "border border-slate-200/90 bg-white/80 text-slate-600 hover:border-royal/40 hover:text-royal dark:border-[rgba(56,189,248,0.18)] dark:bg-[#0E172A]/80 dark:text-slate-300 dark:hover:text-cyanGlow"
                  }`}
                >
                  {content.projects.filters[catId]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <TiltCard className="h-full">
                  <article
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProjectId(project.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${project.title} — ${content.projects.viewCaseStudyLabel}`}
                    className="glass-card glass-card-hover group flex h-full cursor-pointer flex-col justify-between p-5 focus:outline-none focus:ring-2 focus:ring-royal"
                  >
                    <div>
                      <ProjectMockupPreview project={project} />

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="rounded-md bg-royal/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-royal dark:text-cyanGlow">
                          {project.categoryLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-royal dark:text-white dark:group-hover:text-cyanGlow sm:text-lg">
                        {project.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-[rgba(56,189,248,0.12)]">
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-[#060B18] dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:bg-[#060B18] dark:text-slate-400">
                            +{project.stack.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs font-bold text-royal dark:text-cyanGlow">
                        <span>{content.projects.viewCaseStudyLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
