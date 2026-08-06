"use client";

import { useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS, SECTION_IDS } from "@/constants";
import { Reveal, Section, SectionHeading } from "@/components/shared";
import { usePrefersReducedMotion } from "@/hooks";

export function AchievementsSection() {
  return (
    <Section id={SECTION_IDS.achievements} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.achievements}-heading`}
        eyebrow="Achievements"
        title="Proof of craft"
        description="Resume-backed signals of consistency — from DSA practice to production API delivery."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.06}>
            <article className="rounded-3xl border border-white/8 bg-surface/55 p-6 backdrop-blur-xl">
              <p className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
                <AnimatedNumber value={item.value} />
                {item.suffix ?? ""}
              </p>
              <p className="mt-3 text-sm font-medium text-foreground">{item.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started.current) return;
        started.current = true;

        const isDecimal = !Number.isInteger(value);
        const duration = 1200;
        const start = performance.now();

        function tick(now: number) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplay(isDecimal ? Number(current.toFixed(1)) : Math.round(current));
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, value]);

  return <span ref={ref}>{display}</span>;
}
