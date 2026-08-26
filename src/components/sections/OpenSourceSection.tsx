import React from 'react';
import { REPOS } from '../../data/repos';
import { PROFILE } from '../../data/profile';
import type { RepoHighlight } from '../../types/portfolio';
import { ArrowUpRight, Star, GitFork, Code2 } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

export const OpenSourceSection: React.FC = () => {
  return (
    <section id="code" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">06</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          CODE & OPEN SOURCE
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div className="space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            PUBLIC REPOSITORIES
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl">
            Selected algorithmic solutions, backend repositories, and design patterns published on GitHub.
          </p>
        </div>

        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--brand-accent)] text-xs font-mono text-[var(--text-primary)] transition-colors whitespace-nowrap self-start sm:self-auto"
          data-cursor="open"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          <span>@Pandeyraju07</span>
          <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
        </a>
      </div>

      {/* Clean Expanding Repository Rows */}
      <div className="space-y-3">
        {REPOS.map((repo: RepoHighlight, idx: number) => (
          <a
            key={idx}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group block p-6 sm:p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--brand-accent)] hover:shadow-sm transition-all duration-200"
            data-cursor="open"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--brand-accent)]">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <h3 className="font-mono text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors flex items-center gap-2">
                    {repo.name}
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[var(--brand-accent)]" />
                  </h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                  {repo.description}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {repo.tags.map((tag: string, tIdx: number) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] font-mono text-[10px] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Language & Repo Stats */}
              <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-muted)] md:border-l md:border-[var(--border-subtle)] md:pl-6 shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
                  <span className="font-medium text-[var(--text-primary)]">{repo.language}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500" />
                  <span>{repo.stars}</span>
                </div>
                <div className="flex items-center gap-1">
                  <GitFork className="w-3.5 h-3.5" />
                  <span>{repo.forks}</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
