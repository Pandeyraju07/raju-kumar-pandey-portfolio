import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { APP_DEMOS } from "@/constants/demos";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, PhoneFrame, SectionHeading } from "@/components/shared";

export const metadata: Metadata = {
  title: "Android Live Demos | Raju Kumar Pandey",
  description:
    "Interactive browser demos for Emerald HRMS, Prepaid, Loans, and NBFC Admin Android apps.",
  openGraph: {
    title: "Android Live Demos | Raju Kumar Pandey",
    description:
      "Explore production Android app screens for HRMS, Prepaid, Loans, and NBFC Admin.",
    url: `${siteConfig.url}/demos`,
  },
};

export default function DemosIndexPage() {
  return (
    <main className="pb-24">
      <section className="relative overflow-hidden border-b border-border bg-surface-subtle/40 pt-28 pb-12 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Interactive Demos"
            title="Production Android Applications"
            description="Interactive walkthroughs of mobile apps engineered with Kotlin, Jetpack Compose, MVVM, and Coroutines � integrated with Spring Boot enterprise backends."
            className="mb-0 max-w-3xl"
          />
        </Container>
      </section>

      <Container className="mt-10">
        <ul className="grid gap-6 sm:grid-cols-2">
          {APP_DEMOS.map((demo) => (
            <li
              key={demo.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all hover:border-primary/50 hover:shadow-md"
            >
              <div className="flex min-h-[220px] items-center justify-center bg-surface-subtle py-8">
                <PhoneFrame
                  src={demo.coverImage}
                  alt={demo.title}
                  className="w-[140px] max-w-[160px]"
                  sizes="160px"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] tracking-wider text-primary uppercase">
                  {demo.packageId}
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-bold text-foreground">
                  {demo.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{demo.summary}</p>
                <Button asChild className="mt-5 w-full sm:w-auto gap-1.5">
                  <Link href={`/demos/${demo.slug}`}>
                    <span>Launch Interactive Demo</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
