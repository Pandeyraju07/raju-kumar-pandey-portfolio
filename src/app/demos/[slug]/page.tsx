import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { APP_DEMOS, getDemoBySlug } from "@/constants/demos";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, TechChip } from "@/components/shared";
import { InteractivePhoneDemo } from "@/features/demos/interactive-phone-demo";

type DemoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return APP_DEMOS.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({
  params,
}: DemoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);
  if (!demo) return { title: "Demo not found" };

  return {
    title: `${demo.title} Live Demo`,
    description: demo.summary,
    openGraph: {
      title: `${demo.title} Live Demo`,
      description: demo.summary,
      images: [demo.coverImage],
      url: `${siteConfig.url}/demos/${demo.slug}`,
    },
  };
}

function apkAvailable(apkPath?: string) {
  if (!apkPath) return false;
  if (/^https?:\/\//i.test(apkPath)) return true;
  return existsSync(path.join(process.cwd(), "public", apkPath));
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);
  if (!demo) notFound();

  const canDownload = apkAvailable(demo.apkPath);

  return (
    <main className="pb-24">
      <section className="relative overflow-hidden border-b border-white/5 pt-24 pb-10 sm:pt-28 sm:pb-12">
        <div aria-hidden className="bg-hero-glow pointer-events-none absolute inset-0" />
        <Container className="relative z-10">
          <Button asChild variant="ghost" className="mb-6 -ml-2">
            <Link href="/demos">
              <ArrowLeft className="size-4" />
              All demos
            </Link>
          </Button>

          <p className="font-mono text-[10px] tracking-[0.24em] text-accent uppercase sm:text-xs">
            Live demo · {demo.packageId}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-[1.75rem] font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {demo.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{demo.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {demo.technologies.map((tech) => (
              <TechChip key={tech} label={tech} />
            ))}
          </div>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {canDownload && demo.apkPath ? (
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a
                  href={demo.apkPath}
                  download={demo.apkPath.startsWith("http") ? undefined : true}
                  target={demo.apkPath.startsWith("http") ? "_blank" : undefined}
                  rel={demo.apkPath.startsWith("http") ? "noreferrer" : undefined}
                >
                  <Download className="size-4" />
                  Download APK
                </a>
              </Button>
            ) : null}
            {demo.relatedProjectSlug ? (
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href={`/projects/${demo.relatedProjectSlug}`}>
                  Case study
                  <ExternalLink className="size-4" />
                </Link>
              </Button>
            ) : null}
          </div>
        </Container>
      </section>

      <Container className="mt-10">
        <div className="rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.14),transparent_55%),linear-gradient(180deg,#0b1220,#030712)] px-4 py-10 sm:rounded-[2rem] sm:px-8 sm:py-14">
          <InteractivePhoneDemo title={demo.title} images={demo.gallery} />
          <p className="mx-auto mt-8 max-w-lg text-center text-sm text-muted">
            Use the arrows to walk through real production screens from{" "}
            <span className="font-mono text-foreground/80">{demo.appFolder}</span>.
            {canDownload
              ? " Install the APK on an Android device for the full native experience."
              : " Browser demo is available now; APK download will appear when the build is published."}
          </p>
        </div>
      </Container>
    </main>
  );
}
