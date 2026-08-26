import React from 'react';
import { FileText, Layers } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from '../ui/MagneticButton';
import { SystemVisualizer } from './SystemVisualizer';

export const Hero: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col items-center text-center"
    >
      {/* Background Radial Light Accent */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent/8 dark:bg-accent/12 rounded-full blur-3xl pointer-events-none -z-10" 
        aria-hidden="true" 
      />

      {/* Eyebrow Pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/20 bg-accent-soft text-accent text-xs font-mono font-medium mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span className="tracking-wide uppercase">AVAILABLE FOR ENGINEERING OPPORTUNITIES</span>
      </div>

      {/* Hero Name Tag */}
      <p className="font-mono text-sm sm:text-base font-semibold text-text-muted uppercase tracking-[0.2em] mb-3">
        {PROFILE.name}
      </p>

      {/* Main Impact Headline */}
      <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-text-primary tracking-tight max-w-5xl leading-[1.05] text-balance mb-6">
        Building backend systems <br className="hidden sm:inline" />
        for <span className="text-accent underline decoration-accent/30 underline-offset-8">real-world</span> software.
      </h1>

      {/* Supporting Copy */}
      <p className="max-w-2xl text-base sm:text-lg md:text-xl text-text-secondary font-normal leading-relaxed mb-8">
        Java Backend Developer specializing in <strong className="text-text-primary font-semibold">Spring Boot 3</strong>, secure REST APIs, <strong className="text-text-primary font-semibold">RabbitMQ event queues</strong>, and high-throughput enterprise platforms.
      </p>

      {/* Tech Stack Subtitle Tags */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-text-muted mb-10">
        <span className="px-3 py-1 rounded-full border border-subtle bg-surface-elevated">Java 17</span>
        <span>•</span>
        <span className="px-3 py-1 rounded-full border border-subtle bg-surface-elevated">Spring Boot 3</span>
        <span>•</span>
        <span className="px-3 py-1 rounded-full border border-subtle bg-surface-elevated">RabbitMQ</span>
        <span>•</span>
        <span className="px-3 py-1 rounded-full border border-subtle bg-surface-elevated">MySQL / JPA</span>
        <span>•</span>
        <span className="px-3 py-1 rounded-full border border-subtle bg-surface-elevated">Kotlin Android</span>
      </div>

      {/* Call to Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
        <MagneticButton href="#projects" variant="primary" icon="arrow-right" dataCursor="view">
          Explore Selected Work
        </MagneticButton>
        <MagneticButton href="#architecture" variant="secondary" icon="none" dataCursor="explore">
          <Layers className="w-4 h-4 text-accent mr-1 inline-block" />
          Interactive Architecture
        </MagneticButton>
        <MagneticButton href={PROFILE.socials.resumeUrl} variant="ghost" icon="arrow-up-right">
          <FileText className="w-4 h-4 mr-1 inline-block" />
          Resume
        </MagneticButton>
      </div>

      {/* Signature Animated Technical Architecture Visualizer */}
      <SystemVisualizer />
    </section>
  );
};
