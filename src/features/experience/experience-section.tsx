"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCE, SECTION_IDS } from "@/constants";
import { formatDateRange } from "@/utils";
import { Reveal, Section, SectionHeading, TechChip } from "@/components/shared";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EXPERIENCE.map((item) => [item.id, false])),
  );

  return (
    <Section id={SECTION_IDS.experience} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.experience}-heading`}
        eyebrow="Experience"
        title="Where I build at scale"
        description="Enterprise backend delivery across HRMS, prepaid card, expense, fleet, and wallet platforms."
      />

      <div className="relative">
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent sm:left-[1.4rem]"
        />

        <ul className="space-y-8">
          {EXPERIENCE.map((job, index) => {
            const isOpen = expanded[job.id];
            const preview = job.achievements.slice(0, 3);
            const rest = job.achievements.slice(3);

            return (
              <Reveal key={job.id} delay={index * 0.08}>
                <li className="relative grid gap-4 pl-12 sm:pl-16">
                  <span className="absolute top-3 left-0 flex size-9 items-center justify-center rounded-full border border-primary/40 bg-background shadow-[0_0_24px_rgba(59,130,246,0.35)] sm:size-10">
                    <span className="size-2.5 rounded-full bg-primary" />
                  </span>

                  <article className="animated-gradient-border rounded-[1.25rem] border border-white/8 bg-surface/60 p-4 backdrop-blur-xl sm:rounded-3xl sm:p-7">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-background/50 sm:size-12">
                          <Building2 className="size-4 text-accent sm:size-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                            {job.role}
                          </h3>
                          <p className="mt-1 text-sm text-muted">{job.company}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                            <span className="font-mono tracking-wide text-accent">
                              {formatDateRange(job.startDate, job.endDate)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="size-3.5" />
                              {job.location}
                            </span>
                            {job.current ? (
                              <span className="rounded-full bg-success/15 px-2 py-0.5 text-success">
                                Current
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <TechChip key={tech} label={tech} tone="outline" />
                      ))}
                    </div>

                    <ul className="mt-6 space-y-3">
                      {preview.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-primary/70"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <AnimatePresence initial={false}>
                      {isOpen && rest.length > 0 ? (
                        <motion.ul
                          key="more"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 space-y-3">
                            {rest.map((item) => (
                              <li
                                key={item}
                                className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-secondary/70"
                              >
                                {item}
                              </li>
                            ))}
                          </div>
                        </motion.ul>
                      ) : null}
                    </AnimatePresence>

                    {rest.length > 0 ? (
                      <button
                        type="button"
                        className="mt-5 inline-flex items-center gap-2 text-sm text-primary transition hover:text-accent"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpanded((prev) => ({ ...prev, [job.id]: !prev[job.id] }))
                        }
                      >
                        {isOpen ? "Show less" : `Show ${rest.length} more achievements`}
                        <ChevronDown
                          className={cn(
                            "size-4 transition-transform",
                            isOpen && "rotate-180",
                          )}
                        />
                      </button>
                    ) : null}
                  </article>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
