"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, FileDown } from "lucide-react";
import { PROFILE, PROJECTS, SECTION_IDS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Container,
  GitHubIcon,
  GradientOrb,
  MagneticButton,
  ParallaxLayer,
  PhoneFrame,
} from "@/components/shared";
import { motionTokens } from "@/config/design-tokens";

const showcase = PROJECTS.slice(0, 3);
const mobileShowcase = PROJECTS[0];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16"
    >
      <div aria-hidden className="bg-hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <ParallaxLayer speed={0.06} className="pointer-events-none absolute inset-0">
        <GradientOrb
          className="-top-10 left-0 size-[18rem] opacity-70 sm:size-[26rem] sm:opacity-80"
          color="primary"
        />
        <GradientOrb
          className="right-0 bottom-10 size-[16rem] opacity-60 sm:size-[22rem] sm:opacity-70"
          color="secondary"
        />
      </ParallaxLayer>

      <Container className="relative z-10" width="wide">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easeOut }}
            className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-md sm:mb-6">
              <span className="size-1.5 rounded-full bg-success shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase sm:text-[11px] sm:tracking-[0.18em]">
                Open to Backend & Android roles
              </p>
            </div>

            <h1 className="font-heading text-[2.15rem] leading-[1.08] font-semibold tracking-tight text-foreground xs:text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[3.75rem] xl:text-[4.25rem]">
              <span className="block text-muted">Hi, I&apos;m</span>
              <span className="gradient-text mt-1 block break-words">{PROFILE.name}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg md:text-xl lg:mx-0">
              {PROFILE.headline}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 lg:justify-start">
              {["Java 17", "Spring Boot", "Kotlin", "RabbitMQ"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-surface/60 px-3 py-1 font-mono text-[11px] text-foreground/80 sm:text-xs"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              <MagneticButton className="w-full sm:w-auto">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href={`#${SECTION_IDS.projects}`}>
                    View work
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                    <FileDown className="size-4" />
                    Resume
                  </Link>
                </Button>
              </MagneticButton>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="mx-auto inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-muted transition hover:border-primary/40 hover:text-foreground sm:mx-0"
              >
                <GitHubIcon className="size-4" />
              </Link>
            </div>
          </motion.div>

          {/* Mobile / tablet single phone */}
          {mobileShowcase ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1,
                duration: motionTokens.duration.slow,
                ease: motionTokens.easeOut,
              }}
              className="relative mx-auto w-full max-w-[220px] sm:max-w-[240px] lg:hidden"
            >
              <div
                aria-hidden
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_65%)] blur-2xl"
              />
              <PhoneFrame
                src={mobileShowcase.coverImage}
                alt={mobileShowcase.title}
                className="relative w-full"
                sizes="240px"
                priority
              />
            </motion.div>
          ) : null}

          {/* Desktop phone stack */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.12,
              duration: motionTokens.duration.slow,
              ease: motionTokens.easeOut,
            }}
            className="relative mx-auto hidden w-full max-w-md lg:block xl:max-w-lg"
          >
            <div
              aria-hidden
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_65%)] blur-2xl"
            />
            <div className="relative flex items-end justify-center gap-3 xl:gap-4">
              {showcase.map((project, index) => (
                <div
                  key={project.id}
                  className={
                    index === 1
                      ? "relative z-10 w-[42%] -translate-y-4"
                      : index === 0
                        ? "relative w-[30%] translate-y-6 opacity-80"
                        : "relative w-[30%] translate-y-8 opacity-70"
                  }
                >
                  <div className="overflow-hidden rounded-[1.35rem] border border-white/15 bg-[#0a0f1c] p-1.5 shadow-[0_30px_80px_-28px_rgba(0,0,0,0.95)]">
                    <div className="mb-1.5 flex justify-center">
                      <span className="h-1 w-10 rounded-full bg-white/15" />
                    </div>
                    <div className="relative aspect-[9/19] overflow-hidden rounded-[1rem]">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover object-top"
                        sizes="(min-width: 1280px) 200px, 180px"
                        priority={index === 1}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-12 flex justify-center sm:mt-16 lg:mt-20"
        >
          <Link
            href={`#${SECTION_IDS.about}`}
            className="group inline-flex flex-col items-center gap-2 text-[11px] tracking-[0.28em] text-muted uppercase transition hover:text-foreground"
            aria-label="Scroll to about section"
          >
            Scroll
            <span className="flex h-10 w-6 items-start justify-center rounded-full border border-border pt-1.5">
              <ArrowDown className="size-3 animate-bounce" />
            </span>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
