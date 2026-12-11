"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(cb: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(POINTER_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(POINTER_QUERY).matches;
}

/**
 * Custom magnetic cursor for fine-pointer desktop devices.
 * Automatically disables itself on touch screens or when reduced motion is preferred.
 */
export function MagneticCursor() {
  const reducedMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const enabled = finePointer && !reducedMotion;

  const [cursorState, setCursorState] = useState<{
    hovering: boolean;
    label: string;
    visible: boolean;
  }>({
    hovering: false,
    label: "",
    visible: false,
  });

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor='interactive'], [data-cursor-label]"
      ) as HTMLElement | null;

      setCursorState({
        hovering: Boolean(target),
        label: target?.getAttribute("data-cursor-label") ?? "",
        visible: true,
      });
    };

    const onLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    const animate = () => {
      ring.x += (mouse.x - ring.x) * 0.18;
      ring.y += (mouse.y - ring.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[var(--accent-cyan)] transition-opacity duration-200 ${
          cursorState.visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Smooth trailing ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-200 ${
          cursorState.visible ? "opacity-100" : "opacity-0"
        } ${
          cursorState.label
            ? "-ml-10 -mt-10 h-20 w-20 border-[var(--accent-cyan)] bg-[var(--accent-glow)] backdrop-blur-xs"
            : cursorState.hovering
              ? "-ml-6 -mt-6 h-12 w-12 border-[var(--accent-cyan)] bg-[var(--accent-glow)]"
              : "-ml-4 -mt-4 h-8 w-8 border-[var(--border-strong)] bg-transparent"
        }`}
      >
        {cursorState.label && (
          <span className="font-mono-code text-[10px] font-medium uppercase tracking-wider text-[var(--ink)]">
            {cursorState.label}
          </span>
        )}
      </div>
    </div>
  );
}
