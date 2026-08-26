"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PROJECTS, SECTION_IDS } from "@/constants";
import { Button } from "@/components/ui/button";
import {
  PhoneFrame,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/shared";

export function ProjectsSection() {
  return (
    <Section id={SECTION_IDS.projects} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.projects}-heading`}
        eyebrow="Case Studies"
        title="Featured Engineering Projects"
        description="Production platforms engineered with Spring Boot, secure REST APIs, RabbitMQ, and companion Android applications."
      />

      <div className="flex flex-col gap-10">
        {PROJECTS.map((project, index) => {
          const isEven = index % 2 === 0;

          return (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="group overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg sm:p-8 lg:p-10">
                <div
                  className={`grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 ${
                    isEven ? "" : "lg:[&>*:first-child]:order-2"
                  }`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-primary">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted">
                        {project.domain}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-primary font-medium">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 space-y-2 rounded-xl border border-border bg-surface-subtle p-3.5 text-xs">
                      <div>
                        <span className="font-mono text-[10px] font-semibold text-muted-dim uppercase block">
                          Problem Space:
                        </span>
                        <p className="text-muted leading-relaxed">
                          {project.caseStudy.problem}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-border/60">
                        <span className="font-mono text-[10px] font-semibold text-primary uppercase block">
                          Engineering Solution:
                        </span>
                        <p className="text-foreground/90 leading-relaxed">
                          {project.caseStudy.solution}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs text-foreground/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Button asChild>
                        <Link href={`/projects/${project.slug}`}>
                          <span>View Full Case Study</span>
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                      {project.liveUrl && (
                        <Button asChild variant="outline">
                          <Link href={project.liveUrl}>
                            <span>Interactive Demo</span>
                            <ExternalLink className="size-4" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface-subtle p-6 sm:min-h-[360px]">
                    <div className="relative flex justify-center">
                      <PhoneFrame
                        src={project.coverImage}
                        alt={`${project.title} Preview`}
                        className="w-[200px] max-w-[220px] transition-transform duration-500 group-hover:-translate-y-1 sm:w-[220px]"
                        priority={index === 0}
                      />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
