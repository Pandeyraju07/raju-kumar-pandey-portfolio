import Link from "next/link";
import { FileDown } from "lucide-react";
import { NAV_ITEMS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Container,
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  RkpMonogram,
} from "@/components/shared";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-subtle/50 py-12 sm:py-16">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <RkpMonogram size="md" />
            <div>
              <p className="font-heading text-base font-bold text-foreground">
                {siteConfig.name}
              </p>
              <p className="font-mono text-xs text-primary">
                Java Backend Engineer
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted sm:text-sm">
            Building reliable, high-performance distributed backend architectures with Spring Boot, RabbitMQ, and relational databases � paired with native Android craftsmanship.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Button asChild size="sm">
              <Link href="#contact">Hire Me</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                <FileDown className="size-3.5" />
                <span>Resume</span>
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:gap-14">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Sections
            </p>
            <nav aria-label="Footer Navigation" className="mt-3 flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs text-muted transition hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Profiles & Code
            </p>
            <div className="mt-3 flex flex-col space-y-2">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-muted transition hover:text-primary"
              >
                <GitHubIcon className="size-3.5" />
                <span>GitHub (@Pandeyraju07)</span>
              </Link>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-muted transition hover:text-primary"
              >
                <LinkedInIcon className="size-3.5" />
                <span>LinkedIn</span>
              </Link>
              <Link
                href={siteConfig.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-muted transition hover:text-primary"
              >
                <LeetCodeIcon className="size-3.5" />
                <span>LeetCode (300+ Solved)</span>
              </Link>
              <Link
                href={siteConfig.links.email}
                className="text-xs text-muted transition hover:text-primary"
              >
                {siteConfig.creator.email}
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-12 border-t border-border/80 pt-6">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-xs text-muted">
            � {year} {siteConfig.name} � Engineered with Next.js 15, TypeScript & Tailwind CSS
          </p>
          <p className="font-mono text-[11px] text-muted-dim">
            Noida, Uttar Pradesh, India
          </p>
        </div>
      </Container>
    </footer>
  );
}
