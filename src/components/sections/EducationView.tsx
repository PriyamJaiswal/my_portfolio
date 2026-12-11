"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Eye,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { EDUCATION_DATA, JOURNEY_ITEMS, PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useResumeModal } from "@/components/ui/ResumeModalProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Dedicated Education page view showcasing degree details, Core CS coursework modules,
 * and academic workshops/simulations with scroll-triggered animations.
 */
export function EducationView() {
  const { openResume } = useResumeModal();
  const reducedMotion = useReducedMotion();

  const academicMilestones = JOURNEY_ITEMS.filter(
    (item) => item.type === "Simulation" || item.type === "Event"
  );

  return (
    <div className="bg-studio-grid relative min-h-screen pt-32 pb-24">
      <div className="studio-container relative z-10">
        {/* Back Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            Academic Profile // {EDUCATION_DATA.period}
          </span>
        </div>

        {/* Hero Degree Card */}
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card mb-14 rounded-3xl p-7 sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)] px-3.5 py-1.5 font-mono-code text-xs font-medium text-[var(--badge-ink)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Undergraduate Degree</span>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
                {EDUCATION_DATA.shortDegree}
              </h1>

              <p className="font-display text-lg font-medium text-[var(--accent-cyan)] sm:text-xl">
                {EDUCATION_DATA.university}
              </p>

              <p className="max-w-3xl text-base leading-relaxed text-[var(--ink-muted)]">
                {EDUCATION_DATA.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 font-mono-code text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                  {EDUCATION_DATA.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                  {EDUCATION_DATA.location}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-4">
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 text-center">
                <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  Academic Standing
                </p>
                <p className="font-display mt-2 text-5xl font-bold text-gradient-accent">
                  {EDUCATION_DATA.cgpa}
                </p>
                <p className="font-mono-code mt-1 text-xs text-[var(--ink-muted)]">
                  Current CGPA / 10.0
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  variant="primary"
                  type="button"
                  onClick={openResume}
                  className="flex-1 justify-center"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 justify-center"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Core Computer Science Modules */}
        <section aria-labelledby="core-cs-heading" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
              Core CS Coursework
            </span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <h2
            id="core-cs-heading"
            className="font-display mb-8 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            Engineering Foundations &amp; Applied Systems
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {EDUCATION_DATA.modules.map((mod, idx) => (
              <motion.article
                key={mod.code}
                initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-code rounded-md border border-[var(--border-strong)] bg-[var(--badge-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--badge-ink)]">
                    {mod.code}
                  </span>
                  <BookOpen className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {mod.focus}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {mod.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-code text-xs text-[var(--ink-muted)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Industry Simulations & Campus Technical Events */}
        <section aria-labelledby="academic-activities-heading">
          <div className="mb-8 flex items-center gap-3">
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
              Simulations &amp; Workshops
            </span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <h2
            id="academic-activities-heading"
            className="font-display mb-8 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            Technical Events &amp; Certifications
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {academicMilestones.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)] px-3 py-1 text-xs text-[var(--badge-ink)]">
                    {item.period}
                  </span>
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
                    {item.type} · {item.location}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold text-[var(--ink)] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent-cyan)]">
                  {item.organization}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {item.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
