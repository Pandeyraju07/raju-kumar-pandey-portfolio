"use client";

import { ACHIEVEMENTS, EDUCATION, SECTION_IDS } from "@/constants";
import { GraduationCap, CheckCircle2 } from "lucide-react";
import { Reveal, Section, SectionHeading } from "@/components/shared";

export function AchievementsSection() {
  return (
    <Section id={SECTION_IDS.achievements} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.achievements}-heading`}
        eyebrow="Verified Credentials"
        title="Proof of Engineering Craft"
        description="Authentic, verifiable performance signals � from algorithmic problem solving to production platform delivery."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 h-full">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all hover:border-primary/40"
              >
                <div>
                  <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary font-medium">
                    {item.tag}
                  </span>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                      {item.value}
                    </span>
                    {item.suffix && (
                      <span className="font-heading text-lg font-semibold text-primary">
                        {item.suffix}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1 font-heading text-xs font-semibold text-foreground sm:text-sm">
                    {item.label}
                  </h4>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-7">
            <div>
              <div className="flex items-center gap-2.5 border-b border-border pb-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-surface-subtle text-primary border border-border">
                  <GraduationCap className="size-4.5" />
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-foreground">
                    Academic Background
                  </h4>
                  <p className="font-mono text-[10px] text-muted">Computer Science & Engineering</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <h5 className="font-heading text-base font-bold text-foreground">
                  {EDUCATION.degree}
                </h5>
                <p className="text-xs text-muted">
                  {EDUCATION.institution} � {EDUCATION.location}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs text-primary font-semibold">
                  <span>Graduation: {EDUCATION.startDate} � {EDUCATION.endDate}</span>
                  <span>�</span>
                  <span>{EDUCATION.score}</span>
                </div>
              </div>

              <div className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs text-muted">
                <p className="font-mono text-[10px] font-semibold text-muted-dim uppercase">
                  Academic Focus Areas:
                </p>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                    <span>Data Structures & Algorithms (300+ problems practiced)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                    <span>Database Management Systems & SQL Query Design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                    <span>Object-Oriented Software Design & Operating Systems</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
