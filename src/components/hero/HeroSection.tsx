import React from 'react';
import { ArrowDown, FileText, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { PROFILE } from '../../data/profile';
import { ArchitectureBlueprint } from './ArchitectureBlueprint';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="space-y-12 md:space-y-16">
        {/* Editorial Heading & Messaging */}
        <div className="space-y-6 max-w-4xl">
          {/* Status Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--brand-accent-subtle)] border border-[var(--brand-accent)]/20 text-xs font-mono text-[var(--brand-accent)] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] animate-node-pulse" />
            <span>AVAILABLE FOR BACKEND ENGINEERING OPPORTUNITIES</span>
          </div>

          {/* Large Headline */}
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]">
            Java Backend Engineer{' '}
            <span className="text-[var(--text-muted)] font-normal block sm:inline">
              building secure enterprise systems.
            </span>
          </h1>

          {/* Supporting Paragraph */}
          <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl font-normal">
            Java Backend Engineer with 1+ years of production experience building enterprise applications using Java 17, Spring Boot, Spring Security, REST APIs, JPA/Hibernate, MySQL, RabbitMQ, and Kotlin-based Android applications.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-main)] font-medium text-sm hover:opacity-90 transition-opacity shadow-sm"
              data-cursor="view"
            >
              <span>View Selected Work</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--brand-accent)] text-sm font-medium text-[var(--text-primary)] transition-colors shadow-sm"
              data-cursor="open"
            >
              <FileText className="w-4 h-4 text-[var(--brand-accent)]" />
              <span>View & Download Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>

            {/* Quick Links */}
            <div className="flex items-center gap-2 pl-2">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[var(--brand-accent)] transition-colors"
                aria-label="GitHub"
                data-cursor="open"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[var(--brand-accent)] transition-colors"
                aria-label="LinkedIn"
                data-cursor="open"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Technical Architecture Canvas Visualization */}
        <div className="pt-2">
          <ArchitectureBlueprint />
        </div>
      </div>
    </section>
  );
};
