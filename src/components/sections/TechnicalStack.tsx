import React, { useState } from 'react';

export const TechnicalStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = [
    {
      name: 'BACKEND',
      description: 'Core server-side engineering, REST APIs, and microservices.',
      skills: ['Java 17', 'Spring Boot 3', 'Spring Security', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'RESTful APIs', 'Microservices']
    },
    {
      name: 'DATA & STORAGE',
      description: 'Relational persistence, query optimization, and caching.',
      skills: ['MySQL 8', 'PostgreSQL', 'MongoDB', 'Redis Caching', 'HikariCP', 'SQL Optimization']
    },
    {
      name: 'MESSAGING & INTEGRATION',
      description: 'Event-driven message brokering and third-party APIs.',
      skills: ['RabbitMQ (AMQP 0-9-1)', 'Dead Letter Queues', 'Third-Party API Integration', 'Webhook Handlers', 'Event Streaming']
    },
    {
      name: 'ANDROID',
      description: 'Native mobile client development with modern Android architecture.',
      skills: ['Kotlin', 'Jetpack Compose', 'MVVM Architecture', 'Retrofit 2', 'Kotlin Coroutines', 'LiveData', 'ViewModel', 'Android SDK']
    },
    {
      name: 'TESTING & QUALITY',
      description: 'Unit testing, mocking, and API performance stress testing.',
      skills: ['JUnit 5', 'Mockito', 'Postman Automated Tests', 'Apache JMeter']
    },
    {
      name: 'DEVOPS & TOOLING',
      description: 'Build automation, containerization, and repository workflows.',
      skills: ['Docker', 'Git & GitHub', 'Bitbucket', 'Apache Maven', 'Gradle', 'CI/CD Pipelines']
    },
    {
      name: 'ENGINEERING PRACTICES',
      description: 'Software design principles and engineering methodology.',
      skills: ['Object-Oriented Programming (OOP)', 'SOLID Principles', 'Design Patterns', 'Clean Architecture', 'Agile / Scrum']
    }
  ];

  const filteredCategories = activeCategory === 'ALL' 
    ? categories 
    : categories.filter((c) => c.name === activeCategory);

  return (
    <section id="stack" className="py-20 md:py-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Number & Eyebrow */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs font-bold text-[var(--brand-accent)]">05</span>
        <span className="w-8 h-px bg-[var(--brand-accent)]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          TECHNICAL STACK
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            ENGINEERING CAPABILITIES
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl">
            Grouped technical competencies across backend systems, databases, async queues, and native mobile clients.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]">
          <button
            onClick={() => setActiveCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-colors ${
              activeCategory === 'ALL'
                ? 'bg-[var(--bg-surface)] text-[var(--brand-accent)] shadow-sm'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            ALL
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-colors ${
                activeCategory === cat.name
                  ? 'bg-[var(--bg-surface)] text-[var(--brand-accent)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Capability Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCategories.map((cat) => (
          <div
            key={cat.name}
            className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-5 shadow-sm hover:border-[var(--brand-accent)]/30 transition-all"
          >
            <div className="space-y-1 border-b border-[var(--border-subtle)] pb-4">
              <h3 className="font-mono text-sm font-bold text-[var(--text-primary)]">
                {cat.name}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {cat.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--brand-accent)] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
