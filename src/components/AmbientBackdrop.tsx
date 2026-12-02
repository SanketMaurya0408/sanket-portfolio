"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ConstellationCanvas } from "@/components/ConstellationCanvas";

const WAVE_INDICES = [0, 1, 2, 3, 4, 5, 6, 7];
const RING_INDICES = [0, 1, 2, 3, 4];

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();

  // Atmosphere shifts smoothly from cool teal (top) toward deep indigo (bottom) while scrolling.
  const tealOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.65, 0.4]);
  const indigoOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.7, 0.92, 1]);
  const indigoY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contourY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060914]"
    >
      {/* Top-left latent-teal wash */}
      <motion.div
        style={{ opacity: tealOpacity }}
        className="absolute -left-56 -top-52 h-[740px] w-[980px]"
      >
        <motion.div
          animate={{ y: [0, 18, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(45,212,191,0.23), rgba(45,212,191,0.08) 58%, transparent)",
          }}
        />
      </motion.div>

      {/* Right / lower-right deep-indigo aurora */}
      <motion.div
        style={{ opacity: indigoOpacity, y: indigoY }}
        className="absolute -bottom-44 -right-44 h-[780px] w-[860px]"
      >
        <motion.div
          animate={{ x: [0, -20, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(99,102,241,0.28), rgba(99,102,241,0.10) 56%, transparent)",
          }}
        />
      </motion.div>

      {/* Upper-center subtle sky accent glow */}
      <div
        className="absolute left-1/2 top-[12%] h-[520px] w-[860px] -translate-x-1/2 opacity-75"
        style={{
          background:
            "radial-gradient(closest-side, rgba(56,189,248,0.10), transparent 70%)",
        }}
      />

      {/* Soft vignette beneath the contour layer so vector lines stay crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 40%, transparent 55%, rgba(4,6,14,0.48) 100%)",
        }}
      />

      {/* Latent-space topographic contours & elevation rings */}
      <motion.div
        style={{
          y: contourY,
          maskImage:
            "radial-gradient(ellipse 95% 88% at 50% 46%, rgba(0,0,0,1) 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 88% at 50% 46%, rgba(0,0,0,1) 35%, transparent 100%)",
        }}
        className="absolute -inset-x-6 -top-8 h-[112vh]"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
        >
          {WAVE_INDICES.map((i) => {
            const dy = i * 42;
            const stroke =
              i % 2 === 0 ? "rgba(45, 212, 191, 0.22)" : "rgba(129, 140, 248, 0.20)";
            return (
              <path
                key={i}
                d={`M-80 ${250 + dy} Q 320 ${125 + dy}, 680 ${280 + dy} T 1520 ${195 + dy}`}
                stroke={stroke}
                strokeWidth="1.25"
              />
            );
          })}

          {RING_INDICES.map((i) => {
            const r = 155 + i * 62;
            const alpha = (0.22 - i * 0.03).toFixed(2);
            return (
              <ellipse
                key={i}
                cx="1140"
                cy="240"
                rx={r * 1.25}
                ry={r * 0.72}
                transform="rotate(-14 1140 240)"
                stroke={`rgba(45, 212, 191, ${alpha})`}
                strokeWidth="1.15"
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Subtle interactive constellation overlay */}
      <ConstellationCanvas />

      {/* Film grain adds tactile depth and avoids gradient banding */}
      <div className="bg-grain absolute inset-0 opacity-[0.045]" />
    </div>
  );
}
