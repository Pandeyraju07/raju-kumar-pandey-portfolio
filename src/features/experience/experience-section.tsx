"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, ChevronDown, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCE, SECTION_IDS } from "@/constants";
import { Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [showAll, setShowAll] = useState(false);

  const job = EXPERIENCE[0];
  const initialAchievements = job.achievements.slice(0, 3);
  const remainingAchievements = job.achievements.slice(3);

  return (
    <Section id={SECTION_IDS.experience} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.experience}-heading`}
        eyebrow="Work Experience"
        title="Where I build at scale"
        description="Production Java backend and Android engineering across enterprise HRMS, FinTech card platforms, and lending engines."
      />

      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-subtle text-primary shadow-sm">
                  <Building2 className="size-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {job.role}
                    </h3>
                    {job.current && (
                      <span className="inline-flex items-center rounded-full bg-success/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-success">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-medium text-sm text-foreground/90">
                    {job.company}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
                    <span className="inline-flex items-center gap-1 text-primary">
                      <Calendar className="size-3.5" />
                      {job.startDate} � {job.endDate}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <MapPin className="size-3.5" />
                      {job.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-dim uppercase block mb-2">
                Production Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {job.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-lg border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors hover:border-primary/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-dim uppercase block">
                Key Engineering Achievements (Action � Technology � Impact)
              </span>

              {initialAchievements.map((item, idx) => (
                <AchievementCard key={idx} achievement={item} />
              ))}

              <AnimatePresence>
                {showAll && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 overflow-hidden"
                  >
                    {remainingAchievements.map((item, idx) => (
                      <AchievementCard key={idx + 3} achievement={item} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-6 border-t border-border pt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-subtle px-4 py-2 text-xs font-mono font-medium text-foreground transition hover:border-primary/50"
              >
                <span>{showAll ? "Show Less" : `View ${remainingAchievements.length} More Achievements`}</span>
                <ChevronDown className={cn("size-3.5 transition-transform", showAll && "rotate-180")} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function AchievementCard({
  achievement,
}: {
  achievement: {
    action: string;
    technology: string;
    problem: string;
    impact: string;
    fullText: string;
  };
}) {
  return (
    <div className="rounded-xl border border-border bg-surface-subtle p-4 transition-colors hover:border-primary/30">
      <div className="flex items-start gap-2.5">
        <CheckCircle2 className="size-4 shrink-0 text-primary mt-0.5" />
        <div className="min-w-0">
          <p className="text-xs font-semibold text-foreground">
            <span className="text-primary">{achievement.action}</span> using{" "}
            <span className="font-mono text-foreground">{achievement.technology}</span>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {achievement.fullText}
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
            <span className="rounded bg-background/80 px-2 py-0.5 font-mono text-[10px] text-muted">
              Context: {achievement.problem}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
