"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ExternalLink, FileDown } from "lucide-react";
import { ABOUT_STATS, PROFILE, SECTION_IDS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/shared";

function RotatingTitle({ titles }: { titles: readonly string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % titles.length);
    }, 3000);
    return () => clearInterval(id);
  }, [titles]);

  return (
    <div className="relative mx-auto h-[1.35em] max-w-4xl overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={titles[index]}
          initial={{ y: 48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -48, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-primary-bright via-accent to-primary-soft bg-clip-text text-transparent"
        >
          {titles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-4 text-center">
      <div className="text-2xl font-bold text-primary-soft md:text-3xl">{value}</div>
      <div className="mt-0.5 text-xs text-muted">{label}</div>
    </div>
  );
}

export function HeroSection() {
  const heroStats = [
    { value: ABOUT_STATS[0].value, label: "REST APIs shipped" },
    { value: ABOUT_STATS[3].value, label: "Years experience" },
    { value: ABOUT_STATS[1].value, label: "DSA problems" },
  ];

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[500px] w-full max-w-[860px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(98,65,232,0.22)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl pt-20 pb-24 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary-soft"
        >
          <span className="size-1.5 animate-pulse-glow rounded-full bg-primary-bright" />
          {PROFILE.availability}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="mb-4 font-heading text-4xl font-black tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text-bright">{PROFILE.name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mb-6 font-heading text-xl font-bold sm:text-3xl md:text-4xl lg:text-5xl"
        >
          <RotatingTitle titles={PROFILE.roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mb-4 max-w-2xl text-base text-muted md:text-lg"
        >
          {PROFILE.headline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mx-auto mb-10 max-w-xl text-sm text-muted-dim italic"
        >
          &ldquo;{PROFILE.motto}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mb-12 flex flex-wrap items-center justify-center gap-3 sm:mb-16 sm:gap-4"
        >
          <MagneticButton>
            <Button asChild size="lg">
              <Link href={`#${SECTION_IDS.projects}`}>
                View My Work
                <ExternalLink className="size-4" />
              </Link>
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button asChild variant="outline" size="lg">
              <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                Download Resume
                <FileDown className="size-4" />
              </Link>
            </Button>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-6 border-t border-white/5 pt-8 md:gap-0"
        >
          {heroStats.map((stat, index) => (
            <div key={stat.label} className="flex items-center">
              {index > 0 ? (
                <div className="mx-6 hidden h-10 w-px bg-white/10 md:mx-10 md:block" aria-hidden />
              ) : null}
              <HeroStat value={stat.value} label={stat.label} />
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <Link
          href={`#${SECTION_IDS.about}`}
          className="flex flex-col items-center gap-2 text-muted-dim transition-colors hover:text-primary-soft"
          aria-label="Scroll to about"
        >
          <span className="text-[11px] tracking-[0.28em] uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
}
