import React, { useState } from 'react';
import { CAPABILITIES_DATA } from '../../data/capabilities';
import type { CapabilityCategory, CapabilitySkill } from '../../types/portfolio';

export const CapabilityMatrix: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories: CapabilityCategory[] = CAPABILITIES_DATA;

  const filteredCategories = activeCategory === 'ALL'
    ? categories
    : categories.filter((c: CapabilityCategory) => c.category.toUpperCase().includes(activeCategory.toUpperCase()));

  return (
    <section id="capabilities" className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory('ALL')}
          className={`px-3 py-1.5 rounded-full font-mono text-xs ${
            activeCategory === 'ALL' ? 'bg-[var(--brand-accent)] text-white' : 'bg-[var(--bg-surface-elevated)]'
          }`}
        >
          ALL
        </button>
        {categories.map((cat: CapabilityCategory) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className={`px-3 py-1.5 rounded-full font-mono text-xs ${
              activeCategory === cat.category ? 'bg-[var(--brand-accent)] text-white' : 'bg-[var(--bg-surface-elevated)]'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCategories.map((cat: CapabilityCategory) => (
          <div key={cat.category} className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <h3 className="font-mono text-sm font-bold text-[var(--text-primary)] mb-2">{cat.category}</h3>
            <p className="text-xs text-[var(--text-secondary)] mb-4">{cat.description}</p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill: CapabilitySkill, sIdx: number) => (
                <span key={sIdx} className="px-2.5 py-1 rounded-full text-xs bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
