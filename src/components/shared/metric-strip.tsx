"use client";

import * as React from "react";
import { ACHIEVEMENTS } from "@/constants/achievements";
import { usePrefersReducedMotion } from "@/hooks";
import { cn } from "@/lib/utils";

export function MetricStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-border bg-surface p-4 shadow-sm backdrop-blur-sm sm:p-6",
        className
      )}
    >
      <div className="grid grid-cols-2 gap-4 divide-y-0 sm:grid-cols-4 sm:divide-x sm:divide-border/60">
        {ACHIEVEMENTS.map((item, index) => (
          <div
            key={item.id}
            className={cn(
              "flex flex-col items-center justify-center px-3 py-2 text-center",
              index > 0 && "sm:pl-6"
            )}
          >
            <div className="flex items-baseline gap-0.5">
              <span className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                <AnimatedMetricValue value={item.value} />
              </span>
              {item.suffix && (
                <span className="font-heading text-lg font-semibold text-primary sm:text-xl">
                  {item.suffix}
                </span>
              )}
            </div>
            <p className="mt-1 font-sans text-xs font-semibold text-foreground/90 sm:text-sm">
              {item.label}
            </p>
            <p className="mt-0.5 max-w-[180px] text-[11px] text-muted line-clamp-2">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnimatedMetricValue({ value }: { value: number }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = React.useState(prefersReducedMotion ? value : 0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const hasAnimated = React.useRef(false);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const isDecimal = !Number.isInteger(value);
        const duration = 1200;
        const start = performance.now();

        function tick(now: number) {
          const progress = Math.min((now - start) / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplay(isDecimal ? Number(current.toFixed(1)) : Math.round(current));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, value]);

  return <span ref={ref}>{display}</span>;
}
