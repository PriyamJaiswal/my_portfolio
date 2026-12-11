"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { JOURNEY_ITEMS, type JourneyItem } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function getIcon(type: JourneyItem["type"]) {
  if (type === "Experience") return Briefcase;
  if (type === "Education") return GraduationCap;
  if (type === "Simulation") return Award;
  return Sparkles;
}

/**
 * Vertical animated timeline showcasing Industry Internships,
 * Simulations & Community Events, with a dedicated callout linking to the /education page.
 */
export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          }
        );
      }

      const cards = sectionRef.current?.querySelectorAll(".journey-card");
      cards?.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="journey" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="studio-container">
        {/* Eyebrow */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            06 // Experience &amp; Journey
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              Internships, Simulations &amp; Community
            </h2>
            <p className="mt-3 text-base text-[var(--ink-muted)]">
              Hands-on Java and Node.js backend internships paired with industry
              simulations and developer community events.
            </p>
          </div>

          <Link
            href="/education"
            className="glass-card glass-card-hover inline-flex items-center gap-2.5 self-start rounded-full border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] md:self-auto"
          >
            <GraduationCap className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
            <span>View Education Page</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
          </Link>
        </div>

        {/* Timeline */}
        <div className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-[var(--border)] sm:left-5"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="bg-gradient-accent absolute bottom-2 left-3 top-2 w-[2px] origin-top sm:left-5"
          />

          <div className="space-y-8">
            {JOURNEY_ITEMS.map((item) => {
              const Icon = getIcon(item.type);
              const isExperience = item.type === "Experience";

              return (
                <article
                  key={item.id}
                  className={`journey-card glass-card glass-card-hover relative rounded-2xl p-6 sm:p-7 ${
                    isExperience ? "border-[var(--border-strong)]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[2.15rem] top-7 flex h-7 w-7 items-center justify-center rounded-full border shadow-sm sm:-left-[2.65rem] ${
                      isExperience
                        ? "border-[var(--accent-cyan)] bg-[var(--badge-bg)] text-[var(--accent-cyan)]"
                        : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--accent-cyan)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)] px-3 py-1 text-xs font-medium text-[var(--badge-ink)]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {item.period}
                    </span>
                    <span
                      className={`font-mono-code text-xs uppercase tracking-wider ${
                        isExperience
                          ? "text-[var(--accent-cyan)]"
                          : "text-[var(--ink-subtle)]"
                      }`}
                    >
                      {item.type} · {item.location}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-cyan)]">
                    {item.organization}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-code text-xs text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
