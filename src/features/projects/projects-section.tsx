"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SECTION_IDS } from "@/constants";
import { Button } from "@/components/ui/button";
import {
  PhoneFrame,
  Reveal,
  Section,
  SectionHeading,
  TechChip,
  TiltCard,
} from "@/components/shared";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <Section id={SECTION_IDS.projects} className="border-t border-white/5" contained={false}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10 xl:max-w-7xl">
        <SectionHeading
          id={`${SECTION_IDS.projects}-heading`}
          eyebrow="Selected work"
          title="Featured case studies"
          description="Production Android + Spring Boot platforms — designed for clarity, security, and scale."
        />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:gap-8 sm:px-6 md:px-8 lg:px-10 xl:max-w-7xl">
        {PROJECTS.map((project, index) => {
          const isPhone = project.mediaLayout === "phone";

          return (
            <Reveal key={project.id} delay={index * 0.06}>
              <TiltCard>
                <article
                  className={cn(
                    "group overflow-hidden rounded-[1.5rem] border border-white/8 bg-surface/50 backdrop-blur-xl sm:rounded-[2rem]",
                    "transition duration-500 hover:border-primary/30 hover:shadow-[0_30px_80px_-40px_rgba(98,65,232,0.5)]",
                  )}
                >
                  <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                    <div
                      className={cn(
                        "relative flex min-h-[240px] items-center justify-center overflow-hidden py-8 sm:min-h-[300px] sm:py-10 md:min-h-[340px] lg:min-h-[360px]",
                        isPhone &&
                          "bg-[radial-gradient(circle_at_top,rgba(98,65,232,0.2),transparent_55%),linear-gradient(180deg,#12122a,#070711)]",
                      )}
                    >
                      {isPhone ? (
                        <PhoneFrame
                          src={project.coverImage}
                          alt={`${project.title} cover`}
                          className="w-[42%] max-w-[180px] min-w-[132px] transition duration-700 group-hover:-translate-y-1 sm:max-w-[200px] md:max-w-[220px] lg:h-[88%] lg:w-auto"
                          priority={index === 0}
                          sizes="(max-width: 640px) 160px, 220px"
                        />
                      ) : null}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/30" />
                    </div>

                    <div className="flex flex-col justify-center p-5 sm:p-7 md:p-8 lg:p-10">
                      <p className="font-mono text-[10px] tracking-[0.22em] text-primary-soft uppercase sm:text-[11px] sm:tracking-[0.25em]">
                        Featured Project 0{index + 1}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-semibold text-foreground sm:mt-3 sm:text-2xl md:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <TechChip key={tech} label={tech} />
                        ))}
                      </div>

                      <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                        {project.liveUrl ? (
                          <Button asChild className="w-full sm:w-auto">
                            <Link href={project.liveUrl}>
                              Live demo
                              <ArrowUpRight className="size-4" />
                            </Link>
                          </Button>
                        ) : null}
                        <Button
                          asChild
                          variant={project.liveUrl ? "outline" : "default"}
                          className="w-full sm:w-auto"
                        >
                          <Link href={`/projects/${project.slug}`}>
                            View case study
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
