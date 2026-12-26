import React from 'react';
import { Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { TypedText } from '../ui/TypedText';
import { PROFILE } from '../../data/profile';

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="py-8 md:py-16">
      <div className="relative overflow-hidden rounded-3xl p-4 sm:p-8 md:p-12">
        {/* Background Gradients & Grid */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_24%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px] pointer-events-none opacity-40 dark:opacity-100" />

        <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12 py-6 md:py-12">
          {/* Left Text Column */}
          <div className="flex-1 space-y-4 sm:space-y-6 md:space-y-8 text-center md:text-left z-10">
            {/* Open to Work Badge */}
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Open to new opportunities
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
                  Raju
                </span>
                <br />
                <span className="text-muted-foreground text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium block mt-1">
                  <TypedText
                    strings={[
                      'Java Backend Engineer',
                      'Spring Boot Developer',
                      'Distributed Systems Engineer',
                      'Microservices Architect',
                      'Android Developer (Kotlin)'
                    ]}
                  />
                </span>
              </h1>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto md:mx-0 leading-relaxed px-2 sm:px-0">
              Backend-focused Software Engineer with{' '}
              <span className="text-primary font-semibold">1.6+ years of experience</span>{' '}
              delivering scalable enterprise applications using Java 17, Spring Boot, MySQL, RabbitMQ, and Android. Specialized in{' '}
              <span className="text-primary font-semibold">
                workflow automation, secure REST APIs, and third-party integrations
              </span>{' '}
              in financial services & enterprise platforms.
            </p>

            {/* Location & Availability */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4 text-muted-foreground text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="font-medium">Noida, India</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-muted-foreground/40 rounded-full" />
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="font-medium">Available for hire</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4 pt-2 px-4 sm:px-0">
              <a
                href={PROFILE.socials.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto"
              >
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-8 w-full sm:w-auto group font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  <Download className="mr-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:animate-bounce" />
                  Download CV
                </button>
              </a>

              <a href="#contact" className="w-full sm:w-auto">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 rounded-md px-8 w-full sm:w-auto font-medium transition-all duration-300 hover:scale-105">
                  <Mail className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Get In Touch
                </button>
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center justify-center md:justify-start gap-3 sm:gap-4 pt-2">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 sm:p-3 bg-accent/50 hover:bg-primary/20 rounded-full transition-all duration-300 hover:scale-110"
              >
                <GithubIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 sm:p-3 bg-accent/50 hover:bg-primary/20 rounded-full transition-all duration-300 hover:scale-110"
              >
                <LinkedinIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="p-2.5 sm:p-3 bg-accent/50 hover:bg-primary/20 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>

          {/* Right Dual Rotating Ring Avatar */}
          <div className="flex-1 flex justify-center md:justify-end">
            <div className="relative">
              {/* Rotating Gradient Rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-blue-500/20 animate-spin-slow" />
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-500/20 to-primary/20 animate-spin-slow-reverse" />

              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80">
                {/* Central Avatar */}
                <div className="absolute inset-3 sm:inset-4 rounded-full overflow-hidden border-3 sm:border-4 border-primary/30 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:border-primary/60 shadow-2xl bg-zinc-900 flex items-center justify-center">
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-zinc-800 to-zinc-950 text-white select-none">
                    <span className="text-4xl sm:text-6xl font-black text-primary font-mono tracking-tight">
                      RKP
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-zinc-300 mt-1">
                      Raju Kumar Pandey
                    </span>
                    <span className="text-[10px] sm:text-xs text-primary/80 font-mono">
                      Java Backend Developer
                    </span>
                  </div>
                </div>

                {/* Floating Badge 1: 100+ REST APIs */}
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-gradient-to-r from-primary to-blue-500 text-primary-foreground px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium shadow-lg animate-bounce-slow">
                  100+ REST APIs
                </div>

                {/* Floating Badge 2: 1.6+ Years Exp */}
                <div className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 bg-gradient-to-r from-blue-500 to-primary text-primary-foreground px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium shadow-lg animate-bounce-slow">
                  1.6+ Years Exp
                </div>

                {/* Floating Badge 3: Online Pulse Dot */}
                <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 bg-card border border-border p-2 sm:p-3 rounded-full shadow-lg">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-4 w-4 sm:h-6 sm:w-6 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
