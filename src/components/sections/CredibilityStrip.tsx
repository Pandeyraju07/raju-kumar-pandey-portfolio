import React from 'react';

export const CredibilityStrip: React.FC = () => {
  const metrics = [
    { value: '100+', label: 'REST APIs SHIPPED' },
    { value: '1.6+', label: 'YEARS ENGINEERING' },
    { value: '17', label: 'VEYLO MICROSERVICES' },
    { value: '7.9', label: 'ACADEMIC CGPA' },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14 border-y border-[var(--border-subtle)]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {metrics.map((item, idx) => (
          <div key={idx} className="space-y-1.5 text-center md:text-left">
            <p className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              {item.value}
            </p>
            <p className="font-mono text-[11px] font-semibold text-[var(--text-muted)] tracking-wider uppercase">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
