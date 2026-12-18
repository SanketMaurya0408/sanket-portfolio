"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  Film,
  Github,
  Layers,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import { FEATURED_PROJECTS, ProjectItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useEscapeKey } from "@/hooks/useEscapeKey";

function getProjectIcon(id: string) {
  if (id === "mr-friday-ai") return Bot;
  if (id === "unknown-ai") return ShieldCheck;
  return Film;
}

function getAccentStyles(accent: ProjectItem["accent"]) {
  if (accent === "violet") {
    return {
      spotlight: "violet" as const,
      topLine: "from-transparent via-violet-400/60 to-transparent",
      iconWrap: "border-violet-400/30 bg-violet-500/15 text-violet-300",
      dot: "bg-violet-400",
      num: "text-violet-300",
      check: "text-violet-400",
      action: "text-violet-300 hover:text-violet-200",
    };
  }
  if (accent === "teal") {
    return {
      spotlight: "blue" as const,
      topLine: "from-transparent via-teal-400/60 to-transparent",
      iconWrap: "border-teal-400/30 bg-teal-500/15 text-teal-300",
      dot: "bg-teal-400",
      num: "text-teal-300",
      check: "text-teal-400",
      action: "text-teal-300 hover:text-teal-200",
    };
  }
  return {
    spotlight: "blue" as const,
    topLine: "from-transparent via-blue-400/60 to-transparent",
    iconWrap: "border-blue-400/30 bg-blue-500/15 text-blue-300",
    dot: "bg-blue-400",
    num: "text-blue-300",
    check: "text-blue-400",
    action: "text-blue-300 hover:text-blue-200",
  };
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  useEscapeKey(closeModal, Boolean(selectedProject));

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="Selected Projects"
        title="Applied ML systems & AI desktop assistants built from scratch."
        description="Production-minded repositories spanning content-based recommendations, Gemini Live voice assistants, and local-first desktop agents with safety gates."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {FEATURED_PROJECTS.map((project, index) => {
          const styles = getAccentStyles(project.accent);
          const Icon = getProjectIcon(project.id);
          const spanFull = FEATURED_PROJECTS.length === 3 && index === 2;

          return (
            <Reveal
              key={project.id}
              delay={index * 0.08}
              className={`min-w-0 ${spanFull ? "lg:col-span-2" : ""}`}
            >
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22 }}
                className="h-full"
              >
                <SpotlightCard
                  accent={styles.spotlight}
                  className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
                >
                  {/* Top subtle specular accent */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${styles.topLine}`}
                  />

                  <div className={spanFull ? "grid gap-8 lg:grid-cols-12 lg:items-start" : ""}>
                    <div className={spanFull ? "lg:col-span-7" : ""}>
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${styles.iconWrap}`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                            {project.category}
                          </span>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      {/* Visual architecture pipeline strip */}
                      <div className="mt-5 rounded-2xl border border-white/[0.07] bg-[#080b12]/85 p-3.5">
                        <div className="flex items-center justify-between gap-2 pb-2.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                            System Architecture
                          </span>
                          <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {project.pipeline.map((stage, stageIdx) => (
                            <div
                              key={stage.label}
                              className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
                            >
                              <span className={`block font-mono text-[10px] ${styles.num}`}>
                                0{stageIdx + 1}
                              </span>
                              <span className="mt-0.5 block text-[11px] font-medium leading-snug text-slate-200">
                                {stage.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="mt-5 text-base font-medium text-slate-100">
                        {project.description}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#99a5bd]">
                        {project.architectureSummary}
                      </p>
                    </div>

                    <div className={spanFull ? "lg:col-span-5 lg:pt-1" : ""}>
                      {/* Feature checklist */}
                      <ul
                        className={`grid gap-2 ${
                          spanFull ? "mt-2 sm:grid-cols-2 lg:grid-cols-1" : "mt-5 sm:grid-cols-2"
                        }`}
                      >
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs text-slate-300 sm:text-[13px]"
                          >
                            <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${styles.check}`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technology pills */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="mt-7 flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.14] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub Repo
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>

                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-400/35 bg-gradient-to-r from-teal-600 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_-10px_rgba(45,212,191,0.5)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                        >
                          Live Demo
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span
                          title="Run locally from the GitHub repository"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/15 bg-white/[0.015] px-3 py-2 font-mono text-[11px] text-slate-400"
                        >
                          <Lock className="h-3 w-3 text-slate-500" />
                          {project.demoPlaceholderLabel}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setSelectedProject(project);
                      }}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${styles.action}`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Inspect System Flow
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </motion.article>
            </Reveal>
          );
        })}
      </div>

      {/* Interactive System Architecture Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300">
                    Architecture Flow &middot; {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070a12]">
                <Image
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} architecture schematic`}
                  width={640}
                  height={240}
                  unoptimized
                  className="h-auto w-full object-contain"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedProject.architectureSummary}
              </p>

              <div className="mt-6 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Execution Pipeline
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedProject.pipeline.map((stage, stageIdx) => (
                    <div
                      key={stage.label}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-500/20 font-mono text-xs font-semibold text-teal-300">
                          {stageIdx + 1}
                        </span>
                        <h4 className="font-display text-sm font-semibold text-white">
                          {stage.label}
                        </h4>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                  >
                    <Github className="h-4 w-4" />
                    {selectedProject.repoLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  {selectedProject.demoUrl ? (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-teal-400/35 bg-teal-500/15 px-3.5 py-2 text-xs font-semibold text-teal-200 hover:bg-teal-500/25"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
