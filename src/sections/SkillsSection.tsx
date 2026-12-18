"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, Code2, Eye, Layers, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, SkillCategory } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";

type FilterValue = "all" | SkillCategory["id"];

const CATEGORY_ICONS: Record<SkillCategory["id"], typeof Code2> = {
  programming: Code2,
  "ml-data": BrainCircuit,
  "ai-vision": Eye,
  frameworks: Layers,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const hasLearningItems = SKILL_CATEGORIES.some((cat) =>
    cat.items.some((item) => item.status === "Learning")
  );

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A focused stack across ML, computer vision, and AI application engineering."
          description="Languages, libraries, APIs, and tools used across recommendation systems, voice-first assistants, and desktop agents."
        />

        {hasLearningItems ? (
          <Reveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] text-amber-300">
                Learning
              </span>
              <span>indicates active exploration</span>
            </p>
          </Reveal>
        ) : null}
      </div>

      {/* Category Filter Tabs */}
      <Reveal className="mt-8">
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="inline-flex flex-wrap gap-1 rounded-2xl border border-white/10 bg-[#0b0e15]/90 p-1.5"
        >
          <button
            id="skills-tab-all"
            role="tab"
            type="button"
            aria-selected={activeFilter === "all"}
            aria-controls="skills-tabpanel"
            onClick={() => setActiveFilter("all")}
            className={`relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
              activeFilter === "all" ? "text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeFilter === "all" ? (
              <motion.span
                layoutId="skills-tab-pill"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-xl border border-white/15 bg-gradient-to-r from-teal-500/30 to-indigo-500/30"
              />
            ) : null}
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              id={`skills-tab-${category.id}`}
              role="tab"
              type="button"
              aria-selected={activeFilter === category.id}
              aria-controls="skills-tabpanel"
              onClick={() => setActiveFilter(category.id)}
              className={`relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                activeFilter === category.id ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {activeFilter === category.id ? (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl border border-white/15 bg-gradient-to-r from-teal-500/30 to-indigo-500/30"
                />
              ) : null}
              {category.title}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Skills Grid */}
      <motion.div
        id="skills-tabpanel"
        role="tabpanel"
        aria-labelledby={`skills-tab-${activeFilter}`}
        layout
        className={`mt-8 grid gap-6 ${
          visibleCategories.length === 1 ? "grid-cols-1" : "md:grid-cols-2"
        }`}
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isViolet = catIdx % 2 === 1;
            const spanFull = activeFilter === "all" && category.id === "tools";
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24 }}
                className={`min-w-0 ${spanFull ? "md:col-span-2" : ""}`}
              >
                <SpotlightCard
                  accent={isViolet ? "violet" : "blue"}
                  className="h-full rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex items-center gap-3.5 border-b border-white/[0.08] pb-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isViolet
                          ? "border-indigo-400/25 bg-indigo-500/10 text-indigo-300"
                          : "border-teal-400/25 bg-teal-500/10 text-teal-300"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#99a5bd]">{category.subtitle}</p>
                    </div>
                  </div>

                  <div
                    className={`mt-5 grid gap-3 ${
                      spanFull ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
                    }`}
                  >
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-sm text-slate-100">
                            {skill.name}
                          </span>
                          {skill.status === "Learning" ? (
                            <span className="shrink-0 rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-300">
                              Learning
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#929eb7]">
                          {skill.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
