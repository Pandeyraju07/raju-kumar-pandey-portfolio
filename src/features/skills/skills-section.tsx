"use client";

import * as React from "react";
import {
  Server,
  Database,
  Radio,
  Smartphone,
  Layers,
  TestTube2,
  Cpu,
} from "lucide-react";
import { SKILL_CAPABILITIES, SECTION_IDS } from "@/constants";
import { Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

const CAPABILITY_ICONS: Record<string, React.ElementType> = {
  "backend-engineering": Server,
  "data-persistence": Database,
  "distributed-systems": Radio,
  "android-engineering": Smartphone,
  "devops-tooling": Layers,
  "testing-quality": TestTube2,
  "core-fundamentals": Cpu,
};

export function SkillsSection() {
  return (
    <Section id={SECTION_IDS.skills} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.skills}-heading`}
        eyebrow="Technical Stack"
        title="Grouped Capability Areas"
        description="Core competencies structured by architecture domain � prioritized by production usage and enterprise impact."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CAPABILITIES.map((capability, index) => {
          const Icon = CAPABILITY_ICONS[capability.id] || Server;
          const isSpan = index === 0;

          return (
            <Reveal
              key={capability.id}
              delay={index * 0.05}
              className={isSpan ? "md:col-span-2 lg:col-span-2" : ""}
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-md">
                <div>
                  <div className="flex items-center gap-3 border-b border-border pb-3.5">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-subtle text-primary border border-border">
                      <Icon className="size-4.5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        {capability.title}
                      </h3>
                      <p className="text-xs text-muted">
                        {capability.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "mt-4 grid gap-2",
                      isSpan ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
                    )}
                  >
                    {capability.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={cn(
                          "flex items-center justify-between rounded-xl border p-2.5 transition-colors",
                          skill.tier === 1
                            ? "border-primary/40 bg-primary/5 text-foreground font-medium"
                            : "border-border bg-surface-subtle text-muted hover:text-foreground"
                        )}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={cn(
                              "size-1.5 rounded-full shrink-0",
                              skill.tier === 1 ? "bg-primary" : "bg-muted-dim"
                            )}
                          />
                          <span className="font-mono text-xs truncate">
                            {skill.name}
                          </span>
                        </div>
                        {skill.badge && (
                          <span
                            className={cn(
                              "ml-1 shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] uppercase",
                              skill.badge === "Primary"
                                ? "bg-primary text-white font-semibold"
                                : "bg-surface text-primary border border-border"
                            )}
                          >
                            {skill.badge}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-dim">
                  <span>{capability.skills.length} competencies</span>
                  <span className="text-primary font-medium">Production Verified</span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
