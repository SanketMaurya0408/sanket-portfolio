"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
  Layers,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { ABOUT_NARRATIVE, INTEREST_AREAS, InterestItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";

const ICON_MAP: Record<InterestItem["icon"], typeof Brain> = {
  brain: Brain,
  cpu: Cpu,
  layers: Layers,
  terminal: Terminal,
  workflow: Workflow,
  shield: ShieldCheck,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="About Me"
        title="Engineering intelligent software from model to interface."
        description="Computer Science undergraduate focused on recommendation systems, Gemini-powered voice assistants, browser automation, and safe agent workflows."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Narrative card */}
        <Reveal className="min-w-0 lg:col-span-5">
          <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                Professional Summary
              </p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {ABOUT_NARRATIVE.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <p className="mt-8 border-t border-white/[0.08] pt-5 font-mono text-xs leading-relaxed text-slate-400">
              Focused on reliable ML pipelines, voice-first desktop assistants, and permission-checked agent automation.
            </p>
          </SpotlightCard>
        </Reveal>

        {/* 6 Core Interests Grid */}
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
          {INTEREST_AREAS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const isViolet = idx % 2 === 1;
            return (
              <Reveal key={item.title} delay={idx * 0.04} className="min-w-0">
                <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="h-full">
                  <SpotlightCard
                    accent={isViolet ? "violet" : "blue"}
                    className="h-full rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isViolet
                            ? "border-indigo-400/25 bg-indigo-500/10 text-indigo-300"
                            : "border-teal-400/25 bg-teal-500/10 text-teal-300"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#99a5bd]">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
