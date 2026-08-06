"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon, MagneticButton } from "@/components/shared";
import { useActiveSection } from "@/hooks/use-active-section";
import { useLockBody } from "@/hooks/use-lock-body";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();

  useLockBody(open);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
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

  function handleNavClick() {
    setOpen(false);
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/5 bg-background/70 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 pt-[env(safe-area-inset-top)] sm:h-16 sm:px-6 md:h-[4.25rem] lg:px-10 xl:max-w-7xl">
          <Link
            href="#hero"
            className="group min-w-0 font-heading text-sm font-semibold tracking-tight text-foreground sm:text-base"
            onClick={handleNavClick}
          >
            <span className="gradient-text">Raju</span>
            <span className="hidden text-muted transition group-hover:text-foreground sm:inline">
              {" "}
              Kumar Pandey
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                    isActive ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-gradient-to-r from-primary via-secondary to-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <MagneticButton>
              <Button asChild variant="outline" size="sm">
                <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                  Resume
                </Link>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild size="sm">
                <Link href="#contact">Hire me</Link>
              </Button>
            </MagneticButton>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
              aria-label="Close menu overlay"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              aria-label="Mobile"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-[4.5rem] max-h-[min(80vh,640px)] overflow-y-auto rounded-3xl border border-white/10 bg-surface/95 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-4 sm:p-5"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const sectionId = item.href.replace("#", "");
                  const isActive = activeSection === sectionId;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={handleNavClick}
                      className={cn(
                        "rounded-2xl px-4 py-3 text-base transition",
                        isActive
                          ? "bg-primary/15 text-foreground"
                          : "text-muted hover:bg-white/5 hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button asChild variant="outline">
                  <Link
                    href={siteConfig.links.resume}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleNavClick}
                  >
                    Resume
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="#contact" onClick={handleNavClick}>
                    Hire me
                  </Link>
                </Button>
              </div>

              <div className="mt-5 flex items-center justify-center gap-3">
                <Link
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-border p-2.5 text-muted transition hover:text-foreground"
                >
                  <GitHubIcon className="size-4" />
                </Link>
                <Link
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-border p-2.5 text-muted transition hover:text-foreground"
                >
                  <LinkedInIcon className="size-4" />
                </Link>
                <Link
                  href={siteConfig.links.email}
                  aria-label="Email"
                  className="rounded-full border border-border p-2.5 text-muted transition hover:text-foreground"
                >
                  <Mail className="size-4" />
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
