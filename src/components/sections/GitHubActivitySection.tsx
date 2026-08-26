import React from 'react';
import { Activity, Star, GitFork, ArrowUpRight, Code2 } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { PROFILE } from '../../data/profile';
import { REPOS } from '../../data/repos';

export const GitHubActivitySection: React.FC = () => {
  return (
    <section id="github-activity" className="py-8 md:py-12">
      {/* Centered Section Header with Activity Icon */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-center flex items-center justify-center gap-2">
        <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
        GitHub Activity
      </h2>

      <div className="space-y-6 sm:space-y-8">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-xl border bg-card p-4 sm:p-6 text-center space-y-1">
            <p className="text-2xl sm:text-3xl font-bold text-primary font-mono">300+</p>
            <p className="text-xs sm:text-sm font-semibold">DSA Problems</p>
            <p className="text-[11px] text-muted-foreground">LeetCode & GFG</p>
          </div>

          <div className="rounded-xl border bg-card p-4 sm:p-6 text-center space-y-1">
            <p className="text-2xl sm:text-3xl font-bold text-primary font-mono">100+</p>
            <p className="text-xs sm:text-sm font-semibold">REST APIs</p>
            <p className="text-[11px] text-muted-foreground">Production Shipped</p>
          </div>

          <div className="rounded-xl border bg-card p-4 sm:p-6 text-center space-y-1">
            <p className="text-2xl sm:text-3xl font-bold text-primary font-mono">4+</p>
            <p className="text-xs sm:text-sm font-semibold">Enterprise Platforms</p>
            <p className="text-[11px] text-muted-foreground">HRMS, Card & Fintech</p>
          </div>

          <div className="rounded-xl border bg-card p-4 sm:p-6 text-center space-y-1">
            <p className="text-2xl sm:text-3xl font-bold text-primary font-mono">7.9</p>
            <p className="text-xs sm:text-sm font-semibold">Academic CGPA</p>
            <p className="text-[11px] text-muted-foreground">B.Tech CSE</p>
          </div>
        </div>

        {/* GitHub Contribution Chart Preview */}
        <div className="rounded-2xl border bg-card p-4 sm:p-6 overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b pb-4 mb-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <GithubIcon className="w-5 h-5 text-primary" />
              <span>Contribution Rhythm (@Pandeyraju07)</span>
            </div>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-primary hover:underline inline-flex items-center gap-1 font-medium"
            >
              <span>View GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto py-2">
            <img
              src="https://ghchart.rshah.org/3B82F6/Pandeyraju07"
              alt="GitHub contribution chart for Pandeyraju07"
              className="mx-auto min-w-[650px] w-full max-w-4xl dark:invert dark:hue-rotate-180"
              loading="lazy"
            />
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REPOS.map((repo, idx) => (
            <a
              key={idx}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border bg-card p-5 hover:border-primary transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-primary" />
                    <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {repo.name}
                    </h4>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5 font-medium text-foreground">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>{repo.language}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
