import React from 'react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { Mail, ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-main)] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand Monogram & Role */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
              RKP
            </span>
            <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Java Backend Engineer
            </span>
            <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
            <span className="font-mono text-xs text-[var(--text-muted)]">
              © {new Date().getFullYear()} Raju Kumar Pandey
            </span>
          </div>

          {/* Right Socials & Back to Top */}
          <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-[var(--brand-accent)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-[var(--brand-accent)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Raju"
              className="hover:text-[var(--brand-accent)] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:text-[var(--brand-accent)] hover:border-[var(--brand-accent)] transition-all ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
