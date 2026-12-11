"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ResumeModalContextValue {
  openResume: () => void;
  closeResume: () => void;
}

const ResumeModalContext = createContext<ResumeModalContextValue>({
  openResume: () => {},
  closeResume: () => {},
});

/**
 * Provides an inline PDF Resume Viewer modal so visitors can read the resume directly
 * without being forced to download it first, with optional Open-in-Tab and Download actions.
 */
export function ResumeModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const openResume = useCallback(() => setOpen(true), []);
  const closeResume = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <ResumeModalContext.Provider value={{ openResume, closeResume }}>
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeResume}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
            >
              {/* Viewer Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--badge-bg)] text-[var(--accent-cyan)]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="resume-modal-title"
                      className="font-display text-sm font-semibold text-[var(--ink)] sm:text-base"
                    >
                      {PROFILE.name} — Resume
                    </h2>
                    <p className="font-mono-code text-[11px] text-[var(--ink-subtle)]">
                      {PROFILE.primaryRole} · Inline Preview
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-cyan)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                    <span className="hidden sm:inline">Open in New Tab</span>
                    <span className="sm:hidden">Tab</span>
                  </a>

                  <a
                    href={PROFILE.resumePath}
                    download="Priyam_Jaiswal_Resume.pdf"
                    className="bg-gradient-accent inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--on-accent)] transition-all hover:brightness-110"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={closeResume}
                    aria-label="Close resume viewer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--ink)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Inline PDF Viewer */}
              <div className="relative flex-1 bg-[#11131a] p-2 sm:p-3">
                <iframe
                  src={`${PROFILE.resumePath}#view=FitH`}
                  title={`${PROFILE.name} Resume PDF`}
                  className="h-full w-full rounded-xl border border-[var(--border)] bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ResumeModalContext.Provider>
  );
}

export function useResumeModal() {
  return useContext(ResumeModalContext);
}
