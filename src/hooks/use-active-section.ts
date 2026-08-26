"use client";

import { useEffect, useState } from "react";
import { SECTION_IDS } from "@/constants";

const OBSERVED_SECTIONS = [
  SECTION_IDS.hero,
  SECTION_IDS.about,
  SECTION_IDS.philosophy,
  SECTION_IDS.experience,
  SECTION_IDS.projects,
  SECTION_IDS.deepDive,
  SECTION_IDS.skills,
  SECTION_IDS.github,
  SECTION_IDS.achievements,
  SECTION_IDS.contact,
] as const;

export function useActiveSection(defaultSection: string = SECTION_IDS.hero) {
  const [activeSection, setActiveSection] = useState<string>(defaultSection);

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}
