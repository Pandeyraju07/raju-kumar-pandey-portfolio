import React from 'react';

interface SectionHeaderProps {
  number: string;
  label: string;
  headline: string;
  subheadline?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  label,
  headline,
  subheadline,
  align = 'left'
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      {/* Editorial Eyebrow Tag */}
      <div className={`inline-flex items-center gap-2 mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="opacity-70 font-semibold">{number}</span>
        <span className="opacity-40">—</span>
        <span>{label}</span>
      </div>

      {/* Primary Section Headline */}
      <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary leading-[1.12]">
        {headline}
      </h2>

      {/* Supporting Subheadline */}
      {subheadline && (
        <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
          {subheadline}
        </p>
      )}
    </div>
  );
};
