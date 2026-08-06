"use client";

import Image from "next/image";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import {
  ABOUT_STATS,
  CAREER_HIGHLIGHTS,
  EDUCATION,
  PROFILE,
  SECTION_IDS,
} from "@/constants";
import { GlassPanel, Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.about}-heading`}
        eyebrow="About"
        title="Engineering with clarity and craft"
        description="A backend-first engineer who also ships Android — focused on secure APIs, clean architecture, and reliable product delivery."
      />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <GlassPanel className="animated-gradient-border relative overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.14),transparent_40%)]"
            />
            <div className="relative flex flex-col items-center text-center">
              <div className="relative size-40 overflow-hidden rounded-full border-2 border-white/15 shadow-[0_20px_50px_-20px_rgba(59,130,246,0.55)] sm:size-48">
                <Image
                  src="/images/profile/raju-dp.png"
                  alt={PROFILE.name}
                  fill
                  unoptimized
                  className="object-cover object-top"
                  sizes="192px"
                  priority
                />
              </div>
              <p className="mt-5 font-heading text-xl font-semibold text-foreground">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-sm text-muted">{PROFILE.roles[0]}</p>

              <div className="mt-6 w-full space-y-3 text-left">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="size-4 text-accent" />
                  {PROFILE.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Sparkles className="size-4 text-primary" />
                  {PROFILE.availability}
                </div>
              </div>
            </div>
          </GlassPanel>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.08}>
            <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p className="text-foreground/90">{PROFILE.summary}</p>
              <p>{PROFILE.aboutExtended}</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <GlassPanel className="p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-foreground">
                <GraduationCap className="size-4 text-secondary" />
                Education
              </div>
              <p className="font-heading text-lg font-semibold text-foreground">
                {EDUCATION.degree}
              </p>
              <p className="mt-1 text-sm text-muted">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>
              <p className="mt-2 font-mono text-xs tracking-wide text-accent">
                {EDUCATION.startDate} – {EDUCATION.endDate} · {EDUCATION.score}
              </p>
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {CAREER_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm leading-relaxed text-muted"
                >
                  <span className="mb-2 block h-1 w-8 rounded-full bg-gradient-to-r from-primary to-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT_STATS.map((stat, index) => (
          <Reveal key={stat.label} delay={0.05 * index}>
            <div
              className={cn(
                "rounded-3xl border border-white/8 bg-surface/50 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-primary/30",
              )}
            >
              <p className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{stat.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
