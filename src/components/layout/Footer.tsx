"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, Code2, GraduationCap, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

/**
 * Minimal studio footer anchoring the primary "Software Developer" identity and external profiles.
 */
export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();

  const handleBackToTop = () => {
    if (pathname === "/") {
      scrollTo("#hero");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-elevated)]/60">
      <div className="studio-container flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="bg-gradient-accent flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-bold text-[var(--on-accent)]">
              PJ
            </span>
            <div>
              <p className="font-display text-base font-semibold text-[var(--ink)]">
                {PROFILE.name}
              </p>
              <p className="font-mono-code text-xs text-[var(--ink-muted)]">
                {PROFILE.primaryRole} · {PROFILE.location}
              </p>
            </div>
          </div>
          <p className="text-xs text-[var(--ink-subtle)]">
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.primaryRole}. Built with
            Next.js, TypeScript, GSAP &amp; Three.js.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/education"
            onClick={(e) => {
              if (pathname === "/education") {
                e.preventDefault();
                router.refresh();
              }
            }}
            className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
            <span>Education</span>
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <GithubIcon className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <LinkedinIcon className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <Code2 className="h-3.5 w-3.5 text-[var(--accent-violet)]" aria-hidden="true" />
            <span>LeetCode</span>
          </a>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)] text-[var(--badge-ink)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
