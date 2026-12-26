import React, { useState } from 'react';
import { PROJECTS } from '../../data/projects';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { CaseStudyModal } from './CaseStudyModal';
import { DeviceFrame } from '../ui/DeviceFrame';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectCaseStudy | null>(null);

  return (
    <section id="work" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">03</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          SELECTED WORK
        </span>
      </div>

      <div className="space-y-4 mb-16">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
          SELECTED ENGINEERING WORK
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl">
          Systems I've contributed to across workforce management, financial services and mobile applications.
        </p>
      </div>

      {/* Editorial Project Showcases */}
      <div className="space-y-16 md:space-y-24">
        {PROJECTS.map((project, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <article
              key={project.id}
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 md:p-14 shadow-sm hover:border-[var(--brand-accent)]/40 transition-all duration-300 group"
              data-cursor="view"
            >
              {/* Project Meta Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[var(--brand-accent)] px-3 py-1 rounded-full bg-[var(--brand-accent-subtle)] border border-[var(--brand-accent)]/20">
                    PROJECT 0{idx + 1}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <span className="font-mono text-xs text-[var(--text-secondary)] hidden sm:inline">
                  {project.role}
                </span>
              </div>

              {/* Grid Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Left Narrative */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-base sm:text-lg text-[var(--text-secondary)] mt-1.5 font-medium">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--brand-accent)]/40 pl-4">
                    {project.tagline}
                  </p>

                  {/* Highlights / Metrics */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {project.metrics.slice(0, 2).map((m, mIdx) => (
                      <div key={mIdx} className="p-3 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]">
                        <p className="font-mono text-lg sm:text-xl font-bold text-[var(--brand-accent)]">
                          {m.value}
                        </p>
                        <p className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider mt-0.5">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Signature */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <button
                      onClick={() => setSelectedCaseStudy(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--brand-accent)] text-white font-medium text-xs sm:text-sm hover:bg-[var(--brand-accent-hover)] transition-colors shadow-sm"
                    >
                      <span>VIEW CASE STUDY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] hover:border-[var(--brand-accent)] text-xs sm:text-sm font-medium text-[var(--text-primary)] transition-colors"
                        data-cursor="open"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Device Visual */}
                <div className={`lg:col-span-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                  <div
                    onClick={() => setSelectedCaseStudy(project)}
                    className="cursor-pointer group-hover:scale-[1.015] transition-transform duration-300"
                  >
                    <DeviceFrame type={project.previewType} projectId={project.id} title={project.title} highlights={project.highlights} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Case Study Full Reader Modal */}
      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </section>
  );
};
