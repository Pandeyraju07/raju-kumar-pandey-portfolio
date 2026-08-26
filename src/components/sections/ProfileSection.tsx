import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { PROFILE } from '../../data/profile';
import { GraduationCap, MapPin } from 'lucide-react';

export const ProfileSection: React.FC = () => {
  const domains = [
    { title: 'BACKEND ARCHITECTURE', detail: 'Java 17, Spring Boot 3, RESTful APIs, Clean Architecture' },
    { title: 'SECURITY & AUTHORIZATION', detail: 'Stateless JWT, Role-Based Access (RBAC), BCrypt, Zero-Trust' },
    { title: 'EVENT-DRIVEN & MESSAGING', detail: 'RabbitMQ, AMQP, Dead Letter Queues, Async Workers' },
    { title: 'PERSISTENCE & STORAGE', detail: 'MySQL 8, Spring Data JPA, Hibernate, Redis Caching' },
    { title: 'MOBILE CLIENT INTEGRATION', detail: 'Kotlin, Jetpack Compose, MVVM, Retrofit 2, Coroutines' },
    { title: 'ENGINEERING DISCIPLINE', detail: 'SOLID Principles, JUnit 5, Mockito, JMeter, Docker' },
  ];

  return (
    <section id="profile" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">
      <SectionHeader
        number="01"
        label="ENGINEERING PROFILE"
        headline="Crafting resilient backends for enterprise scale."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <blockquote className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary tracking-tight leading-[1.2] border-l-2 border-accent pl-6 py-1">
            “I build backend systems where business logic, security and reliability matter.”
          </blockquote>

          <div className="space-y-4 text-base sm:text-lg text-text-secondary leading-relaxed pt-2">
            <p>
              I am a Java Backend Developer with production experience designing and shipping mission-critical enterprise platforms across HRMS, prepaid card management, automated expense processing, and fleet logistics.
            </p>
            <p>
              My engineering discipline centers on building robust APIs with Spring Boot 3, establishing airtight authentication mechanisms with JWT and Role-Based Access Control (RBAC), and decoupling high-volume tasks using RabbitMQ event queues.
            </p>
            <p>
              In addition to deep backend systems, I build modern native Android applications with Kotlin, Jetpack Compose, and MVVM—ensuring that the bridge between mobile clients and cloud backends is fast, type-safe, and resilient.
            </p>
          </div>

          {/* Education & Location Strip */}
          <div className="pt-6 border-t border-subtle grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-2xl border border-subtle bg-surface-elevated">
              <GraduationCap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">EDUCATION</p>
                <p className="text-xs font-semibold text-text-primary mt-0.5">{PROFILE.education.degree}</p>
                <p className="text-[11px] text-text-muted mt-1">{PROFILE.education.institution} • CGPA: {PROFILE.education.cgpa}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl border border-subtle bg-surface-elevated">
              <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">LOCATION & STATUS</p>
                <p className="text-xs font-semibold text-text-primary mt-0.5">{PROFILE.location}</p>
                <p className="text-[11px] text-emerald-500 font-medium mt-1">Active Backend Engineer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Typographic Domain Matrix */}
        <div className="lg:col-span-5 rounded-3xl border border-subtle bg-surface-glass p-6 sm:p-8 shadow-sm">
          <p className="font-mono text-xs text-text-muted uppercase tracking-widest pb-4 border-b border-subtle">
            CORE ENGINEERING CAPABILITIES
          </p>

          <div className="divide-y divide-subtle mt-2">
            {domains.map((item, idx) => (
              <div key={idx} className="py-4 group">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs font-bold text-text-primary group-hover:text-accent transition-colors">
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] text-text-muted">0{idx + 1}</span>
                </div>
                <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
