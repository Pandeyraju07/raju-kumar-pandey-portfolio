import React from 'react';

export const EngineeringDeepDive: React.FC = () => {
  const pillars = [
    {
      number: '01',
      title: 'API DESIGN & CONTRACTS',
      summary: 'Explicit contracts, strict DTO validation, and idempotent endpoints.',
      description: 'RESTful API architecture built on OpenAPI specifications. Every endpoint implements strict Jakarta Bean Validation, standardized RFC-7807 error envelopes, and idempotency key verification for financial mutations.',
      principles: ['Strict DTO Boundaries', 'Idempotent Mutation Handlers', 'Standardized Global Exception Advice']
    },
    {
      number: '02',
      title: 'SECURITY & ZERO-TRUST',
      summary: 'Stateless authentication, granular RBAC, and secure request pipelines.',
      description: 'Zero-trust architecture enforcing HMAC-SHA512 stateless JWT token evaluations at the gateway filter chain. Method-level authorization via `@PreAuthorize` ensures role segregation across employee, manager, and administrative tiers.',
      principles: ['Stateless JWT Filter Chains', 'Method-Level RBAC Enforcement', 'BCrypt Salted Password Hashing']
    },
    {
      number: '03',
      title: 'DATA PERSISTENCE & ACID',
      summary: 'Indexed query models, HikariCP pooling, and transaction isolation.',
      description: 'Relational data modeling optimized for high-throughput reads and ACID write consistency. Utilizes Spring Data JPA Specifications with composite database indexes to prevent N+1 queries and guarantee sub-40ms P99 latencies.',
      principles: ['Serializable & Read-Committed Isolation', 'HikariCP Optimized Connection Pools', 'JPA Dynamic Specifications']
    },
    {
      number: '04',
      title: 'ASYNC EVENT BROKERING',
      summary: 'RabbitMQ message decoupling with Dead Letter Queues.',
      description: 'Asynchronous event architecture for high-latency batch processes like prepaid card lot generation and payroll runs. Implements direct exchanges, exponential consumer backoffs, and DLQ routing to maintain 100% data integrity.',
      principles: ['AMQP 0-9-1 Direct Exchanges', 'Dead Letter Queue (DLQ) Fallbacks', 'Manual Consumer ACKs']
    },
    {
      number: '05',
      title: 'TESTING & RIGOR',
      summary: 'Unit testing, Mockito mocks, and JMeter load validation.',
      description: 'Automated unit and integration test suites using JUnit 5 and Mockito to verify service isolation and edge cases. Stress-tested with JMeter and Postman automated collections to validate throughput under heavy concurrency.',
      principles: ['JUnit 5 & Mockito Coverage', 'JMeter Concurrency Stress Tests', 'Postman Automated Integration Runs']
    }
  ];

  return (
    <section id="engineering" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">04</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          ENGINEERING DISCIPLINE
        </span>
      </div>

      <div className="space-y-4 mb-16">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
          HOW I BUILD
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl">
          Architectural principles and engineering rigor applied across every production backend system.
        </p>
      </div>

      {/* Editorial Numbered Rows */}
      <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {pillars.map((pillar) => (
          <div
            key={pillar.number}
            className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start group hover:bg-[var(--bg-surface-elevated)]/40 transition-colors px-2 sm:px-4 rounded-xl"
          >
            {/* Left Number & Title */}
            <div className="lg:col-span-4 space-y-2">
              <span className="font-mono text-sm font-bold text-[var(--brand-accent)]">
                {pillar.number}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-accent)] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">
                {pillar.summary}
              </p>
            </div>

            {/* Right Narrative & Principles */}
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal">
                {pillar.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {pillar.principles.map((principle, pIdx) => (
                  <span
                    key={pIdx}
                    className="px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {principle}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
