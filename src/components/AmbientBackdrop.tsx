"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ConstellationCanvas } from "@/components/ConstellationCanvas";

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();

  // The page's atmosphere drifts from electric blue (top) toward violet (bottom) as you read.
  const blueOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 0.5, 0.35]);
  const violetOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.35, 0.85, 0.95]);
  const violetY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const skyOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.8]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Primary electric-blue aurora over the hero */}
      <motion.div
        style={{ opacity: blueOpacity }}
        className="absolute -top-72 left-1/2 h-[760px] w-[1180px] -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 18, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(59,130,246,0.34), rgba(59,130,246,0.11) 55%, transparent)",
          }}
        />
      </motion.div>

      {/* Violet aurora that rises as you scroll */}
      <motion.div
        style={{ opacity: violetOpacity, y: violetY }}
        className="absolute -right-56 top-[34%] h-[680px] w-[680px]"
      >
        <motion.div
          animate={{ x: [0, -22, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(139,92,246,0.28), rgba(139,92,246,0.09) 55%, transparent)",
          }}
        />
      </motion.div>

      {/* Cool sky balance wash, lower left */}
      <motion.div
        style={{ opacity: skyOpacity }}
        className="absolute -bottom-72 -left-56 h-[640px] w-[640px]"
      >
        <motion.div
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(56,189,248,0.18), rgba(56,189,248,0.06) 55%, transparent)",
          }}
        />
      </motion.div>

      {/* Fine architectural grid, concentrated behind the hero */}
      <div
        className="bg-grid-architectural absolute inset-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 60% at 50% 16%, rgba(0,0,0,0.9) 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 60% at 50% 16%, rgba(0,0,0,0.9) 20%, transparent 100%)",
        }}
      />

      {/* Living constellation: the one memorable moment */}
      <ConstellationCanvas />

      {/* Horizon beam across the hero */}
      <div
        className="absolute inset-x-0 top-[28rem] h-px opacity-35"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.28) 35%, rgba(139,92,246,0.28) 65%, transparent 100%)",
        }}
      />

      {/* Vignette pulls focus to the centre column */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 40%, transparent 55%, rgba(3,4,8,0.72) 100%)",
        }}
      />

      {/* Film grain adds tactile depth and avoids gradient banding */}
      <div className="bg-grain absolute inset-0 opacity-[0.06]" />
    </div>
  );
}
