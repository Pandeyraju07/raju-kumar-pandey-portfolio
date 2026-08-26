import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { PRINCIPLES } from '../../data/principles';
import type { EngineeringPrinciple } from '../../types/portfolio';
import { Compass } from 'lucide-react';

export const PrinciplesSection: React.FC = () => {
  return (
    <section id="principles" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">
      <SectionHeader
        number="06"
        label="ENGINEERING TENETS"
        headline="Core principles governing every backend architecture."
        subheadline="Standards applied to guarantee data integrity, maintainability, and zero security regressions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRINCIPLES.map((item: EngineeringPrinciple) => {
          const practicesList = item.practices || item.keyPractices || [];
          return (
            <div
              key={item.number}
              className="p-6 sm:p-8 rounded-3xl border border-subtle bg-surface-glass space-y-4 hover:border-accent/40 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-accent px-2.5 py-1 rounded-full bg-accent-soft border border-accent/20">
                    {item.number}
                  </span>
                  <Compass className="w-4 h-4 text-text-muted" />
                </div>

                <div>
                  <h3 className="font-mono text-base font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-accent mt-0.5">
                    {item.tagline || item.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-subtle space-y-1.5">
                <p className="font-mono text-[9px] text-text-muted uppercase tracking-wider">PRACTICES</p>
                {practicesList.map((practice: string, pIdx: number) => (
                  <div key={pIdx} className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    <span>{practice}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
