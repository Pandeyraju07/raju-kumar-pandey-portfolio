"use client";

import { ENGINEERING_PRINCIPLES } from "@/constants/philosophy";
import { SECTION_IDS } from "@/constants";
import { Reveal, Section, SectionHeading } from "@/components/shared";

export function HowIEngineerSection() {
  return (
    <Section id={SECTION_IDS.philosophy} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.philosophy}-heading`}
        eyebrow="Engineering Philosophy"
        title="How I Engineer"
        description="Principles refined across production deployments, code reviews, and distributed enterprise platforms."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ENGINEERING_PRINCIPLES.map((item, index) => (
          <Reveal
            key={item.number}
            delay={index * 0.06}
            className={index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}
          >
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-xs font-bold text-primary">
                    {item.number}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-muted uppercase">
                    Principle
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 font-sans text-xs font-semibold text-foreground/80">
                  {item.shortSummary}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {item.rationale}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-border bg-surface-subtle p-3 text-[11px]">
                <span className="font-mono text-[10px] font-semibold text-muted-dim uppercase block mb-1">
                  In Production:
                </span>
                <p className="text-muted leading-relaxed">
                  {item.practicalExample}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
