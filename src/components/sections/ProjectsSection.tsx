"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, GitFork, Star } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Paired 2-by-2 pinned horizontal-scroll projects gallery on desktop (`lg+`):
 * Shows 2 projects side-by-side per screen (3 scenes for 6 projects),
 * with a quick scene HUD and clean vertical stacking on mobile/reduced-motion.
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activePairIndex, setActivePairIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const projectPairs = useMemo(() => {
    const pairs: ProjectItem[][] = [];
    for (let i = 0; i < PROJECTS.length; i += 2) {
      pairs.push(PROJECTS.slice(i, i + 2));
    }
    return pairs;
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.9,
          start: "top top",
          end: () => `+=${Math.max(1600, track.scrollWidth - window.innerWidth)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              projectPairs.length - 1,
              Math.max(0, Math.round(self.progress * (projectPairs.length - 1)))
            );
            setActivePairIndex(idx);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
    });

    return () => {
      stRef.current = null;
      mm.revert();
    };
  }, [reducedMotion, projectPairs.length]);

  const jumpToPair = (pairIdx: number) => {
    setActivePairIndex(pairIdx);
    const st = stRef.current;
    if (st) {
      const targetY =
        st.start +
        (pairIdx / Math.max(1, projectPairs.length - 1)) * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }
    const slide = trackRef.current?.children[pairIdx] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden py-24 lg:py-0"
    >
      {/* Top Pinned HUD */}
      <div className="studio-container lg:absolute lg:left-0 lg:right-0 lg:top-16 lg:z-20">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            03 // Pinned Projects (06 · 2 Per View)
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
          <span className="hidden font-mono-code text-[11px] text-[var(--ink-subtle)] lg:inline">
            Scroll to traverse pairs →
          </span>
        </div>

        {/* Desktop Quick Scene Switcher (2 Projects Per Tab) */}
        <div className="hidden flex-wrap items-center gap-2 lg:flex">
          {projectPairs.map((pair, idx) => {
            const isActive = idx === activePairIndex;
            const rangeLabel =
              pair.length === 2
                ? `${pair[0].index}–${pair[1].index}`
                : pair[0].index;
            const pairTitle = pair.map((p) => p.title).join(" + ");

            return (
              <button
                key={rangeLabel}
                type="button"
                onClick={() => jumpToPair(idx)}
                className={`rounded-full border px-3.5 py-1.5 font-mono-code text-[11px] transition-all ${
                  isActive
                    ? "border-[var(--accent-cyan)] bg-[var(--badge-bg)] text-[var(--ink)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {rangeLabel} · {pairTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal 2-Up Track on Desktop / Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col gap-10 px-5 sm:px-9 lg:flex-row lg:gap-0 lg:px-0"
      >
        {projectPairs.map((pair, pairIdx) => (
          <div
            key={pairIdx}
            className="flex w-full shrink-0 items-center lg:min-h-screen lg:w-screen lg:pt-32 lg:pb-10"
          >
            <div className="studio-container !px-0 lg:!px-14 xl:!px-18">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
                {pair.map((project) => (
                  <article
                    key={project.id}
                    className="glass-card glass-card-hover flex flex-col justify-between gap-5 rounded-3xl p-5 sm:p-6 xl:p-7"
                  >
                    <div className="space-y-4">
                      {/* Header Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--badge-ink)]">
                          {project.index} · {project.subtitle}
                        </span>

                        <div className="flex items-center gap-3 font-mono-code text-xs text-[var(--ink-muted)]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
                            {project.language}
                          </span>
                          {project.stars !== undefined && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                              {project.stars}
                            </span>
                          )}
                          {project.forks !== undefined && (
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                              {project.forks}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div>
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] xl:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {project.description}
                        </p>
                      </div>

                      {/* 3-Metric Strip */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3 py-2.5"
                          >
                            <p className="font-mono-code truncate text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                              {metric.label}
                            </p>
                            <p className="font-display mt-0.5 truncate text-sm font-semibold text-[var(--ink)] xl:text-base">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Key Highlights */}
                      <ul className="space-y-1.5">
                        {project.highlights.slice(0, 2).map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom: Architecture Mini-Diagram + Chips + Repo Link */}
                    <div className="space-y-4">
                      <ArchitectureDiagram id={project.id} />

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--ink)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-label="Repo"
                          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-all hover:border-[var(--accent-cyan)] hover:bg-[var(--badge-bg)]"
                        >
                          <GithubIcon className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                          <span>{project.repoName}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
