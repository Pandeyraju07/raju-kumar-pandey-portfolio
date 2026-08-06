import Link from "next/link";
import { NAV_ITEMS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, GitHubIcon, LinkedInIcon } from "@/components/shared";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-10 sm:py-14">
      <Container className="flex flex-col gap-8 sm:gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <p className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
            Let’s build something <span className="gradient-text">reliable</span>.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Open to Java Backend, Spring Boot, and Android opportunities.
          </p>
          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild className="w-full sm:w-auto">
              <Link href="#contact">Start a conversation</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer">
                Resume
              </Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-12">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-2.5 text-muted transition hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 p-2.5 text-muted transition hover:text-foreground"
            >
              <LinkedInIcon className="size-4" />
            </Link>
          </div>
        </div>
      </Container>

      <Container className="mt-12 border-t border-white/5 pt-6">
        <p className="text-xs text-muted">
          © {year} {siteConfig.name}. Built with Next.js & TypeScript.
        </p>
      </Container>
    </footer>
  );
}
