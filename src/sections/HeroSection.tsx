"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Download,
  ExternalLink,
  Film,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { EDUCATION, FEATURED_PROJECTS, PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";
import { VoiceWave } from "@/components/VoiceWave";

export function HeroSection() {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const activeProject = FEATURED_PROJECTS[spotlightIndex];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[calc(100vh-1rem)] max-w-6xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-3 font-mono text-xs text-slate-300"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-500/[0.08] px-3 py-1 text-teal-300">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              B.Tech CS (ML) &middot; {EDUCATION.status}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-indigo-400" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem]"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-white via-teal-200 to-indigo-300 bg-clip-text text-transparent">
              Sanket Maurya.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 font-display text-lg font-medium tracking-tight text-teal-400 sm:text-2xl"
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#a6b2c9] sm:text-lg"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary CTA cluster */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("projects")}
              className="group inline-flex items-center gap-2 rounded-xl border border-teal-400/35 bg-gradient-to-r from-teal-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_32px_-12px_rgba(45,212,191,0.45)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={PROFILE.resumeFilePath}
              download="Sanket_Maurya_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.045] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-teal-400/40 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Download className="h-4 w-4 text-teal-300" />
              Download Resume
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Mail className="h-4 w-4 text-indigo-300" />
              Contact Me
            </motion.button>
          </motion.div>

          {/* Clean inline social & quick links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/[0.07] pt-6 text-xs font-medium text-slate-400"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Github className="h-4 w-4 text-slate-200" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-55" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Connect on LinkedIn"
              className="inline-flex items-center gap-2 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Linkedin className="h-4 w-4 text-teal-300" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-55" />
            </a>

            <Link
              href="/resume"
              className="font-mono text-[11px] text-slate-400 underline decoration-white/20 underline-offset-4 transition-colors hover:text-teal-300"
            >
              Preview Resume
            </Link>
          </motion.div>
        </div>

        {/* Right Interactive Studio Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate min-w-0 lg:col-span-5"
        >
          {/* Soft colour bloom behind the card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-500/20 via-transparent to-indigo-500/20 blur-2xl"
          />
          <SpotlightCard className="rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Open to ML &amp; AI roles
              </span>
              <VoiceWave />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080b13]">
              <Image
                src="/images/profile-placeholder.svg"
                alt="Sanket Maurya — Machine Learning Student & AI Developer"
                width={480}
                height={320}
                priority
                unoptimized
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>

            {/* Interactive Build Spotlight Switcher */}
            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#090c14]/90 p-4">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                Featured Focus
              </span>
              <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
                {FEATURED_PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-pressed={spotlightIndex === idx}
                    onClick={() => setSpotlightIndex(idx)}
                    className={`truncate rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors ${
                      spotlightIndex === idx
                        ? "bg-white/12 text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {project.title}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                          activeProject.accent === "violet"
                            ? "border-violet-400/30 bg-violet-500/15 text-violet-300"
                            : activeProject.accent === "teal"
                              ? "border-teal-400/30 bg-teal-500/15 text-teal-300"
                              : "border-blue-400/30 bg-blue-500/15 text-blue-300"
                        }`}
                      >
                        {activeProject.id === "mr-friday-ai" ? (
                          <Bot className="h-3.5 w-3.5" />
                        ) : activeProject.id === "unknown-ai" ? (
                          <ShieldCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Film className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {activeProject.tagline}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      aria-label={`Jump to ${activeProject.title}`}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-teal-300 transition-colors hover:text-teal-200"
                    >
                      Inspect
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {activeProject.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeProject.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Scroll anchor cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="mt-10 flex justify-center lg:mt-14"
      >
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-teal-400/35 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
        </button>
      </motion.div>
    </section>
  );
}
