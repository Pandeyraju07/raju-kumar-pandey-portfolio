"use client";

import { SKILLS, SECTION_IDS } from "@/constants";
import { Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

const FEATURED = SKILLS.filter((skill) => skill.highlight).map((skill) => skill.name);

export function TechStackSection() {
  return (
    <Section id={SECTION_IDS.techStack} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.techStack}-heading`}
        eyebrow="Tech stack"
        title="Systems & tooling"
        description="The core tools behind secure APIs, messaging workflows, data layers, and Android delivery."
        align="center"
      />

      <Reveal>
        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_60%)]"
          />
          <ul className="relative flex flex-wrap items-center justify-center gap-3">
            {FEATURED.map((name, index) => (
              <li
                key={name}
                className={cn(
                  "rounded-full border border-white/10 bg-surface/60 px-4 py-2 font-mono text-sm text-foreground backdrop-blur-xl transition hover:-translate-y-1 hover:border-primary/40",
                  index % 3 === 0 && "hover:border-accent/40",
                  index % 3 === 1 && "hover:border-secondary/40",
                )}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
