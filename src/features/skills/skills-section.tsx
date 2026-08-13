"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORY_LABELS, SKILLS, SECTION_IDS } from "@/constants";
import type { SkillCategory } from "@/types";
import { Reveal, Section, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";

const CATEGORY_ORDER: SkillCategory[] = [
  "languages",
  "backend",
  "databases",
  "messaging",
  "android",
  "testing",
  "devops",
  "concepts",
];

export function SkillsSection() {
  const [active, setActive] = useState<SkillCategory | "all">("all");

  const filtered = useMemo(() => {
    if (active === "all") return SKILLS;
    return SKILLS.filter((skill) => skill.category === active);
  }, [active]);

  return (
    <Section id={SECTION_IDS.skills} className="border-t border-white/5">
      <SectionHeading
        id={`${SECTION_IDS.skills}-heading`}
        eyebrow="Skills"
        title="Technologies I ship with"
        description="A focused stack for enterprise backends and modern Android — presented as living capability cards, not progress bars."
      />

      <Reveal>
        <div
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Skill categories"
        >
          <FilterChip
            label="All"
            active={active === "all"}
            onClick={() => setActive("all")}
          />
          {CATEGORY_ORDER.map((category) => (
            <FilterChip
              key={category}
              label={SKILL_CATEGORY_LABELS[category]}
              active={active === category}
              onClick={() => setActive(category)}
            />
          ))}
        </div>
      </Reveal>

      <motion.ul
        layout
        className="grid grid-cols-1 gap-3 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {filtered.map((skill, index) => (
          <motion.li
            key={skill.name}
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ delay: Math.min(index * 0.03, 0.3), duration: 0.4 }}
            whileHover={{ y: -4 }}
            className={cn(
              "group relative overflow-hidden rounded-2xl border border-white/8 bg-surface/55 p-4 backdrop-blur-xl",
              skill.highlight && "border-primary/30",
            )}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 transition group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at top right, rgba(98,65,232,0.22), transparent 55%)",
              }}
            />
            <div className="relative">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                  {SKILL_CATEGORY_LABELS[skill.category]}
                </span>
                {skill.highlight ? (
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] text-primary-soft">
                    Core
                  </span>
                ) : null}
              </div>
              <p className="font-heading text-base font-semibold text-foreground">
                {skill.name}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "relative shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition",
        active
          ? "border-transparent text-foreground"
          : "border-white/10 bg-transparent text-muted hover:border-white/20 hover:text-foreground",
      )}
    >
      {active ? (
        <motion.span
          layoutId="skill-filter"
          className="absolute inset-0 rounded-full border border-primary/40 bg-primary/15"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      ) : null}
      <span className="relative z-10">{label}</span>
    </button>
  );
}
