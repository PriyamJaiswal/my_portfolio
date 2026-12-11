"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Interactive Skills Orbit + Category Grid.
 * Hovering or selecting a node in the orbit focuses the corresponding stack category,
 * and vice versa, with full keyboard accessibility.
 */
export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="studio-container">
        {/* Eyebrow */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            02 // Tech Stack
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              Interactive Capability Matrix
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-muted)]">
              Hover or select any domain node to inspect the languages, frameworks,
              distributed patterns, and AI tooling I build with.
            </p>
          </div>
          <div className="font-mono-code text-xs text-[var(--ink-subtle)]">
            {SKILL_CATEGORIES.length} Domains ·{" "}
            {SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)} Technologies
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive Orbit Visualization */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative flex aspect-square max-h-[460px] w-full items-center justify-center overflow-hidden rounded-3xl p-6 lg:col-span-5"
            onMouseEnter={() => setOrbitPaused(true)}
            onMouseLeave={() => setOrbitPaused(false)}
          >
            {/* Concentric Orbit Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[78%] w-[78%] rounded-full border border-dashed border-[var(--border-strong)] opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[52%] w-[52%] rounded-full border border-[var(--border)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-40 w-40 rounded-full blur-3xl"
              style={{ background: "var(--accent-glow)" }}
            />

            {/* Central Active Hub */}
            <div className="glass-card relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-[var(--border-strong)] p-4 text-center shadow-lg sm:h-40 sm:w-40">
              <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                {activeCategory.shortLabel}
              </span>
              <span className="font-display mt-1 text-sm font-semibold text-[var(--ink)] sm:text-base">
                {activeCategory.name}
              </span>
              <span className="font-mono-code mt-1 text-[11px] text-[var(--ink-muted)]">
                {activeCategory.items.length} tools
              </span>
            </div>

            {/* Orbiting Domain Nodes */}
            {SKILL_CATEGORIES.map((category, index) => {
              const angle = (index / SKILL_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2;
              const radiusPct = 39;
              const left = 50 + Math.cos(angle) * radiusPct;
              const top = 50 + Math.sin(angle) * radiusPct;
              const isSelected = category.id === activeId;

              return (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveId(category.id)}
                  onMouseEnter={() => setActiveId(category.id)}
                  onFocus={() => setActiveId(category.id)}
                  aria-pressed={isSelected}
                  animate={
                    reducedMotion || orbitPaused
                      ? undefined
                      : { y: [0, index % 2 === 0 ? -4 : 4, 0] }
                  }
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className={`absolute z-20 rounded-full px-3 py-1.5 font-mono-code text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                    isSelected
                      ? "bg-gradient-accent scale-110 text-[var(--on-accent)] shadow-[0_8px_24px_-6px_var(--accent-glow)]"
                      : "border border-[var(--border)] bg-[var(--surface-strong)] text-[var(--ink-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--ink)]"
                  }`}
                >
                  {category.shortLabel}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Interactive Grouped Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = category.id === activeId;
              return (
                <div
                  key={category.id}
                  onMouseEnter={() => setActiveId(category.id)}
                  onClick={() => setActiveId(category.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(category.id);
                    }
                  }}
                  className={`glass-card group cursor-pointer rounded-2xl p-5 transition-all duration-300 ${
                    isSelected
                      ? "border-[var(--accent-cyan)] bg-[var(--surface-hover)]"
                      : "hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                      {category.name}
                    </h3>
                    <span
                      className={`font-mono-code rounded-md px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                        isSelected
                          ? "bg-[var(--badge-bg)] text-[var(--badge-ink)]"
                          : "text-[var(--ink-subtle)]"
                      }`}
                    >
                      {category.shortLabel}
                    </span>
                  </div>

                  <p className="mb-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {category.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-md border px-2.5 py-1 font-mono-code text-[11px] transition-colors ${
                          isSelected
                            ? "border-[var(--border-strong)] bg-[var(--badge-bg)] text-[var(--ink)]"
                            : "border-[var(--border)] bg-[var(--bg-elevated)]/60 text-[var(--ink-muted)] group-hover:text-[var(--ink)]"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
