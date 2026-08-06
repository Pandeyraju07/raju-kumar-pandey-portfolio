import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container, PhoneFrame, PhoneGallery, TechChip } from "@/components/shared";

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
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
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
  const isPhoneGallery = project.mediaLayout === "phone";

  return (
    <main className="pb-24">
      <section className="relative overflow-hidden border-b border-white/5 pt-24 pb-10 sm:pt-28 sm:pb-12">
        <div aria-hidden className="bg-hero-glow pointer-events-none absolute inset-0" />
        <Container className="relative z-10">
          <Button asChild variant="ghost" className="mb-6 -ml-2 sm:mb-8">
            <Link href="/#projects">
              <ArrowLeft className="size-4" />
              Back to work
            </Link>
          </Button>

          <p className="font-mono text-[10px] tracking-[0.24em] text-accent uppercase sm:text-xs sm:tracking-[0.28em]">
            Case study
          </p>
          <h1 className="mt-3 max-w-4xl font-heading text-[1.75rem] font-semibold tracking-tight text-balance text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base text-muted sm:mt-5 sm:text-lg">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechChip key={tech} label={tech} tone="default" />
            ))}
          </div>
        </Container>
      </section>

      <Container className="mt-10">
        {isPhoneGallery ? (
          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_55%),linear-gradient(180deg,#0b1220,#030712)] p-5 sm:min-h-[420px] sm:rounded-[2rem] sm:p-6 md:min-h-[520px]">
            <PhoneFrame
              src={project.coverImage}
              alt={`${project.title} cover`}
              className="w-full max-w-[200px] sm:max-w-[280px] md:max-w-[320px]"
              sizes="(max-width: 640px) 200px, 320px"
              priority
            />
          </div>
        ) : null}

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <CaseBlock title="Problem" body={caseStudy.problem} />
          <CaseBlock title="Solution" body={caseStudy.solution} />
          <CaseBlock title="Architecture" body={caseStudy.architecture} />
          <CaseBlock title="My role" body={caseStudy.role} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/8 bg-surface/50 p-6 backdrop-blur-xl">
            <h2 className="font-heading text-xl font-semibold">Features</h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.features.map((feature) => (
                <li
                  key={feature}
                  className="relative pl-4 text-sm text-muted before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-primary"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/8 bg-surface/50 p-6 backdrop-blur-xl">
            <h2 className="font-heading text-xl font-semibold">Challenges</h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="relative pl-4 text-sm text-muted before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-secondary"
                >
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="font-heading text-2xl font-semibold">App gallery</h2>
          <p className="mt-2 text-sm text-muted">
            Production Android screens from the shipped product.
          </p>
          {isPhoneGallery ? (
            <PhoneGallery images={project.gallery} title={project.title} />
          ) : null}
        </div>

        <div className="mt-10 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
          {project.liveUrl ? (
            <Button asChild className="w-full sm:w-auto">
              <Link href={project.liveUrl}>Open live demo</Link>
            </Button>
          ) : null}
          <Button asChild variant={project.liveUrl ? "outline" : "default"} className="w-full sm:w-auto">
            <Link href="/#contact">Discuss this work</Link>
          </Button>
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link href="/#projects">All projects</Link>
          </Button>
        </div>
      </Container>
    </main>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-3xl border border-white/8 bg-surface/50 p-6 backdrop-blur-xl">
      <h2 className="font-heading text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{body}</p>
    </div>
  );
}
