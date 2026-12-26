import { useState, useEffect } from 'react';
import { Navbar } from './components/layout/navbar';
import { CustomCursor } from './components/layout/CustomCursor';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { CredibilityStrip } from './components/sections/CredibilityStrip';
import { EngineeringProfile } from './components/sections/EngineeringProfile';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EngineeringDeepDive } from './components/sections/EngineeringDeepDive';
import { TechnicalStack } from './components/sections/TechnicalStack';
import { OpenSourceSection } from './components/sections/OpenSourceSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { ResumeModal } from './components/sections/ResumeModal';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('rkp_theme');
    if (saved) return saved === 'dark';
    return true; // Default to dark mode for high-end developer aesthetic
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('rkp_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('rkp_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] relative selection:bg-[var(--brand-accent-subtle)] selection:text-[var(--brand-accent)] transition-colors duration-200">
      {/* Background Subtle Technical Grid Overlay */}
      <div 
        className="fixed inset-0 bg-tech-grid pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      {/* Custom Precision Desktop Cursor */}
      <CustomCursor />

      {/* Floating Translucent Pill Navbar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Single Continuous Story Experience */}
      <main className="relative z-10 overflow-hidden">
        {/* 01 — HERO */}
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* CREDIBILITY STRIP */}
        <CredibilityStrip />

        {/* 02 — ENGINEERING PROFILE */}
        <EngineeringProfile />

        {/* 03 — EXPERIENCE */}
        <ExperienceSection />

        {/* 04 — SELECTED WORK & CASE STUDIES */}
        <ProjectsSection />

        {/* 05 — ENGINEERING DEEP DIVE (HOW I BUILD) */}
        <EngineeringDeepDive />

        {/* 06 — TECHNICAL STACK */}
        <TechnicalStack />

        {/* 07 — GITHUB / OPEN SOURCE */}
        <OpenSourceSection />

        {/* 08 — EDUCATION */}
        <EducationSection />

        {/* 09 — CONTACT */}
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* 10 — FOOTER */}
      <Footer />

      {/* Interactive Official Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default App;
