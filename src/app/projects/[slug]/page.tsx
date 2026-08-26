import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ExternalLink,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Container,
  PhoneFrame,
  PhoneGallery,
} from "@/components/shared";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} � Case Study | Raju Kumar Pandey`,
    description: project.summary,
    openGraph: {
      title: `${project.title} � Case Study`,
      description: project.summary,
      images: [project.coverImage],
      url: `${siteConfig.url}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { caseStudy } = project;

  return (
    <main className="pb-24">
      <section className="relative overflow-hidden border-b border-border bg-surface-subtle/40 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <Container className="relative z-10">
          <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 gap-1.5">
            <Link href="/#projects">
              <ArrowLeft className="size-4" />
              <span>Back to all projects</span>
            </Link>
          </Button>

          <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold uppercase tracking-wider">
            <span>Case Study</span>
            <span>�</span>
            <span>{project.domain}</span>
          </div>

          <h1 className="mt-3 max-w-4xl font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground/90 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <Button asChild>
                <Link href={project.liveUrl}>
                  <span>Interactive App Demo</span>
                  <ExternalLink className="size-4" />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/#contact">
                <span>Discuss This Architecture</span>
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <Container className="mt-12 space-y-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-center">
          <div className="flex justify-center rounded-2xl border border-border bg-surface-subtle p-8">
            <PhoneFrame
              src={project.coverImage}
              alt={`${project.title} cover`}
              className="w-full max-w-[240px] sm:max-w-[280px]"
              priority
            />
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <span className="font-mono text-[10px] font-semibold text-primary uppercase block">
                Engineering Role & Scope
              </span>
              <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                {caseStudy.role}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                Responsible for architecting secure REST endpoints, designing relational schemas, building asynchronous RabbitMQ pipelines, and integrating native Android frontend modules.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <span className="font-mono text-[10px] font-semibold text-muted-dim uppercase block">
                The Problem
              </span>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {caseStudy.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <span className="font-mono text-[10px] font-semibold text-primary uppercase block">
                The Engineering Solution
              </span>
              <p className="mt-2 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                {caseStudy.solution}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 border-b border-border pb-4">
            <Layers className="size-5 text-primary" />
            <h2 className="font-heading text-xl font-bold text-foreground">
              System Architecture & Data Flow
            </h2>
          </div>

          <p className="mt-4 text-sm text-muted">
            {caseStudy.architectureSummary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {caseStudy.architectureNodes.map((node, index) => (
              <div
                key={node.name}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-4"
              >
                <div>
                  <span className="font-mono text-[10px] text-primary font-bold uppercase">
                    Stage 0{index + 1} � {node.type}
                  </span>
                  <h4 className="mt-1.5 font-heading text-sm font-bold text-foreground">
                    {node.name}
                  </h4>
                  <p className="font-mono text-[11px] text-muted-dim">{node.technology}</p>
                  <p className="mt-2 text-xs text-muted leading-relaxed">
                    {node.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 border-b border-border pb-4">
            <Lightbulb className="size-5 text-primary" />
            <h2 className="font-heading text-xl font-bold text-foreground">
              Key Engineering Decisions & Trade-Offs
            </h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {caseStudy.engineeringDecisions.map((dec, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-5"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-primary">
                    Decision #{idx + 1}
                  </span>
                  <h4 className="mt-1 font-heading text-sm font-bold text-foreground">
                    {dec.decision}
                  </h4>
                  <div className="mt-3 space-y-2 text-xs">
                    <div>
                      <span className="font-mono text-[10px] text-muted-dim uppercase block">Why:</span>
                      <p className="text-muted leading-relaxed">{dec.reason}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60">
                  <span className="font-mono text-[10px] text-primary uppercase block">Impact:</span>
                  <p className="mt-0.5 text-xs text-foreground/90 font-medium">{dec.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <CheckCircle2 className="size-4.5 text-primary" />
              <h3 className="font-heading text-lg font-bold text-foreground">
                Key Features Delivered
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {caseStudy.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm">
                  <span className="size-1.5 rounded-full bg-primary shrink-0 mt-2" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <AlertTriangle className="size-4.5 text-amber-500" />
              <h3 className="font-heading text-lg font-bold text-foreground">
                Technical Challenges Overcome
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {caseStudy.challenges.map((challenge, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm">
                  <span className="size-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-subtle p-6 sm:p-8">
          <span className="font-mono text-xs font-semibold text-primary uppercase block">
            Production Outcome
          </span>
          <p className="mt-2 text-sm leading-relaxed text-foreground font-medium sm:text-base">
            {caseStudy.outcome}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Production App Screens
            </h2>
            <span className="font-mono text-xs text-muted">
              {project.gallery.length} Verified Screens
            </span>
          </div>
          <PhoneGallery images={project.gallery} title={project.title} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Button asChild variant="outline">
            <Link href="/#projects">
              <ArrowLeft className="size-4 mr-1" />
              <span>All Case Studies</span>
            </Link>
          </Button>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button asChild variant="outline">
                <Link href={project.liveUrl}>
                  <span>Interactive Demo</span>
                  <ExternalLink className="size-4" />
                </Link>
              </Button>
            )}
            <Button asChild>
              <Link href="/#contact">
                <span>Discuss This Work</span>
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
