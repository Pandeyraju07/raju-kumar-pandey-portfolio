import React from 'react';

export const EngineeringProfile: React.FC = () => {
  const capabilities = [
    { name: 'BACKEND', desc: 'Java 17, Spring Boot 3, RESTful APIs, Clean Architecture' },
    { name: 'SECURITY', desc: 'Stateless JWT, Granular RBAC, BCrypt, Zero-Trust Filters' },
    { name: 'DATA', desc: 'MySQL 8, Spring Data JPA, Hibernate ORM, Redis Caching' },
    { name: 'MESSAGING', desc: 'RabbitMQ (AMQP 0-9-1), Dead Letter Queues, Async Pipelines' },
    { name: 'ANDROID', desc: 'Kotlin, Jetpack Compose, MVVM Architecture, Retrofit 2' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">01</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          ENGINEERING PROFILE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Narrative Block */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.15]">
            I build backend systems where business logic, security, and reliability matter.
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal">
            <p>
              I am a Java Backend Developer with production experience designing and shipping mission-critical enterprise platforms across HRMS, prepaid card management, automated expense processing, and fleet logistics.
            </p>
            <p>
              My engineering discipline centers on building robust APIs with Spring Boot, establishing airtight authentication mechanisms with JWT and Role-Based Access Control (RBAC), and decoupling high-volume tasks using RabbitMQ event queues.
            </p>
            <p>
              In addition to deep backend systems, I build modern native Android applications with Kotlin, Jetpack Compose, and MVVM—ensuring that the bridge between mobile clients and cloud backends is fast, type-safe, and resilient.
            </p>
          </div>
        </div>

        {/* Right Typographic Capability List */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <p className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider pb-4 border-b border-[var(--border-subtle)]">
            CORE DOMAINS & DISCIPLINES
          </p>

          <div className="divide-y divide-[var(--border-subtle)]">
            {capabilities.map((item, idx) => (
              <div key={idx} className="py-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    {item.name}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
