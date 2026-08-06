import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { APP_DEMOS } from "@/constants/demos";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, PhoneFrame, SectionHeading } from "@/components/shared";

export const metadata: Metadata = {
  title: "Android Live Demos",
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
      <section className="relative overflow-hidden border-b border-white/5 pt-24 pb-12 sm:pt-28">
        <div aria-hidden className="bg-hero-glow pointer-events-none absolute inset-0" />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Live demos"
            title="Android apps you can explore in the browser"
            description="Native Android apps cannot run on Vercel — these interactive demos walk through production screens, with APK downloads when available."
            className="mb-0 max-w-3xl"
          />
        </Container>
      </section>

      <Container className="mt-10">
        <ul className="grid gap-6 sm:grid-cols-2">
          {APP_DEMOS.map((demo) => (
            <li
              key={demo.id}
              className="overflow-hidden rounded-[1.5rem] border border-white/8 bg-surface/50"
            >
              <div className="flex min-h-[220px] items-center justify-center bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.14),transparent_55%),linear-gradient(180deg,#0b1220,#030712)] py-8">
                <PhoneFrame
                  src={demo.coverImage}
                  alt={demo.title}
                  className="w-[38%] max-w-[150px]"
                  sizes="150px"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
                  {demo.appFolder}
                </p>
                <h2 className="mt-2 font-heading text-xl font-semibold text-foreground">
                  {demo.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{demo.summary}</p>
                <Button asChild className="mt-5 w-full sm:w-auto">
                  <Link href={`/demos/${demo.slug}`}>
                    Open live demo
                    <ArrowUpRight className="size-4" />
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
