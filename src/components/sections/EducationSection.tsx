import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">07</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          EDUCATION & ACADEMICS
        </span>
      </div>

      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--brand-accent)]">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {PROFILE.education.degree}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] font-medium">
                {PROFILE.education.institution}
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] pt-1 max-w-2xl">
            Core foundations in Computer Systems, Object-Oriented Software Design, Distributed Computing, Relational Databases, and Advanced Data Structures.
          </p>
        </div>

        <div className="flex sm:items-center gap-6 md:border-l md:border-[var(--border-subtle)] md:pl-8 shrink-0 font-mono">
          <div className="space-y-0.5">
            <p className="text-[10px] text-[var(--text-muted)] uppercase">TIMELINE</p>
            <p className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
              {PROFILE.education.period}
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-[10px] text-[var(--text-muted)] uppercase">ACADEMIC SCORE</p>
            <p className="text-xs font-semibold text-[var(--brand-accent)] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              CGPA: {PROFILE.education.cgpa} / 10
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
