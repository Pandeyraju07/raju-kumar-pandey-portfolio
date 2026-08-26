import React from 'react';
import { EXPERIENCE_DATA } from '../../data/experience';

export const ExperienceSection: React.FC = () => {
  const techSignature = [
    'JAVA 17',
    'SPRING BOOT 3',
    'SPRING SECURITY',
    'JPA / HIBERNATE',
    'MYSQL 8',
    'RABBITMQ',
    'JWT / RBAC',
    'DOCKER',
    'JUNIT 5',
    'MOCKITO',
    'KOTLIN / ANDROID'
  ];

  return (
    <section id="experience" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">02</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          EXPERIENCE
        </span>
      </div>

      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 md:p-14 space-y-10 shadow-sm">
        {/* Editorial Role Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-b border-[var(--border-subtle)] pb-8 items-baseline">
          <div className="md:col-span-4 space-y-1">
            <p className="font-mono text-xs font-bold text-[var(--brand-accent)] uppercase tracking-wider">
              {EXPERIENCE_DATA.period}
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {EXPERIENCE_DATA.role}
            </h3>
          </div>

          <div className="md:col-span-8 md:text-right space-y-1">
            <h4 className="font-heading text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {EXPERIENCE_DATA.company}
            </h4>
            <p className="text-sm font-mono text-[var(--text-muted)]">
              {EXPERIENCE_DATA.location}
            </p>
          </div>
        </div>

        {/* What I Build - Real Engineering Bullets */}
        <div className="space-y-4">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            WHAT I BUILD & DELIVER
          </h4>

          <ul className="space-y-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] mt-2 shrink-0" />
              <span>
                Architected, developed, and maintained <strong>100+ production REST APIs</strong> across HRMS, expense automation, prepaid card provisioning, fleet card logistics, and business wallet platforms.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] mt-2 shrink-0" />
              <span>
                Engineered stateless security pipelines using <strong>Spring Security, JWT, and granular Role-Based Access Control (RBAC)</strong> to protect sensitive financial and employee data.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] mt-2 shrink-0" />
              <span>
                Decoupled card generation lots, notification dispatches, and audit streaming using <strong>RabbitMQ (AMQP 0-9-1)</strong> with Dead Letter Queues (DLQ) and consumer retry policies.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] mt-2 shrink-0" />
              <span>
                Optimized enterprise persistence using <strong>Spring Data JPA, Hibernate, and MySQL</strong> with indexed queries, pagination specifications, and ACID transaction boundaries.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] mt-2 shrink-0" />
              <span>
                Integrated native <strong>Android mobile applications (Kotlin, Jetpack Compose, Retrofit 2)</strong> with Spring Boot backend APIs for smooth end-to-end user workflows.
              </span>
            </li>
          </ul>
        </div>

        {/* 4 Enterprise Modules Grid */}
        <div className="space-y-4 pt-2">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            ENTERPRISE PLATFORMS & MODULES
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXPERIENCE_DATA.modules.map((mod, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/60 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h5 className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    0{idx + 1} • {mod.title}
                  </h5>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {mod.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {mod.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Technical Signature */}
        <div className="pt-6 border-t border-[var(--border-subtle)] space-y-3">
          <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
            PRODUCTION TECHNICAL SIGNATURE
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {techSignature.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-xs font-mono font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
