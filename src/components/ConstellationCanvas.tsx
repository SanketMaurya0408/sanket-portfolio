"use client";

import { useEffect, useRef } from "react";

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  violet: boolean;
}

const LINK_DISTANCE = 150;
const POINTER_DISTANCE = 190;

/**
 * A slow-drifting network of nodes that links up near the cursor.
 * - Fades out and stops animating once the hero scrolls out of view.
 * - Pauses while the tab is hidden.
 * - Draws a single static frame when the visitor prefers reduced motion.
 */
export function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let nodes: ConstellationNode[] = [];
    let frameId = 0;
    let running = false;
    const pointer = { x: 0, y: 0, active: false };

    const createNode = (): ConstellationNode => {
      const speed = 0.12 + Math.random() * 0.22;
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 0.9 + Math.random() * 1.5,
        violet: Math.random() > 0.55,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.2;
            ctx.strokeStyle = `rgba(125, 170, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dist < POINTER_DISTANCE) {
            const alpha = (1 - dist / POINTER_DISTANCE) * 0.5;
            ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        ctx.fillStyle = node.violet
          ? "rgba(196, 181, 253, 0.75)"
          : "rgba(147, 197, 253, 0.75)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < -20) node.x = width + 20;
        else if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        else if (node.y > height + 20) node.y = -20;

        if (pointer.active) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < POINTER_DISTANCE && dist > 60) {
            const pull = (1 - dist / POINTER_DISTANCE) * 0.006;
            node.x += dx * pull;
            node.y += dy * pull;
          }
        }
      }
    };

    const loop = () => {
      step();
      draw();
      frameId = requestAnimationFrame(loop);
    };

    const getFade = () => Math.max(0, Math.min(1, 1 - window.scrollY / (height * 0.85)));

    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    const start = () => {
      if (running || motionQuery.matches || document.hidden) return;
      running = true;
      frameId = requestAnimationFrame(loop);
    };

    const applyFade = () => {
      const fade = getFade();
      canvas.style.opacity = String(fade);
      if (fade <= 0.02) stop();
      else start();
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      // Mobile browsers fire resize while the URL bar collapses; ignore small height changes.
      if (nodes.length > 0 && nextWidth === width && Math.abs(nextHeight - height) < 120) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const maxNodes = width < 640 ? 30 : 68;
      const count = Math.min(maxNodes, Math.round((width * height) / 22000));
      nodes = Array.from({ length: count }, createNode);

      draw();
      applyFade();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = event.pointerType === "mouse";
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else applyFade();
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        stop();
        draw();
      } else {
        applyFade();
      }
    };

    resize();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", applyFade, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", applyFade);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{
        maskImage: "radial-gradient(ellipse 85% 75% at 60% 28%, #000 25%, transparent 82%)",
        WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 60% 28%, #000 25%, transparent 82%)",
      }}
    />
  );
}
