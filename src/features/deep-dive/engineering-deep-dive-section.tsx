"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Code2,
  Database,
  Radio,
  TestTube2,
  Activity,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import { DEEP_DIVE_TOPICS } from "@/constants/deep-dive";
import { SECTION_IDS } from "@/constants";
import { Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

const ICONS = [ShieldCheck, Code2, Database, Radio, TestTube2, Activity];

export function EngineeringDeepDiveSection() {
  const [openTopicId, setOpenTopicId] = React.useState<string>(DEEP_DIVE_TOPICS[0].id);

  return (
    <Section id={SECTION_IDS.deepDive} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.deepDive}-heading`}
        eyebrow="Technical Depth"
        title="Engineering Beyond the UI"
        description="A deep dive into backend design decisions, security protocols, query optimizations, and asynchronous messaging architectures."
      />

      <div className="mx-auto max-w-4xl space-y-4">
        {DEEP_DIVE_TOPICS.map((topic, index) => {
          const isOpen = openTopicId === topic.id;
          const Icon = ICONS[index % ICONS.length];

          return (
            <Reveal key={topic.id} delay={index * 0.05}>
              <div
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all duration-200",
                  isOpen
                    ? "border-primary/50 bg-surface shadow-md ring-1 ring-primary/20"
                    : "border-border bg-surface hover:border-primary/30"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenTopicId(isOpen ? "" : topic.id)}
                  className="flex w-full items-center justify-between p-5 text-left focus:outline-none focus:ring-2 focus:ring-ring sm:p-6"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                        isOpen
                          ? "bg-primary text-white"
                          : "bg-surface-subtle text-primary border border-border"
                      )}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-wider text-primary uppercase block">
                        {topic.category}
                      </span>
                      <h3 className="font-heading text-base font-bold text-foreground sm:text-lg truncate">
                        {topic.title}
                      </h3>
                    </div>
                  </div>

                  <div className="ml-3 flex shrink-0 items-center">
                    <span
                      className={cn(
                        "flex size-8 items-center justify-center rounded-lg border border-border bg-surface-subtle transition-transform duration-200",
                        isOpen && "rotate-180 bg-primary/10 border-primary/30 text-primary"
                      )}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border bg-surface-subtle p-5 sm:p-6">
                        <p className="text-xs leading-relaxed text-foreground/90 sm:text-sm">
                          {topic.subtitle}
                        </p>

                        {/* Engineering Specifics */}
                        <div className="mt-4 space-y-2">
                          <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-dim uppercase block">
                            Architecture Specifications
                          </span>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {topic.highlights.map((highlight, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-2 rounded-lg border border-border/70 bg-surface p-2.5 text-xs text-muted"
                              >
                                <CheckCircle2 className="size-3.5 shrink-0 text-primary mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Tags */}
                        <div className="mt-5 flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/60">
                          <span className="font-mono text-[10px] text-muted-dim mr-1">
                            Technologies:
                          </span>
                          {topic.technologies.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-foreground/80"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
