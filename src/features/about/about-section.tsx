"use client";

import Image from "next/image";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import {
  ABOUT_STATS,
  CAREER_HIGHLIGHTS,
  EDUCATION,
  PROFILE,
  SECTION_IDS,
  SKILLS,
} from "@/constants";
import { GlassPanel, Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

const MARQUEE_A = SKILLS.filter((s) =>
  ["languages", "backend", "databases"].includes(s.category),
).map((s) => s.name);

const MARQUEE_B = SKILLS.filter((s) =>
  ["android", "messaging", "devops", "concepts"].includes(s.category),
).map((s) => s.name);

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden py-2">
      <div
        className={cn(
          "flex w-max gap-3",
          reverse ? "animate-marquee-rtl" : "animate-marquee-ltr",
        )}
      >
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm whitespace-nowrap text-muted"
          >
            {item}
            <span className="ml-2 text-primary-soft">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.about}-heading`}
        eyebrow="Who I Am"
        title="About Me"
        description="Java Backend Developer skilled in Spring Boot, secure APIs, and Android — based in Noida, India."
        align="center"
        className="mx-auto"
      />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <GlassPanel className="animated-gradient-border relative overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(98,65,232,0.22),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.12),transparent_40%)]"
            />
            <div className="relative flex flex-col items-center text-center">
              <div className="relative size-40 overflow-hidden rounded-full border-2 border-primary/30 shadow-[0_20px_50px_-20px_rgba(98,65,232,0.7)] sm:size-48">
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
              <p className="mt-1 text-sm text-primary-soft">{PROFILE.roles[0]}</p>

              <div className="mt-6 grid w-full grid-cols-3 gap-2">
                {ABOUT_STATS.slice(0, 3).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] px-2 py-3"
                  >
                    <p className="font-heading text-lg font-bold text-primary-soft">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[10px] tracking-wide text-muted uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 w-full space-y-3 text-left">
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="size-4 text-accent" />
                  {PROFILE.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Sparkles className="size-4 text-primary-soft" />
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
                <GraduationCap className="size-4 text-primary-soft" />
                Education
              </div>
              <p className="font-heading text-lg font-semibold text-foreground">
                {EDUCATION.degree}
              </p>
              <p className="mt-1 text-sm text-muted">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>
              <p className="mt-2 text-sm text-primary-soft">
                {EDUCATION.startDate} – {EDUCATION.endDate} · {EDUCATION.score}
              </p>
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="grid gap-2 sm:grid-cols-2">
              {CAREER_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-muted"
                >
                  <span className="mr-2 text-primary-soft">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1} className="mt-12 space-y-1">
        <MarqueeRow items={MARQUEE_A} />
        <MarqueeRow items={MARQUEE_B} reverse />
      </Reveal>
    </Section>
  );
}
