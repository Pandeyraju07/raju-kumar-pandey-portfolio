"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { PROFILE, SECTION_IDS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Container,
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  InteractiveArchitecture,
  MetricStrip,
  Reveal,
} from "@/components/shared";

export function HeroSection() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative min-h-[92svh] overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-glow opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-60"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-muted-dim text-[11px] font-mono">Status:</span>
              <span className="text-primary font-medium">{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.75rem] lg:leading-[1.1]"
            >
              Java Backend Engineer{" "}
              <span className="gradient-text block">building systems that scale.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {PROFILE.supportingCopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.4 }}
              className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-muted"
            >
              <span className="rounded-md border border-border bg-surface px-2.5 py-1">
                Java 17
              </span>
              <span className="rounded-md border border-border bg-surface px-2.5 py-1">
                Spring Boot
              </span>
              <span className="rounded-md border border-border bg-surface px-2.5 py-1">
                RabbitMQ
              </span>
              <span className="rounded-md border border-border bg-surface px-2.5 py-1">
                MySQL & JPA
              </span>
              <span className="rounded-md border border-border bg-surface px-2.5 py-1">
                Kotlin Android
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <Button asChild size="lg" className="w-full sm:w-auto gap-2">
                <Link href={`#${SECTION_IDS.projects}`}>
                  <span>View Engineering Work</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                  <FileDown className="size-4" />
                  <span>Download Resume</span>
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-8 flex items-center gap-4 text-xs text-muted"
            >
              <span className="font-mono text-muted-dim">Connect:</span>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <GitHubIcon className="size-3.5" />
                <span>GitHub</span>
              </Link>
              <span className="text-border">�</span>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <LinkedInIcon className="size-3.5" />
                <span>LinkedIn</span>
              </Link>
              <span className="text-border">�</span>
              <Link
                href={siteConfig.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-primary"
              >
                <LeetCodeIcon className="size-3.5" />
                <span>LeetCode</span>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <InteractiveArchitecture />
          </motion.div>
        </div>

        <Reveal delay={0.2} className="mt-14 sm:mt-18">
          <MetricStrip />
        </Reveal>
      </Container>
    </section>
  );
}
