"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * GPU-composited scroll visual effect:
 * Shifts ambient copper/amber radial lighting, subtle architectural grid parallax,
 * and a right-edge telemetry scroll gauge as the visitor scrolls down the page.
 */
export function ScrollVisualFX() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const primaryOrbY = useTransform(smoothProgress, [0, 1], ["-10%", "72%"]);
  const primaryOrbX = useTransform(smoothProgress, [0, 0.5, 1], ["68%", "12%", "64%"]);
  const secondaryOrbY = useTransform(smoothProgress, [0, 1], ["78%", "10%"]);
  const secondaryOrbX = useTransform(smoothProgress, [0, 0.5, 1], ["8%", "75%", "16%"]);
  const gaugeScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Travelling warm copper ambient orb */}
      <motion.div
        style={{ top: primaryOrbY, left: primaryOrbX }}
        className="absolute h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[140px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ background: "var(--accent-glow)" }}
        />
      </motion.div>

      {/* Counter-travelling amber/gold ambient orb */}
      <motion.div
        style={{ top: secondaryOrbY, left: secondaryOrbX }}
        className="absolute h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[130px] will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ background: "var(--accent-glow-secondary)" }}
        />
      </motion.div>

      {/* Right-edge studio scroll depth rail (desktop only) */}
      <div className="fixed right-4 top-1/2 z-30 hidden h-36 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-[var(--border)] xl:block">
        <motion.div
          style={{ scaleY: gaugeScale }}
          className="bg-gradient-accent h-full w-full origin-top will-change-transform"
        />
      </div>
    </div>
  );
}
