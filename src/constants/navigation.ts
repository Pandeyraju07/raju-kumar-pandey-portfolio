import type { NavItem, SocialLink } from "@/types";
import { siteConfig } from "@/config/site";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: siteConfig.links.github,
    ariaLabel: "Visit Raju Kumar Pandey's GitHub profile",
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    ariaLabel: "Visit Raju Kumar Pandey's LinkedIn profile",
  },
  {
    label: "LeetCode",
    href: siteConfig.links.leetcode,
    ariaLabel: "Visit Raju Kumar Pandey's LeetCode profile",
  },
  {
    label: "Email",
    href: siteConfig.links.email,
    ariaLabel: "Email Raju Kumar Pandey",
  },
];

export const SECTION_IDS = {
  hero: "hero",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  techStack: "tech-stack",
  achievements: "achievements",
  github: "github",
  contact: "contact",
} as const;
