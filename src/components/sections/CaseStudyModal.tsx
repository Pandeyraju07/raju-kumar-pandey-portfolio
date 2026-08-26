import React, { useEffect } from 'react';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { X, ArrowUpRight, Shield, Zap, CheckCircle2, Cpu, ExternalLink } from 'lucide-react';
import { DeviceFrame } from '../ui/DeviceFrame';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl p-6 sm:p-10 md:p-12 space-y-10">
        {/* Top Navigation & Close Button */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-6 sticky top-0 bg-[var(--bg-surface)]/95 backdrop-blur-md z-20 -mt-2 pt-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-[var(--brand-accent)] px-3 py-1 rounded-full bg-[var(--brand-accent-subtle)] border border-[var(--brand-accent)]/20">
              {project.number} / CASE STUDY
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)] hidden sm:inline">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title & Headline */}
        <div className="space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h2>
          <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed font-normal">
            {project.subtitle}
          </p>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="space-y-1">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-[var(--brand-accent)] font-mono">
                {m.value}
              </p>
              <p className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Preview Frame */}
        <div className="my-6">
          <DeviceFrame type={project.previewType} projectId={project.id} title={project.title} />
        </div>

        {/* The Problem Section */}
        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--brand-accent)] uppercase tracking-widest font-bold">
            01 / THE PROBLEM
          </h3>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* The Approach Section */}
        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--brand-accent)] uppercase tracking-widest font-bold">
            02 / THE ARCHITECTURAL APPROACH
          </h3>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {project.approach}
          </p>
        </div>

        {/* System Architecture Details */}
        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--brand-accent)] uppercase tracking-widest font-bold flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            03 / SYSTEM & ARCHITECTURE
          </h3>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {project.architecture}
          </p>
        </div>

        {/* Security Highlights */}
        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--brand-accent)] uppercase tracking-widest font-bold flex items-center gap-2">
            <Shield className="w-4 h-4" />
            04 / SECURITY & ACCESS CONTROL
          </h3>
          <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.security}
          </div>
        </div>

        {/* Engineering Challenges Solved */}
        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--brand-accent)] uppercase tracking-widest font-bold flex items-center gap-2">
            <Zap className="w-4 h-4" />
            05 / ENGINEERING CHALLENGES & RESOLUTIONS
          </h3>
          <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.engineeringChallenges}
          </div>
        </div>

        {/* Outcomes & Impact */}
        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--brand-accent)] uppercase tracking-widest font-bold">
            06 / BUSINESS & TECHNICAL OUTCOMES
          </h3>
          <div className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
            <CheckCircle2 className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
            <span>{project.outcomes}</span>
          </div>
        </div>

        {/* Technology Stack Footer */}
        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-8">
          <h3 className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-widest">
            TECHNOLOGY MATRIX
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] font-mono text-xs text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* External Links */}
        <div className="flex flex-wrap gap-3 pt-6 border-t border-[var(--border-subtle)]">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--brand-accent)] text-white text-sm font-medium hover:bg-[var(--brand-accent-hover)] transition-colors"
            >
              <span>Live Demonstration</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] text-sm font-medium hover:border-[var(--brand-accent)] transition-colors"
            >
              <span>Review Codebase on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
