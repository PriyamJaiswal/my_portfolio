"use client";

import { useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  strength?: number;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_CLASSES: Record<NonNullable<SharedProps["variant"]>, string> = {
  primary:
    "bg-gradient-accent text-[var(--on-accent)] font-semibold shadow-[0_12px_32px_-10px_var(--accent-glow)] hover:brightness-110",
  secondary:
    "glass-card glass-card-hover text-[var(--ink)] font-medium",
  ghost:
    "text-[var(--ink-muted)] hover:text-[var(--ink)] border border-transparent hover:border-[var(--border)]",
};

/**
 * Tactile button / link with subtle desktop magnetic pull and spring press physics.
 */
export function MagneticButton(props: ButtonProps | AnchorProps) {
  const {
    children,
    variant = "primary",
    className = "",
    strength = 0.24,
    ...rest
  } = props;

  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses = `inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] ${VARIANT_CLASSES[variant]} ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={reducedMotion ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      className="inline-flex"
    >
      {"href" in props && props.href !== undefined ? (
        <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={props.href} className={baseClasses}>
          {children}
        </a>
      ) : (
        <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={baseClasses}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
