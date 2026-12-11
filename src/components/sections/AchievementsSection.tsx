"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Bento-style Achievements & Measurable Engineering Impact section.
 */
export function AchievementsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="studio-container">
        {/* Eyebrow */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            05 // Achievements &amp; Benchmarks
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
            Measured Impact &amp; Milestones
          </h2>
          <p className="mt-3 text-base text-[var(--ink-muted)]">
            Quantified performance gains, algorithmic consistency, and concurrency-safe
            engineering milestones.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="font-mono-code rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)] px-3 py-1 text-[11px] font-medium text-[var(--badge-ink)]">
                    {item.tag}
                  </span>
                  <Trophy
                    className="h-4 w-4 text-[var(--accent-violet)] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>

                <p className="font-display text-3xl font-bold tracking-tight text-gradient-accent sm:text-4xl">
                  {item.metric}
                </p>

                <h3 className="font-display mt-3 text-xl font-semibold text-[var(--ink)]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.description}
                </p>
              </div>

              {item.href && (
                <div className="mt-6 pt-4 border-t border-[var(--border)]">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--accent-cyan)] transition-colors hover:underline"
                  >
                    <span>{item.linkLabel ?? "Inspect"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
