"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Cpu, Globe2, Layers3, Terminal } from "lucide-react";
import { EDUCATION_DATA, PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * About section featuring a GSAP ScrollTrigger word-by-word text reveal,
 * Core CS pillars, and secondary specialization context.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsContainerRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  const words = PROFILE.summary.split(" ");

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !wordsContainerRef.current) return;

    const ctx = gsap.context(() => {
      const wordEls = wordsContainerRef.current?.querySelectorAll(".reveal-word");
      if (!wordEls?.length) return;

      gsap.fromTo(
        wordEls,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: wordsContainerRef.current,
            start: "top 80%",
            end: "bottom 42%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      <div className="studio-container">
        {/* Section Eyebrow */}
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-[var(--accent-cyan)]">
            01 // About
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Word-by-word GSAP Scroll Story */}
          <div className="lg:col-span-8">
            <h2 className="font-display mb-8 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">
              Architecting reliable systems{" "}
              <span className="italic font-medium text-[var(--accent-cyan)]">
                with purpose.
              </span>
            </h2>

            <p
              ref={wordsContainerRef}
              className="text-xl leading-relaxed tracking-tight text-[var(--ink)] sm:text-2xl sm:leading-[1.55]"
            >
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="reveal-word inline-block">
                  {word}&nbsp;
                </span>
              ))}
            </p>

            {/* Secondary Role Tags (Explicitly placed in About per Role Rules) */}
            <div className="mt-10 flex flex-wrap items-center gap-2.5">
              <span className="font-mono-code mr-1 text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
                Roles:
              </span>
              {PROFILE.secondaryRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--ink-muted)]"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Structured Studio Spec Cards */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2.5 text-[var(--accent-cyan)]">
                <Layers3 className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono-code text-xs uppercase tracking-wider">
                  Core CS Foundations
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.coreCS.map((cs) => (
                  <span
                    key={cs}
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--badge-bg)] px-3 py-1.5 font-mono-code text-xs font-medium text-[var(--badge-ink)]"
                  >
                    {cs}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <div className="mb-2 flex items-center gap-2.5 text-[var(--accent-violet)]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono-code text-xs uppercase tracking-wider">
                  Systems &amp; AI Focus
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                Spring Cloud microservices, Apache Kafka event streams, Resilience4j fault
                tolerance, and RAG / Agentic AI workflows with OpenAI &amp; Gemini APIs.
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <div className="mb-2 flex items-center gap-2.5 text-[var(--accent-cyan)]">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-mono-code text-xs uppercase tracking-wider">
                  Availability
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                {PROFILE.location}. Ready to collaborate with product-minded engineering teams.
              </p>
              <div className="mt-3 flex items-center gap-2 font-mono-code text-xs text-[var(--ink-subtle)]">
                <Terminal className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>B.Tech IT · 2023–2027</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Education Page Callout Banner */}
        <div className="glass-card glass-card-hover mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border-[var(--border-strong)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
              Education · {EDUCATION_DATA.period}
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--ink)] sm:text-2xl">
              {EDUCATION_DATA.shortDegree} — {EDUCATION_DATA.university}
            </h3>
            <p className="text-sm text-[var(--ink-muted)]">
              CGPA {EDUCATION_DATA.cgpa} · View full coursework breakdown, Core CS modules,
              and academic workshops on the dedicated Education page.
            </p>
          </div>

          <Link
            href="/education"
            className="bg-gradient-accent inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--on-accent)] transition-all hover:brightness-110"
          >
            <span>Open Education</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
