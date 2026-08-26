"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks";

export function CursorGlow() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const dot = cursorDotRef.current;
    if (!dot) return;

    function onMove(event: PointerEvent) {
      if (!dot) return;
      dot.style.opacity = "1";
      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    }

    function onLeave() {
      if (!dot) return;
      dot.style.opacity = "0";
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={cursorDotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden size-6 rounded-full border border-primary/40 bg-primary/10 opacity-0 transition-opacity duration-200 lg:block"
      style={{ willChange: "transform" }}
    />
  );
}
