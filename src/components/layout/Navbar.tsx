"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme, type ThemeMode } from "@/components/ui/ThemeProvider";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";
import { useResumeModal } from "@/components/ui/ResumeModalProvider";

const NAV_ITEMS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "github", label: "GitHub", href: "/#github" },
  { id: "achievements", label: "Impact", href: "/#achievements" },
  { id: "journey", label: "Experience", href: "/#journey" },
  { id: "education", label: "Education", href: "/education", isRoute: true },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

const THEME_OPTIONS: { id: ThemeMode; label: string; icon: typeof Moon }[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "dim", label: "Dim", icon: Sparkles },
  { id: "light", label: "Light", icon: Sun },
];

/**
 * Route-aware & section-aware navigation bar supporting both `/` anchors and `/education`.
 */
export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme, mounted } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const { openResume } = useResumeModal();

  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setElevated(currentY > 36);

      if (currentY > 120 && currentY > lastY + 8 && !mobileOpen) {
        setHidden(true);
      } else if (currentY < lastY - 8 || currentY <= 80) {
        setHidden(false);
      }
      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = [
      "hero",
      ...NAV_ITEMS.filter((item) => !("isRoute" in item)).map((item) => item.id),
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleSectionClick = (id: string, href: string) => {
    setMobileOpen(false);
    if (pathname === "/") {
      scrollTo(`#${id}`);
      return;
    }
    router.push(href);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto mt-3 flex w-[calc(100%-1.5rem)] max-w-[1520px] items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:w-[calc(100%-3rem)] sm:px-6 lg:w-[calc(100%-5rem)] ${
            elevated ? "glass-card" : "border border-transparent bg-transparent"
          }`}
        >
          {/* Logo + Primary Title */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                handleSectionClick("hero", "/");
              }
            }}
            className="group flex items-center gap-3 rounded-xl py-1 pr-2 focus-visible:outline-2"
          >
            <span className="font-display text-base font-bold tracking-tight text-[var(--ink)] sm:text-lg">
              <span className="text-[var(--accent-cyan)]">&lt;</span>
              Priyam<span className="text-[var(--accent-cyan)]">.dev/&gt;</span>
            </span>
            <span className="hidden border-l border-[var(--border)] pl-3 font-mono-code text-[11px] text-[var(--ink-muted)] sm:inline-block">
              {PROFILE.primaryRole}
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isRoute = "isRoute" in item && item.isRoute;
              const isActive = isRoute
                ? pathname === item.href
                : pathname === "/" && activeSection === item.id;

              return (
                <li key={item.id}>
                  {isRoute ? (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`relative rounded-full px-3 py-2 text-xs font-medium transition-colors xl:px-3.5 xl:text-sm ${
                        isActive
                          ? "text-[var(--ink)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)]"
                        />
                      )}
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSectionClick(item.id, item.href);
                      }}
                      className={`relative rounded-full px-3 py-2 text-xs font-medium transition-colors xl:px-3.5 xl:text-sm ${
                        isActive
                          ? "text-[var(--ink)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)]"
                        />
                      )}
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Color theme"
              className="flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 backdrop-blur-md"
            >
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = mounted ? theme === opt.id : opt.id === "dark";
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    aria-label={`${opt.label} theme`}
                    aria-pressed={active}
                    title={`${opt.label} theme`}
                    className={`relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "text-[var(--ink)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="theme-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--badge-bg)]"
                      />
                    )}
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden xl:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openResume}
              className="bg-gradient-accent hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--on-accent)] shadow-sm transition-all hover:brightness-110 sm:inline-flex"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-3 top-20 z-40 rounded-2xl p-5 glass-card lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isRoute = "isRoute" in item && item.isRoute;
                const isActive = isRoute
                  ? pathname === item.href
                  : pathname === "/" && activeSection === item.id;

                return (
                  <li key={item.id}>
                    {isRoute ? (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-[var(--badge-bg)] text-[var(--ink)]"
                            : "text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-code text-xs text-[var(--accent-cyan)]">
                          /education
                        </span>
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSectionClick(item.id, item.href);
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-[var(--badge-bg)] text-[var(--ink)]"
                            : "text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-code text-xs text-[var(--accent-cyan)]">→</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openResume();
                }}
                className="bg-gradient-accent flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[var(--on-accent)]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
