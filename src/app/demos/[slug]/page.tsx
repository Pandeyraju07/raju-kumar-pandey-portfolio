import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { APP_DEMOS, getDemoBySlug } from "@/constants/demos";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared";
import { InteractivePhoneDemo } from "@/features/demos/interactive-phone-demo";
import { ApkDownloadButton } from "@/features/demos/apk-download-button";
import { getApkUrl } from "@/server/apk-registry";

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
  if (!demo) return { title: "Demo Not Found" };

  return {
    title: `${demo.title} � Android Live Demo | Raju Kumar Pandey`,
    description: demo.summary,
    openGraph: {
      title: `${demo.title} � Live Demo`,
      description: demo.summary,
      images: [demo.coverImage],
      url: `${siteConfig.url}/demos/${demo.slug}`,
    },
  };
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);
  if (!demo) notFound();

  const canDownload = Boolean(demo.hasApkDownload && getApkUrl(demo.slug));

  return (
    <main className="pb-24">
      <section className="relative overflow-hidden border-b border-border bg-surface-subtle/40 pt-28 pb-12 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <Container className="relative z-10">
          <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 gap-1.5">
            <Link href="/demos">
              <ArrowLeft className="size-4" />
              <span>All Interactive Demos</span>
            </Link>
          </Button>

          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            Live Android Demo � {demo.packageId}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {demo.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{demo.description}</p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {demo.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground/80 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {canDownload ? <ApkDownloadButton slug={demo.slug} appTitle={demo.title} /> : null}
            {demo.relatedProjectSlug && (
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                <Link href={`/projects/${demo.relatedProjectSlug}`}>
                  <span>View Case Study & Architecture</span>
                  <ExternalLink className="size-4" />
                </Link>
              </Button>
            )}
          </div>
        </Container>
      </section>

      <Container className="mt-10">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10">
          <InteractivePhoneDemo title={demo.title} images={demo.gallery} />
          <p className="mx-auto mt-8 max-w-lg text-center text-xs text-muted">
            Step through real production screens from{" "}
            <span className="font-mono text-foreground font-semibold">{demo.appFolder}</span>.
            {canDownload
              ? " Verified APK download is available for authorized security reviewers."
              : " In-browser preview active; built against Spring Boot REST backend endpoints."}
          </p>
        </div>
      </Container>
    </main>
  );
}
