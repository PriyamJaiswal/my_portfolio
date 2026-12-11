"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Brief film-style preloader showcasing name and numeric progress before revealing the hero.
 * Skipped automatically if the user prefers reduced motion.
 */
export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const start = performance.now();
    const duration = 950;
    let rafId = 0;
    let closeTimer = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(frame);
      } else {
        closeTimer = window.setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
    };
  }, [reducedMotion]);

  const isVisible = visible && !reducedMotion;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg)] px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between text-xs font-mono-code uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            <span>Portfolio // {new Date().getFullYear()}</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full border border-[var(--border)] px-3 py-1 text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--ink)]"
            >
              Skip
            </button>
          </div>

          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[var(--accent-cyan)]"
            >
              {PROFILE.primaryRole}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl"
            >
              {PROFILE.name}
            </motion.div>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="bg-gradient-accent h-full transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono-code min-w-[3.5rem] text-right text-sm tabular-nums text-[var(--ink)]">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
