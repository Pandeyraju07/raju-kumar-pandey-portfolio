"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalLink, GitFork, Star, GitCommit, BookOpen } from "lucide-react";
import { SECTION_IDS } from "@/constants";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { GitHubIcon, Reveal, Section, SectionHeading } from "@/components/shared";

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
};

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
};

const STATIC_FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 1,
    name: "emerald-hrms-backend",
    description: "Enterprise Human Resource Management System backend built with Java 17, Spring Boot, Spring Security, JWT, and MySQL.",
    html_url: "https://github.com/Pandeyraju07",
    language: "Java",
    stargazers_count: 5,
    forks_count: 2,
  },
  {
    id: 2,
    name: "emerald-prepaid-card-service",
    description: "Prepaid card issuance, lifecycle state machine, wallet management, and RabbitMQ asynchronous messaging.",
    html_url: "https://github.com/Pandeyraju07",
    language: "Java",
    stargazers_count: 4,
    forks_count: 1,
  },
  {
    id: 3,
    name: "emerald-loans-android",
    description: "Digital lending client app built with Kotlin, Jetpack Compose, MVVM architecture, Retrofit, and Coroutines.",
    html_url: "https://github.com/Pandeyraju07",
    language: "Kotlin",
    stargazers_count: 6,
    forks_count: 3,
  },
  {
    id: 4,
    name: "nbfc-admin-console",
    description: "Admin Android application for loan operations, approval workflows, and role-based access control (RBAC).",
    html_url: "https://github.com/Pandeyraju07",
    language: "Kotlin",
    stargazers_count: 3,
    forks_count: 1,
  },
];

export function GithubSection() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>(STATIC_FALLBACK_REPOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const username = siteConfig.githubUsername;
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        ]);

        if (userRes.ok && reposRes.ok) {
          const userData = (await userRes.json()) as GithubUser;
          const reposData = (await reposRes.json()) as GithubRepo[];

          if (!cancelled) {
            setUser(userData);
            if (Array.isArray(reposData) && reposData.length > 0) {
              setRepos(reposData.slice(0, 6));
            }
            setIsLive(true);
          }
        }
      } catch {
        // Graceful fallback to static data
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Section id={SECTION_IDS.github} className="border-t border-border">
      <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id={`${SECTION_IDS.github}-heading`}
          eyebrow="Open Source & Repositories"
          title="GitHub Activity & Repositories"
          description={`Repositories, code samples, and open source contributions from @${siteConfig.githubUsername}.`}
          className="mb-0"
        />
        <Button asChild variant="outline" className="w-full shrink-0 sm:w-auto">
          <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
            <GitHubIcon className="size-4" />
            <span>Visit GitHub Profile</span>
            <ExternalLink className="size-3.5 ml-1" />
          </Link>
        </Button>
      </div>

      {/* Profile Metrics Strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-4 shadow-sm">
          <div className="flex items-center gap-2 text-muted">
            <BookOpen className="size-4 text-primary" />
            <span className="font-mono text-xs uppercase">Public Repos</span>
          </div>
          <p className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            {user?.public_repos ?? "10+"}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 shadow-sm">
          <div className="flex items-center gap-2 text-muted">
            <GitCommit className="size-4 text-primary" />
            <span className="font-mono text-xs uppercase">Target Stack</span>
          </div>
          <p className="mt-2 font-heading text-xl font-bold text-foreground sm:text-2xl">
            Java • Kotlin
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 rounded-xl border border-border bg-surface p-4 shadow-sm">
          <div className="flex items-center gap-2 text-muted">
            <Star className="size-4 text-amber-500" />
            <span className="font-mono text-xs uppercase">Code Status</span>
          </div>
          <p className="mt-2 font-heading text-xl font-bold text-primary sm:text-2xl">
            {isLive ? "Live API Synced" : "Active Repositories"}
          </p>
        </div>
      </div>

      {/* Contribution Calendar Graphic */}
      <Reveal className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-muted uppercase">
            Contribution Rhythm
          </span>
          <span className="font-mono text-[10px] text-primary">@Pandeyraju07</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/0F6CBD/${siteConfig.githubUsername}`}
          alt={`GitHub contribution graph for ${siteConfig.githubUsername}`}
          className="mx-auto h-auto min-w-[500px] w-full max-w-4xl opacity-90 sm:min-w-0"
          loading="lazy"
        />
      </Reveal>

      {/* Repositories Grid */}
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo, index) => (
          <Reveal key={repo.id || index} delay={index * 0.04}>
            <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-sm transition-all duration-200 hover:border-primary/50 hover:shadow-md">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-heading text-sm font-bold text-foreground truncate">
                    {repo.name}
                  </h4>
                  <Link
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${repo.name} on GitHub`}
                    className="text-muted transition hover:text-primary"
                  >
                    <ExternalLink className="size-3.5" />
                  </Link>
                </div>
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-muted">
                  {repo.description ?? "Production engineering repository and source implementation."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs font-mono text-muted">
                <span className="flex items-center gap-1.5 text-foreground/80">
                  <span className="size-2 rounded-full bg-primary" />
                  {repo.language ?? "Java"}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3 text-muted-dim" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3 text-muted-dim" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
