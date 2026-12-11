"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Eye, MapPin } from "lucide-react";
import { GITHUB_SUMMARY, PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import { useResumeModal } from "@/components/ui/ResumeModalProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Lazy-load Three.js canvas so initial HTML/LCP stays crisp and Lighthouse-friendly
const HeroNodeNetwork = dynamic(
  () => import("@/components/three/HeroNodeNetwork"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full blur-[120px]"
          style={{ background: "var(--accent-glow)" }}
        />
      </div>
    ),
  }
);

const MARQUEE_ITEMS = [
  "JAVA",
  "SPRING BOOT",
  "APACHE KAFKA",
  "MICROSERVICES",
  "REDIS CACHE",
  "NODE.JS",
  "REACT & NEXT.JS",
  "DOCKER",
  "AGENTIC AI",
];

/**
 * Wide-canvas Hero section with warm obsidian + copper/amber studio aesthetic:
 * - Balanced 12-column desktop layout framing the 3D node-network on the right
 * - Full-width 3-column metrics bar + continuous capability ticker
 */
export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const { openResume } = useResumeModal();
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.secondaryRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const nameTokens = PROFILE.name.split(" ");

  return (
    <section
      id="hero"
      className="bg-studio-grid relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-8"
    >
      {/* Interactive 3D Microservices Node-Network */}
      <HeroNodeNetwork />

      {/* Readability gradient scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg)]/20 to-[var(--bg)]"
      />

      <div className="studio-container relative z-10 my-auto">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & Actions */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink-muted)] backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-cyan)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
              </span>
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </motion.div>

            <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.26em] text-[var(--accent-cyan)]">
              Hello, I&apos;m
            </p>
            <div className="mb-2 flex flex-wrap gap-x-3 overflow-hidden">
              {nameTokens.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl"
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* Primary Static Headline — Editorial Serif + Terracotta Italic */}
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(3.1rem,6.8vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-[var(--ink)]"
            >
              Software{" "}
              <span className="italic font-medium text-[var(--accent-cyan)]">
                Developer.
              </span>
            </motion.h1>

            {/* Subordinate Rotating Specialization Line */}
            <div className="mt-5 flex min-h-[2.25rem] items-center gap-3">
              <span
                aria-hidden="true"
                className="font-mono-code text-sm text-[var(--accent-cyan)]"
              >
                ~/focus
              </span>
              <div className="relative h-8 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={PROFILE.secondaryRoles[roleIndex]}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: "easeOut" }}
                    className="font-mono-code text-base font-medium tracking-tight text-[var(--ink-muted)] sm:text-xl"
                  >
                    {PROFILE.secondaryRoles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              Engineering resilient REST APIs, Kafka event-driven microservices, and
              AI-integrated applications with Java, Spring Boot, Node.js, and React.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                variant="primary"
                onClick={() => scrollTo("#projects")}
                data-cursor-label="View"
              >
                <span>Explore my work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                type="button"
                onClick={openResume}
              >
                <Eye className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>View Resume</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Luminous Champagne-Gold Halo Ring Framing the 3D Cluster */}
          <div className="hidden justify-end lg:col-span-5 lg:flex xl:col-span-4">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="relative flex h-80 w-80 items-center justify-center rounded-full border-[2.5px] border-[var(--accent-violet)]/85 bg-[radial-gradient(circle_at_center,var(--accent-glow)_0%,transparent_70%)] shadow-[0_0_60px_-10px_var(--accent-glow)] xl:h-[23rem] xl:w-[23rem]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[var(--border)]"
              />

              <div className="glass-card rounded-2xl px-5 py-4 text-center backdrop-blur-md">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
                  Architecture Core
                </p>
                <p className="font-display mt-1 text-base font-semibold text-[var(--ink)]">
                  Microservices &amp; AI
                </p>
                <p className="font-mono-code mt-1 text-[11px] text-[var(--ink-muted)]">
                  Java · Spring Cloud · Kafka
                </p>
              </div>

              <span className="glass-card font-mono-code absolute -left-4 bottom-12 rounded-lg px-3 py-1.5 text-[11px] text-[var(--ink)]">
                &lt;build /&gt;
              </span>
              <span className="glass-card font-mono-code absolute -right-2 bottom-6 rounded-lg px-3 py-1.5 text-[11px] text-[var(--accent-cyan)]">
                6 Pinned Systems
              </span>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Studio Metrics Strip */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card mt-12 grid w-full grid-cols-1 divide-y divide-[var(--border)] rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <div className="px-6 py-5 sm:px-8">
            <p className="font-display text-2xl font-bold text-[var(--accent-cyan)] sm:text-3xl">
              {GITHUB_SUMMARY.contributionsLastYear}+
            </p>
            <p className="font-mono-code mt-1 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              GitHub Contributions (1Y)
            </p>
          </div>
          <div className="px-6 py-5 sm:px-8">
            <p className="font-display text-2xl font-bold text-[var(--accent-cyan)] sm:text-3xl">
              {GITHUB_SUMMARY.publicRepos} Repos
            </p>
            <p className="font-mono-code mt-1 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              Open Source &amp; Microservices
            </p>
          </div>
          <div className="px-6 py-5 sm:px-8">
            <p className="font-display text-2xl font-bold text-[var(--accent-cyan)] sm:text-3xl">
              5.4s → 209ms
            </p>
            <p className="font-mono-code mt-1 text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              N+1 &amp; Redis Latency Gain
            </p>
          </div>
        </motion.div>
      </div>

      {/* Capability Ticker + Scroll Indicator */}
      <div className="relative z-10 mt-10 space-y-4">
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)]/65 py-3"
        >
          <div className="animate-studio-marquee">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-mono-code inline-flex items-center gap-6 px-4 text-[11px] tracking-[0.22em] text-[var(--ink-muted)]"
              >
                <span>{item}</span>
                <span className="text-[var(--accent-cyan)]">+</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-1.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <span className="font-mono-code text-[10px] uppercase tracking-[0.25em]">
              Scroll
            </span>
            <ArrowDown
              className="h-3.5 w-3.5 text-[var(--accent-cyan)] transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
