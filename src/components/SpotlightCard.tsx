"use client";

import { MouseEvent, ReactNode, useRef } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: "blue" | "violet";
}

/**
 * Lightweight CSS-variable pointer spotlight card with zero React state re-renders.
 */
export function SpotlightCard({
  children,
  className = "",
  accent = "blue",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const spotlightColor =
    accent === "violet"
      ? "rgba(99, 102, 241, 0.15)"
      : "rgba(45, 212, 191, 0.13)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`glass-panel glass-panel-hover group relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
