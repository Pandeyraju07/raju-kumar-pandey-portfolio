"use client";

import Image from "next/image";
import {
  MapPin,
  ShieldAlert,
  Server,
  Database,
  Radio,
  Smartphone,
  GraduationCap,
  Layers,
} from "lucide-react";
import { EDUCATION, PROFILE, SECTION_IDS } from "@/constants";
import {
  Reveal,
  Section,
  SectionHeading,
  CopyButton,
} from "@/components/shared";

const CAPABILITY_PILLARS = [
  {
    icon: Server,
    title: "Backend Architecture",
    detail: "Java 17, Spring Boot, Spring MVC, REST APIs, Microservices & Clean Architecture.",
  },
  {
    icon: ShieldAlert,
    title: "Enterprise Security",
    detail: "Stateless JWT authentication, fine-grained RBAC filters, and RFC 7807 problem details.",
  },
  {
    icon: Radio,
    title: "Asynchronous Messaging",
    detail: "RabbitMQ event queues, topic exchanges, DLX retries, and decoupled notification pipelines.",
  },
  {
    icon: Database,
    title: "Data & Persistence",
    detail: "MySQL 8.0, Spring Data JPA, Hibernate query tuning, HikariCP, and index optimization.",
  },
  {
    icon: Smartphone,
    title: "Android Engineering",
    detail: "Kotlin, Jetpack Compose, MVVM, Retrofit, Coroutines, and Material Design 3.",
  },
  {
    icon: Layers,
    title: "Production Craft",
    detail: "JUnit 5, Mockito, Docker containerization, ELK structured logging, and Agile delivery.",
  },
];

export function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} className="border-t border-border">
      <SectionHeading
        id={`${SECTION_IDS.about}-heading`}
        eyebrow="Engineering Identity"
        title="Engineering with a backend-first mindset."
        description="Focused on high-reliability distributed services, robust transaction semantics, and production Android apps."
      />

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-5">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-border shadow-sm sm:size-28">
                <Image
                  src="/images/profile/raju-dp.png"
                  alt={PROFILE.name}
                  fill
                  unoptimized
                  className="object-cover object-top"
                  sizes="112px"
                  priority
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {PROFILE.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-primary font-medium">
                  {PROFILE.primaryRole}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {PROFILE.secondaryRoles}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5 text-primary" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-sm leading-relaxed text-muted">
                {PROFILE.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {PROFILE.aboutExtended}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-border bg-surface-subtle p-3 text-xs">
              <span className="font-mono text-muted truncate">pandeyraju071@gmail.com</span>
              <CopyButton text="pandeyraju071@gmail.com" label="Copy" />
            </div>

            <div className="mt-6 rounded-xl border border-border bg-surface-subtle p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-foreground uppercase tracking-wider">
                <GraduationCap className="size-4 text-primary" />
                <span>Education</span>
              </div>
              <p className="mt-2 font-heading text-sm font-semibold text-foreground">
                {EDUCATION.degree}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {EDUCATION.institution} � {EDUCATION.location}
              </p>
              <div className="mt-2 flex items-center justify-between font-mono text-xs text-muted">
                <span>{EDUCATION.startDate} � {EDUCATION.endDate}</span>
                <span className="font-bold text-primary">{EDUCATION.score}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-7">
              <h4 className="font-mono text-xs font-bold tracking-wider text-muted uppercase">
                Core Engineering Capabilities
              </h4>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {CAPABILITY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="group rounded-xl border border-border bg-surface-subtle p-3.5 transition-colors hover:border-primary/50"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface text-primary border border-border">
                          <Icon className="size-3.5" />
                        </div>
                        <h5 className="font-heading text-xs font-semibold text-foreground">
                          {pillar.title}
                        </h5>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {pillar.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-7">
              <h4 className="font-mono text-xs font-bold tracking-wider text-muted uppercase">
                Production Enterprise Domains Shipped
              </h4>
              <div className="mt-4 space-y-3">
                {PROFILE.domains.map((domain) => (
                  <div
                    key={domain.title}
                    className="flex flex-col gap-1 rounded-xl border border-border bg-surface-subtle p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-primary" />
                        <h5 className="font-heading text-xs font-semibold text-foreground">
                          {domain.title}
                        </h5>
                      </div>
                      <p className="mt-1 text-xs text-muted pl-3.5">
                        {domain.description}
                      </p>
                    </div>
                    <span className="mt-2 sm:mt-0 shrink-0 self-start sm:self-center rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted-dim">
                      {domain.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
