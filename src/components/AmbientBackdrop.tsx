"use client";

import { motion } from "framer-motion";

export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Fine architectural grid faded cleanly at edges */}
      <div
        className="bg-grid-architectural absolute inset-0 opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 18%, rgba(0,0,0,0.9) 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 18%, rgba(0,0,0,0.9) 25%, transparent 100%)",
        }}
      />

      {/* Primary electric-blue atmospheric halo */}
      <motion.div
        animate={{ opacity: [0.32, 0.45, 0.32], y: [0, 14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-56 left-1/2 h-[540px] w-[880px] -translate-x-1/2 rounded-full bg-blue-600/14 blur-[150px]"
      />

      {/* Secondary violet ambient wash */}
      <motion.div
        animate={{ opacity: [0.22, 0.34, 0.22], x: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[36%] -right-48 h-[460px] w-[460px] rounded-full bg-violet-600/12 blur-[150px]"
      />

      {/* Subtle lower-left balance wash */}
      <motion.div
        animate={{ opacity: [0.14, 0.22, 0.14] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute -bottom-48 -left-36 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[150px]"
      />

      {/* Subtle horizontal architectural beam across hero horizon */}
      <div
        className="absolute inset-x-0 top-[28rem] h-px opacity-30"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.22) 35%, rgba(139,92,246,0.22) 65%, transparent 100%)",
        }}
      />
    </div>
  );
}
