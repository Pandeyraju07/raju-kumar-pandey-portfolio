"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon, RkpMonogram } from "@/components/shared";
import { useTheme } from "@/components/providers";
import { useActiveSection } from "@/hooks/use-active-section";
import { useLockBody } from "@/hooks/use-lock-body";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useLockBody(open);

  useEffect(() => {
    setMounted(true);
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl border px-3 transition-all duration-300 sm:h-16 sm:px-4",
            scrolled
              ? "border-border bg-surface/90 shadow-md backdrop-blur-xl"
              : "border-transparent bg-surface/60 backdrop-blur-sm"
          )}
        >
          {/* Logo / Monogram */}
          <Link
            href="/#hero"
            className="flex items-center gap-2.5 px-1 font-heading text-sm font-bold tracking-tight transition-opacity hover:opacity-85 sm:text-base"
            onClick={() => setOpen(false)}
          >
            <RkpMonogram size="sm" />
            <div className="hidden flex-col xs:flex">
              <span className="text-foreground leading-tight">Raju Kumar Pandey</span>
              <span className="font-mono text-[10px] text-muted leading-none">Java Backend Engineer</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav
            className="hidden items-center gap-1 rounded-xl border border-border/60 bg-surface-subtle/70 px-2 py-1 backdrop-blur-md lg:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace("/#", "").replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-primary/10 border border-primary/20"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/50 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                title={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-4 text-amber-400" />
                ) : (
                  <Moon className="size-4 text-slate-700" />
                )}
              </button>
            )}

            {/* Social Links on Desktop */}
            <div className="hidden items-center gap-1 sm:flex">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <GitHubIcon className="size-4" />
              </Link>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <LinkedInIcon className="size-4" />
              </Link>
            </div>

            {/* Resume CTA */}
            <Button asChild size="sm" variant="default" className="hidden sm:inline-flex gap-1.5">
              <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                <span>Resume</span>
                <FileDown className="size-3.5" />
              </Link>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-20 flex w-[min(92vw,26rem)] flex-col gap-2 rounded-2xl border border-border bg-surface p-4 shadow-xl"
              aria-label="Mobile Navigation"
            >
              <div className="mb-2 flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <RkpMonogram size="sm" />
                  <span className="font-heading text-sm font-semibold text-foreground">
                    Navigation
                  </span>
                </div>
                {mounted && (
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs text-muted"
                  >
                    {resolvedTheme === "dark" ? (
                      <>
                        <Sun className="size-3.5 text-amber-400" />
                        <span>Light mode</span>
                      </>
                    ) : (
                      <>
                        <Moon className="size-3.5 text-slate-700" />
                        <span>Dark mode</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface-subtle"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="size-3.5 text-muted-dim" />
                </Link>
              ))}

              <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
                <Button asChild className="w-full">
                  <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                    <FileDown className="size-4" />
                    Download Resume
                  </Link>
                </Button>
                <div className="flex gap-2">
                  <Button asChild variant="outline" className="flex-1">
                    <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
                      <GitHubIcon className="size-4" />
                      GitHub
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1">
                    <Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                      <LinkedInIcon className="size-4" />
                      LinkedIn
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
