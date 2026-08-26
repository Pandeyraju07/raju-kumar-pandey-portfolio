import React, { useState, useEffect } from 'react';
import { PROFILE } from '../../data/profile';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

interface FloatingNavProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ isDark, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');

  const navItems = [
    { id: 'profile', label: '01 Profile' },
    { id: 'experience', label: '02 Experience' },
    { id: 'projects', label: '03 Work' },
    { id: 'architecture', label: '04 Architecture' },
    { id: 'capabilities', label: '05 Stack' },
    { id: 'contact', label: '06 Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['profile', 'experience', 'projects', 'architecture', 'capabilities', 'principles', 'code', 'contact'];
      const scrollPosition = window.scrollY + 250;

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
    <header className="fixed top-6 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 py-2.5 rounded-full border border-subtle bg-surface-glass backdrop-blur-md shadow-sm transition-all duration-300 ${
          scrolled ? 'py-2 scale-[0.98] shadow-md border-border-highlight' : ''
        }`}
      >
        {/* Monogram / Brand */}
        <a
          href="#home"
          className="font-mono text-xs sm:text-sm font-bold tracking-tight text-text-primary hover:text-accent transition-colors flex items-center gap-1.5"
          data-cursor="open"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span>RKP</span>
        </a>

        {/* Section Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1 rounded-full font-mono text-xs transition-colors duration-200 ${
                  isActive
                    ? 'text-accent font-semibold bg-accent-soft'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Utility & Channels */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="p-1.5 rounded-full text-text-muted hover:text-text-primary hover:bg-muted transition-colors"
            data-cursor="open"
          >
            <GithubIcon className="w-3.5 h-3.5" />
          </a>

          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="p-1.5 rounded-full text-text-muted hover:text-text-primary hover:bg-muted transition-colors"
            data-cursor="open"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
          </a>

          <a
            href={PROFILE.socials.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-elevated border border-subtle font-mono text-xs text-text-primary hover:border-accent transition-colors"
            data-cursor="open"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 text-text-muted" />
          </a>

          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-full text-text-muted hover:text-text-primary hover:bg-muted transition-colors"
            aria-label="Toggle dark/light theme"
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-700" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};
