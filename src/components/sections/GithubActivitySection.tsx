"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame, FolderGit2, GitCommitHorizontal } from "lucide-react";
import {
  buildFallbackContributionWeeks,
  GITHUB_SUMMARY,
  PROFILE,
  type ContributionDay,
} from "@/data/portfolio";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ContributionState {
  total: number;
  weeks: ContributionDay[][];
  months: { label: string; colIndex: number }[];
  source: "live" | "snapshot";
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[var(--bg-elevated)] border border-[var(--border)]",
  1: "bg-[#0e4429] border border-[#0e4429]",
  2: "bg-[#006d32] border border-[#006d32]",
  3: "bg-[#26a641] border border-[#26a641]",
  4: "bg-[#39d353] border border-[#39d353]/60 shadow-[0_0_8px_rgba(57,211,83,0.35)]",
};

/**
 * Interactive 52-week GitHub Contribution Heatmap synced with /api/github-contributions
 * (using live GitHub activity when reachable and the verified 942-contribution snapshot offline).
 */
export function GithubActivitySection() {
  const reducedMotion = useReducedMotion();
  const [data, setData] = useState<ContributionState>(() => ({
    ...buildFallbackContributionWeeks(),
    source: "snapshot",
  }));
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github-contributions")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: ContributionState | null) => {
        if (active && payload && Array.isArray(payload.weeks) && payload.weeks.length > 0) {
          setData(payload);
        }
      })
      .catch(() => {
        // Keep verified fallback snapshot
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="studio-container">
        {/* Eyebrow */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            04 // Open Source Velocity
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              GitHub Contributions
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-muted)]">
              Consistent daily commits across distributed Java backends, Node.js CLIs,
              cryptography experiments, and production REST APIs.
            </p>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card glass-card-hover inline-flex items-center gap-2.5 self-start rounded-full px-5 py-2.5 text-sm font-medium text-[var(--ink)] md:self-auto"
          >
            <GithubIcon className="h-4 w-4 text-[var(--accent-cyan)]" />
            <span>@{PROFILE.githubHandle}</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
          </a>
        </div>

        {/* Summary Metric Strip */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
              <GitCommitHorizontal className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
              <span>Last 12 Months</span>
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[var(--ink)]">
              {data.total} Contributions
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
              <FolderGit2 className="h-4 w-4 text-[var(--accent-violet)]" aria-hidden="true" />
              <span>Public Repositories</span>
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[var(--ink)]">
              {GITHUB_SUMMARY.publicRepos} Repos
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
              <Flame className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Pinned Systems</span>
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[var(--ink)]">
              6 Featured · {GITHUB_SUMMARY.stars}★
            </p>
          </div>
        </div>

        {/* Interactive Heatmap Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card rounded-3xl p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono-code text-xs text-[var(--ink-muted)]">
              {hoveredDay
                ? `${hoveredDay.date} · ${hoveredDay.count} contribution${
                    hoveredDay.count === 1 ? "" : "s"
                  }`
                : `${data.total} contributions in the last year (${GITHUB_SUMMARY.periodLabel})`}
            </p>
            <span className="font-mono-code rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] text-[var(--ink-subtle)]">
              {data.source === "live" ? "Live GitHub Sync" : "Verified GitHub Graph"}
            </span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[680px]">
              {/* Month Labels */}
              <div
                className="mb-2 ml-9 grid gap-1 font-mono-code text-[10px] text-[var(--ink-subtle)]"
                style={{ gridTemplateColumns: `repeat(${data.weeks.length}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: data.weeks.length }).map((_, colIdx) => {
                  const found = data.months.find((m) => m.colIndex === colIdx);
                  return (
                    <span key={colIdx} className="whitespace-nowrap">
                      {found ? found.label : ""}
                    </span>
                  );
                })}
              </div>

              {/* Day Rows + 52-Week Cells */}
              <div className="flex gap-2">
                <div className="flex w-7 flex-col justify-between py-1 font-mono-code text-[10px] text-[var(--ink-subtle)]">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                <div className="grid flex-1 grid-flow-col gap-1">
                  {data.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-1">
                      {week.map((day) => (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          aria-label={`${day.date}: ${day.count} contributions`}
                          className={`aspect-square w-full min-w-[10px] rounded-[3px] transition-transform duration-150 hover:scale-125 focus-visible:scale-125 ${LEVEL_COLORS[day.level]}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
            <span className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
              Hover any cell to inspect daily activity
            </span>
            <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--ink-subtle)]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  className={`inline-block h-3 w-3 rounded-[3px] ${LEVEL_COLORS[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
