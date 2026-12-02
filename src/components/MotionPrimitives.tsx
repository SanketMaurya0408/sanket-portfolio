"use client";

import { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = "", delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignment}`}>
      <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-teal-300">
        <span className="h-px w-6 bg-gradient-to-r from-teal-400 to-indigo-400" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl sm:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-base leading-relaxed text-[#99a5bd] sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="section-divider" />
    </div>
  );
}
