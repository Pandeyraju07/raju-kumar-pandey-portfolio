import React, { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight, X, Menu, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { PROFILE } from '../../data/profile';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'stack', label: 'Stack' },
    { id: 'about', label: 'About' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'experience', 'work', 'engineering', 'stack', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Floating Translucent Pill Navbar */}
      <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-6 px-4 py-2 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-[var(--bg-surface)]/85 border-[var(--border-subtle)] shadow-lg backdrop-blur-md scale-[0.98]'
              : 'bg-[var(--bg-surface)]/70 border-[var(--border-subtle)]/80 backdrop-blur-sm shadow-sm'
          }`}
          style={{ maxWidth: '1080px', width: '100%' }}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            className="font-mono text-sm font-bold tracking-tight text-[var(--text-primary)] hover:text-[var(--brand-accent)] transition-colors px-2 py-1 flex items-center gap-1.5"
            data-cursor="open"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
            <span>RKP</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--brand-accent)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-[var(--brand-accent-subtle)] -z-10 animate-fade-in" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action Channels & Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
              data-cursor="open"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
              data-cursor="open"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--brand-accent)] transition-colors"
              data-cursor="open"
            >
              <FileText className="w-3 h-3 text-[var(--brand-accent)]" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
            </button>

            <button
              onClick={onToggleTheme}
              className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
              aria-label="Toggle dark/light theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Overlay Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[var(--bg-main)]/95 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-10 animate-fade-in">
          <div className="flex items-center justify-between">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono text-lg font-bold tracking-tight text-[var(--text-primary)]"
            >
              Raju Kumar Pandey
            </a>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Large Navigation Links */}
          <div className="space-y-6 my-auto">
            {[
              { id: 'work', label: '01 Selected Work', desc: 'Enterprise case studies and system platforms' },
              { id: 'experience', label: '02 Experience', desc: 'Emerald Business Ventures role & deliverables' },
              { id: 'engineering', label: '03 How I Build', desc: 'API contracts, security, transactions, queues' },
              { id: 'stack', label: '04 Technical Stack', desc: 'Java, Spring Boot, MySQL, RabbitMQ, Android' },
              { id: 'about', label: '05 Engineering Profile', desc: 'Philosophy, education, and credibility metrics' },
              { id: 'contact', label: '06 Contact & Hire', desc: 'Direct channels, resume, and inquiry form' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--brand-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1">{item.desc}</p>
              </a>
            ))}
          </div>

          {/* Bottom Direct Channels */}
          <div className="pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="inline-flex items-center gap-1.5 text-[var(--brand-accent)] font-semibold"
            >
              <FileText className="w-4 h-4" />
              <span>View Official Resume</span>
            </button>
            <div className="flex items-center gap-4 text-[var(--text-muted)]">
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${PROFILE.email}`}>Email</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
