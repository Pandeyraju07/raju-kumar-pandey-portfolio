"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks";

export function CursorGlow() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const node = glowRef.current;
    if (!node) return;

    function onMove(event: PointerEvent) {
      if (!node) return;
      node.style.opacity = "1";
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    }

    function onLeave() {
      if (!node) return;
      node.style.opacity = "0";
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
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[30] hidden size-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_65%)] opacity-0 md:block"
      style={{ willChange: "transform, opacity" }}
    />
  );
}
