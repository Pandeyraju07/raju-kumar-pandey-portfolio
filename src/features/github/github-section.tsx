"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalLink, GitFork, Star } from "lucide-react";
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

export function GithubSection() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const username = siteConfig.githubUsername;
    let cancelled = false;

    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("Unable to load GitHub data right now.");
        }

        const userData = (await userRes.json()) as GithubUser;
        const reposData = (await reposRes.json()) as GithubRepo[];

        if (!cancelled) {
          setUser(userData);
          setRepos(reposData);
        }
      } catch {
        if (!cancelled) {
          setError("GitHub stats will appear when the API is reachable.");
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Section id={SECTION_IDS.github} className="border-t border-white/5">
      <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id={`${SECTION_IDS.github}-heading`}
          eyebrow="GitHub"
          title="Open work & activity"
          description={`Live snapshot from @${siteConfig.githubUsername} — repositories, languages, and contribution rhythm.`}
          className="mb-0"
        />
        <Button asChild variant="outline" className="w-full shrink-0 sm:w-auto">
          <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
            <GitHubIcon className="size-4" />
            View profile
          </Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="Public repos" value={user?.public_repos} />
        <StatCard label="Followers" value={user?.followers} />
        <StatCard label="Following" value={user?.following} />
      </div>

      <Reveal className="mt-8 overflow-x-auto rounded-3xl border border-white/8 bg-surface/40 p-3 sm:overflow-hidden sm:p-4 md:p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/3B82F6/${siteConfig.githubUsername}`}
          alt={`GitHub contribution graph for ${siteConfig.githubUsername}`}
          className="mx-auto h-auto min-w-[520px] w-full max-w-4xl opacity-90 sm:min-w-0"
          loading="lazy"
        />
      </Reveal>

      {error ? (
        <p className="mt-6 text-sm text-muted">{error}</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, index) => (
            <Reveal key={repo.id} delay={index * 0.05}>
              <li className="h-full rounded-3xl border border-white/8 bg-surface/55 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-primary/30">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {repo.name}
                  </h3>
                  <Link
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${repo.name} on GitHub`}
                    className="text-muted transition hover:text-foreground"
                  >
                    <ExternalLink className="size-4" />
                  </Link>
                </div>
                <p className="mt-3 line-clamp-3 text-sm text-muted">
                  {repo.description ?? "No description provided."}
                </p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted">
                  <span className="font-mono">{repo.language ?? "N/A"}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3.5" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3.5" />
                    {repo.forks_count}
                  </span>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  );
}

function StatCard({ label, value }: { label: string; value?: number }) {
  return (
    <div className="rounded-3xl border border-white/8 bg-surface/55 p-5 backdrop-blur-xl">
      <p className="font-heading text-3xl font-semibold text-foreground">
        {typeof value === "number" ? value : "—"}
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}
