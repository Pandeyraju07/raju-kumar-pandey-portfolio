import type { NavItem, SocialLink } from "@/types";
import { siteConfig } from "@/config/site";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Deep Dive", href: "#deep-dive" },
  { label: "Skills", href: "#skills" },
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
  philosophy: "philosophy",
  experience: "experience",
  projects: "projects",
  deepDive: "deep-dive",
  skills: "skills",
  github: "github",
  achievements: "achievements",
  contact: "contact",
} as const;
